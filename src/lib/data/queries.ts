import "server-only";
import { cache } from "react";
import { and, asc, desc, eq, isNotNull, lte } from "drizzle-orm";
import {
  articleDocumentSchema,
  getArticleReadTime,
  getArticleText,
} from "@/lib/article-document-schema";
import { db } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import {
  categories,
  currentFocus,
  milestones,
  moments,
} from "./content";
import { getEntryKind, type EntryKind } from "./entry-kind";
import type {
  CurrentFocus,
  JournalCategory,
  JournalMoment,
  JournalPost,
  Milestone,
} from "./types";

function toDateOnly(value: Date) {
  return value.toISOString().slice(0, 10);
}

function mapPublicArticle(row: typeof articles.$inferSelect): JournalPost {
  if (!row.publishedAt) {
    throw new Error(`Artikel "${row.id}" tidak memiliki tanggal publikasi.`);
  }

  const parsedContent = articleDocumentSchema.safeParse(row.content);
  if (!parsedContent.success) {
    throw new Error(`Artikel "${row.id}" memiliki dokumen yang tidak valid.`);
  }

  const category = categories.find((item) => item.slug === row.categorySlug);
  const contentText = getArticleText(parsedContent.data);
  const excerpt =
    row.excerpt ||
    `${contentText.slice(0, 180).trimEnd()}${contentText.length > 180 ? "…" : ""}`;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt,
    categorySlug: row.categorySlug,
    publishedAt: toDateOnly(row.publishedAt),
    readTime: getArticleReadTime(parsedContent.data),
    chapter: category?.name ?? "",
    coverImage: "",
    coverImageAlt: "",
    imageCaption: "",
    tags: row.tags,
    featured: false,
    sections: [],
    content: parsedContent.data,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    updatedAt: toDateOnly(row.updatedAt),
  };
}

const getPublishedArticleRows = cache(async () => {
  const now = new Date();
  return db
    .select()
    .from(articles)
    .where(
      and(
        eq(articles.status, "published"),
        isNotNull(articles.publishedAt),
        lte(articles.publishedAt, now),
      ),
    )
    .orderBy(desc(articles.publishedAt), asc(articles.slug));
});

export async function getPosts(): Promise<JournalPost[]> {
  const rows = await getPublishedArticleRows();
  return rows.map(mapPublicArticle);
}

export async function getCurrentFocus(): Promise<CurrentFocus | null> {
  return currentFocus;
}

export async function getPostBySlug(
  slug: string,
): Promise<JournalPost | undefined> {
  const now = new Date();
  const [row] = await db
    .select()
    .from(articles)
    .where(
      and(
        eq(articles.slug, slug),
        eq(articles.status, "published"),
        isNotNull(articles.publishedAt),
        lte(articles.publishedAt, now),
      ),
    )
    .limit(1);

  return row ? mapPublicArticle(row) : undefined;
}

export async function getCategories(): Promise<JournalCategory[]> {
  return categories;
}

export async function getCategoryBySlug(
  slug: string,
): Promise<JournalCategory | undefined> {
  return categories.find((category) => category.slug === slug);
}

export async function getCategoryPosts(slug: string): Promise<JournalPost[]> {
  return (await getPosts()).filter((post) => post.categorySlug === slug);
}

export async function getMilestones(): Promise<Milestone[]> {
  return [...milestones].sort((first, second) =>
    second.date.localeCompare(first.date),
  );
}

export async function getMoments(): Promise<JournalMoment[]> {
  return [...moments].sort((first, second) =>
    second.date.localeCompare(first.date),
  );
}

export type CollectionEntry = JournalPost & {
  kind: EntryKind;
  fileName: string;
  number: string;
};

export type CollectionFacets = {
  totalEntries: number;
  categoryCounts: Record<string, number>;
  latestDateByCategory: Record<string, string | null>;
  kindCounts: Record<EntryKind, number>;
};

export type CollectionCatalog = {
  entries: CollectionEntry[];
  categories: JournalCategory[];
  facets: CollectionFacets;
};

const kindExtensions: Record<EntryKind, string> = {
  artikel: ".md",
  foto: ".jpg",
  video: ".mp4",
};

const getCollectionSource = cache(async () => {
  const [sourcePosts, categoryList] = await Promise.all([
    getPosts(),
    getCategories(),
  ]);
  const firstNumber = Math.max(14, sourcePosts.length + 6);
  const entries = sourcePosts.map((post, index) => {
    const kind = getEntryKind(post);
    const number = String(firstNumber - index).padStart(3, "0");

    return {
      ...post,
      kind,
      number,
      fileName: `${number}-${post.slug}${kindExtensions[kind]}`,
    };
  });
  const categoryCounts = Object.fromEntries(
    categoryList.map((category) => [category.slug, 0]),
  );
  const latestDateByCategory = Object.fromEntries(
    categoryList.map((category) => [category.slug, null]),
  ) as Record<string, string | null>;

  for (const entry of entries) {
    categoryCounts[entry.categorySlug] =
      (categoryCounts[entry.categorySlug] ?? 0) + 1;
    if (!latestDateByCategory[entry.categorySlug]) {
      latestDateByCategory[entry.categorySlug] = entry.publishedAt;
    }
  }

  return {
    entries,
    categories: categoryList,
    categoryCounts,
    latestDateByCategory,
  };
});

export async function getCollectionCatalog(
  selectedCategory = "all",
): Promise<CollectionCatalog> {
  const {
    entries,
    categories: categoryList,
    categoryCounts,
    latestDateByCategory,
  } = await getCollectionSource();
  const selectedEntries =
    selectedCategory === "all"
      ? entries
      : entries.filter((entry) => entry.categorySlug === selectedCategory);
  const kindCounts: Record<EntryKind, number> = {
    artikel: 0,
    foto: 0,
    video: 0,
  };

  for (const entry of selectedEntries) {
    kindCounts[entry.kind] += 1;
  }

  return {
    entries,
    categories: categoryList,
    facets: {
      totalEntries: entries.length,
      categoryCounts,
      latestDateByCategory,
      kindCounts,
    },
  };
}

export async function getCollectionFacets({
  category = "all",
}: {
  category?: string;
} = {}): Promise<CollectionFacets> {
  const { facets } = await getCollectionCatalog(category);
  return facets;
}
