"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { requireOwnerSession } from "@/lib/admin-auth";
import {
  articleDocumentSchema,
  getArticleText,
} from "@/lib/article-document-schema";
import type { ArticleFormState } from "@/lib/article-form-state";
import { db } from "@/lib/db";
import { articleMedia, articles, mediaAssets } from "@/lib/db/schema";
import { categories } from "@/lib/data/content";

const articleFieldsSchema = z.object({
  title: z.string().trim().min(1, "Masukkan judul tulisan.").max(180),
  slug: z
    .string()
    .trim()
    .min(1, "Masukkan slug tulisan.")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Gunakan huruf kecil, angka, dan tanda hubung."),
  excerpt: z.string().trim().max(320, "Ringkasan maksimal 320 karakter."),
  categorySlug: z.string().refine(
    (value) => categories.some((category) => category.slug === value),
    "Pilih kategori yang tersedia.",
  ),
  tags: z.string().max(600),
  seoTitle: z.string().trim().max(180, "Judul SEO maksimal 180 karakter."),
  seoDescription: z
    .string()
    .trim()
    .max(320, "Deskripsi SEO maksimal 320 karakter."),
  intent: z.enum(["draft", "published"]),
});

function formString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function collectFieldErrors(error: z.ZodError): ArticleFormState["fieldErrors"] {
  const fieldErrors: NonNullable<ArticleFormState["fieldErrors"]> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      field === "title" ||
      field === "slug" ||
      field === "excerpt" ||
      field === "categorySlug" ||
      field === "tags" ||
      field === "seoTitle" ||
      field === "seoDescription"
    ) {
      fieldErrors[field] ??= issue.message;
    }
  }

  return fieldErrors;
}

function isUniqueViolation(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  );
}

function excerptFromContent(text: string) {
  const summary = text.replace(/\s+/g, " ").trim();
  return `${summary.slice(0, 180).trimEnd()}${summary.length > 180 ? "…" : ""}`;
}

function parseTags(value: string) {
  return [...new Set(value.split(",").map((tag) => tag.trim()).filter(Boolean))];
}

async function saveArticle(
  articleId: string | null,
  formData: FormData,
): Promise<ArticleFormState> {
  const owner = await requireOwnerSession();
  const fields = articleFieldsSchema.safeParse({
    title: formString(formData, "title"),
    slug: formString(formData, "slug"),
    excerpt: formString(formData, "excerpt"),
    categorySlug: formString(formData, "categorySlug"),
    tags: formString(formData, "tags"),
    seoTitle: formString(formData, "seoTitle"),
    seoDescription: formString(formData, "seoDescription"),
    intent: formString(formData, "intent"),
  });

  if (!fields.success) {
    return {
      message: "Periksa kembali informasi tulisan.",
      fieldErrors: collectFieldErrors(fields.error),
    };
  }

  const tags = parseTags(fields.data.tags);
  if (tags.length > 12 || tags.some((tag) => tag.length > 40)) {
    return {
      message: "Tag dibatasi hingga 12 item dan 40 karakter per tag.",
      fieldErrors: { tags: "Periksa jumlah atau panjang tag." },
    };
  }

  let rawContent: unknown;
  try {
    rawContent = JSON.parse(formString(formData, "content"));
  } catch {
    return {
      message: "Isi tulisan tidak terbaca. Coba periksa kembali sebelum menyimpan.",
      fieldErrors: { content: "Isi tulisan tidak valid." },
    };
  }

  const content = articleDocumentSchema.safeParse(rawContent);
  if (!content.success) {
    return {
      message: "Isi tulisan memuat format yang tidak didukung.",
      fieldErrors: { content: "Periksa kembali struktur tulisan." },
    };
  }

  const articleText = getArticleText(content.data);
  const mediaIds = [
    ...new Set(
      [...JSON.stringify(content.data).matchAll(/\/media\/([0-9a-f-]{36})/gi)].map(
        (match) => match[1].toLowerCase(),
      ),
    ),
  ];

  if (
    !articleText &&
    !JSON.stringify(content.data).includes("/media/")
  ) {
    return {
      message: "Tambahkan isi tulisan sebelum menyimpan.",
      fieldErrors: { content: "Isi tulisan tidak boleh kosong." },
    };
  }

  if (mediaIds.length > 30) {
    return {
      message: "Tulisan dibatasi hingga 30 media.",
      fieldErrors: { content: "Kurangi jumlah foto atau video." },
    };
  }

  if (mediaIds.length > 0) {
    const ownedMedia = await db
      .select({ id: mediaAssets.id })
      .from(mediaAssets)
      .where(
        and(
          eq(mediaAssets.ownerId, owner.id),
          eq(mediaAssets.status, "ready"),
          inArray(mediaAssets.id, mediaIds),
        ),
      );

    if (ownedMedia.length !== mediaIds.length) {
      return {
        message: "Ada media yang tidak valid atau belum selesai diunggah.",
        fieldErrors: { content: "Unggah ulang media yang ditandai." },
      };
    }
  }

  const now = new Date();
  let savedId: string | undefined;

  try {
    if (articleId) {
      const [existing] = await db
        .select({
          id: articles.id,
          status: articles.status,
          publishedAt: articles.publishedAt,
        })
        .from(articles)
        .where(and(eq(articles.id, articleId), eq(articles.authorId, owner.id)))
        .limit(1);

      if (!existing) {
        return { message: "Tulisan tidak ditemukan atau tidak dapat diakses." };
      }

      const publishedAt =
        fields.data.intent === "published"
          ? existing.status === "published" && existing.publishedAt
            ? existing.publishedAt
            : now
          : null;

      const [updated] = await db
        .update(articles)
        .set({
          slug: fields.data.slug,
          title: fields.data.title,
          excerpt: fields.data.excerpt || excerptFromContent(articleText),
          content: content.data,
          categorySlug: fields.data.categorySlug,
          tags,
          status: fields.data.intent,
          publishedAt,
          seoTitle: fields.data.seoTitle || null,
          seoDescription: fields.data.seoDescription || null,
          updatedAt: now,
        })
        .where(and(eq(articles.id, articleId), eq(articles.authorId, owner.id)))
        .returning({ id: articles.id });

      savedId = updated?.id;
    } else {
      const [created] = await db
        .insert(articles)
        .values({
          id: randomUUID(),
          authorId: owner.id,
          slug: fields.data.slug,
          title: fields.data.title,
          excerpt: fields.data.excerpt || excerptFromContent(articleText),
          content: content.data,
          categorySlug: fields.data.categorySlug,
          tags,
          status: fields.data.intent,
          publishedAt: fields.data.intent === "published" ? now : null,
          seoTitle: fields.data.seoTitle || null,
          seoDescription: fields.data.seoDescription || null,
          updatedAt: now,
        })
        .onConflictDoNothing({ target: articles.slug })
        .returning({ id: articles.id });

      savedId = created?.id;
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return {
        message: "Slug ini sudah digunakan. Pilih slug lain sebelum menyimpan.",
        fieldErrors: { slug: "Slug sudah dipakai tulisan lain." },
      };
    }

    console.error("Gagal menyimpan tulisan jurnal.", error);
    return {
      message:
        "Tulisan gagal disimpan. Isi yang sudah diketik tetap tersedia, silakan coba lagi.",
    };
  }

  if (!savedId) {
    return {
      message: "Slug ini sudah digunakan. Pilih slug lain sebelum menyimpan.",
      fieldErrors: { slug: "Slug sudah dipakai tulisan lain." },
    };
  }

  await db.delete(articleMedia).where(eq(articleMedia.articleId, savedId));
  if (mediaIds.length > 0) {
    await db.insert(articleMedia).values(
      mediaIds.map((mediaId) => ({
        articleId: savedId,
        mediaId,
      })),
    );
  }

  revalidatePath("/admin/articles");
  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/archive");
  revalidatePath("/sitemap.xml");
  revalidatePath("/journal/[slug]", "page");
  revalidatePath("/categories/[slug]", "page");
  redirect("/admin/articles");
}

export async function createArticleAction(
  _previousState: ArticleFormState,
  formData: FormData,
) {
  return saveArticle(null, formData);
}

export async function updateArticleAction(
  articleId: string,
  _previousState: ArticleFormState,
  formData: FormData,
) {
  return saveArticle(articleId, formData);
}
