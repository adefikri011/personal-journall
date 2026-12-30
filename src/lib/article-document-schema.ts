import { z } from "zod";
import { isSafeArticleUrl } from "@/lib/safe-article-url";

const safeHref = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine(isSafeArticleUrl, "Tautan harus menggunakan HTTP, HTTPS, atau mailto.");

const markSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("bold") }).strict(),
  z.object({ type: z.literal("italic") }).strict(),
  z.object({ type: z.literal("strike") }).strict(),
  z.object({ type: z.literal("code") }).strict(),
  z.object({ type: z.literal("underline") }).strict(),
  z
    .object({
      type: z.literal("link"),
      attrs: z
        .object({
          href: safeHref,
          target: z.string().nullable().optional(),
          rel: z.string().nullable().optional(),
          class: z.string().nullable().optional(),
          title: z.string().nullable().optional(),
        })
        .strict(),
    })
    .strict(),
]);

type ArticleNode = {
  type: string;
  attrs?: Record<string, string | number | null>;
  content?: ArticleNode[];
  text?: string;
  marks?: z.infer<typeof markSchema>[];
};

const articleNodeSchema: z.ZodType<ArticleNode> = z.lazy(() =>
  z.discriminatedUnion("type", [
    z
      .object({
        type: z.literal("paragraph"),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("heading"),
        attrs: z.object({ level: z.union([z.literal(2), z.literal(3)]) }).strict(),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("text"),
        text: z.string().max(50_000),
        marks: z.array(markSchema).max(20).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("bulletList"),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("orderedList"),
        attrs: z
          .object({
            start: z.number().int().positive().nullable().optional(),
            type: z.string().nullable().optional(),
          })
          .strict()
          .optional(),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("listItem"),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("blockquote"),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z
      .object({
        type: z.literal("codeBlock"),
        attrs: z
          .object({ language: z.string().nullable().optional() })
          .strict()
          .optional(),
        content: z.array(articleNodeSchema).max(10_000).optional(),
      })
      .strict(),
    z.object({ type: z.literal("hardBreak") }).strict(),
    z.object({ type: z.literal("horizontalRule") }).strict(),
    z
      .object({
        type: z.literal("image"),
        attrs: z
          .object({
            src: z
              .string()
              .trim()
              .startsWith("/media/", "Sumber media harus berasal dari layanan Journal.")
              .max(2048),
            alt: z.string().trim().max(500).nullable().optional(),
            title: z.string().trim().max(500).nullable().optional(),
            width: z.number().int().positive().max(8192).nullable().optional(),
            height: z.number().int().positive().max(8192).nullable().optional(),
          })
          .strict(),
      })
      .strict(),
    z
      .object({
        type: z.literal("video"),
        attrs: z
          .object({
            src: z
              .string()
              .trim()
              .startsWith("/media/", "Sumber media harus berasal dari layanan Journal.")
              .max(2048),
            alt: z.string().trim().max(500).nullable().optional(),
            width: z.number().int().positive().max(8192),
            height: z.number().int().positive().max(8192),
          })
          .strict(),
      })
      .strict(),
  ]),
);

export const articleDocumentSchema = z
  .object({
    type: z.literal("doc"),
    content: z.array(articleNodeSchema).max(10_000),
  })
  .strict();

export type ValidArticleDocument = z.infer<typeof articleDocumentSchema>;
export type ValidArticleNode = ArticleNode;

export function getArticleText(document: ValidArticleDocument): string {
  function collect(node: ArticleNode): string {
    if (node.type === "text") return node.text ?? "";
    if (node.type === "hardBreak") return "\n";
    return node.content?.map(collect).join(" ") ?? "";
  }

  return document.content.map(collect).join("\n").trim();
}

export function getArticleReadTime(document: ValidArticleDocument) {
  const wordCount = getArticleText(document).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}
