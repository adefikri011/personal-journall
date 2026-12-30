import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { requireOwnerSession } from "@/lib/admin-auth";
import { articleDocumentSchema } from "@/lib/article-document-schema";
import { db } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import type { ArticleDocument } from "@/lib/data/types";

type ArticleRow = Pick<
  typeof articles.$inferSelect,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "content"
  | "categorySlug"
  | "tags"
  | "status"
  | "publishedAt"
  | "updatedAt"
  | "seoTitle"
  | "seoDescription"
>;

type ArticleSummaryRow = Pick<
  typeof articles.$inferSelect,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "categorySlug"
  | "status"
  | "publishedAt"
  | "updatedAt"
>;

export type AdminArticle = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: ArticleDocument;
  categorySlug: string;
  tags: string[];
  status: "draft" | "published";
  publishedAt: string | null;
  updatedAt: string;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type AdminArticleSummary = Omit<AdminArticle, "content" | "tags" | "seoTitle" | "seoDescription">;

function toDateOnly(value: Date) {
  return value.toISOString().slice(0, 10);
}

function mapAdminArticle(row: ArticleRow): AdminArticle {
  const content = articleDocumentSchema.safeParse(row.content);
  if (!content.success) {
    throw new Error(`Artikel "${row.id}" memiliki dokumen yang tidak valid.`);
  }

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: content.data,
    categorySlug: row.categorySlug,
    tags: row.tags,
    status: row.status,
    publishedAt: row.publishedAt ? toDateOnly(row.publishedAt) : null,
    updatedAt: toDateOnly(row.updatedAt),
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

function mapAdminArticleSummary(row: ArticleSummaryRow): AdminArticleSummary {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    categorySlug: row.categorySlug,
    status: row.status,
    publishedAt: row.publishedAt ? toDateOnly(row.publishedAt) : null,
    updatedAt: toDateOnly(row.updatedAt),
  };
}

export async function getOwnerArticles() {
  const owner = await requireOwnerSession();
  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      excerpt: articles.excerpt,
      categorySlug: articles.categorySlug,
      status: articles.status,
      publishedAt: articles.publishedAt,
      updatedAt: articles.updatedAt,
    })
    .from(articles)
    .where(eq(articles.authorId, owner.id))
    .orderBy(desc(articles.updatedAt));

  return rows.map(mapAdminArticleSummary);
}

export async function getOwnerArticleById(id: string) {
  const owner = await requireOwnerSession();
  const [row] = await db
    .select()
    .from(articles)
    .where(and(eq(articles.id, id), eq(articles.authorId, owner.id)))
    .limit(1);

  return row ? mapAdminArticle(row) : undefined;
}
