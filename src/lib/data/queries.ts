import { cache } from "react";
import {
  canonicalPosts,
  categories,
  collectionFixtureSet,
  currentFocus,
  milestones,
  moments,
  posts,
} from "./mock-data";
import { getEntryKind, type EntryKind } from "./entry-kind";
import type {
  CurrentFocus,
  JournalCategory,
  JournalMoment,
  JournalPost,
  Milestone,
} from "./types";
import { IS_DEMO_MODE } from "@/lib/site-config";

const MOCK_LATENCY_MS = 800;

async function simulateLatency<T>(value: T): Promise<T> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, MOCK_LATENCY_MS);
  });
  return value;
}

export async function getPosts(): Promise<JournalPost[]> {
  const sortedPosts = [...canonicalPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return simulateLatency(sortedPosts);
}

export async function getCurrentFocus(): Promise<CurrentFocus> {
  return simulateLatency(currentFocus);
}

export async function getPostBySlug(
  slug: string,
): Promise<JournalPost | undefined> {
  return simulateLatency(posts.find((post) => post.slug === slug));
}

export async function getCategories(): Promise<JournalCategory[]> {
  return simulateLatency(categories);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<JournalCategory | undefined> {
  return simulateLatency(categories.find((category) => category.slug === slug));
}

export async function getCategoryPosts(slug: string): Promise<JournalPost[]> {
  const categoryPosts = canonicalPosts
    .filter((post) => post.categorySlug === slug)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return simulateLatency(categoryPosts);
}

export async function getMilestones(): Promise<Milestone[]> {
  return simulateLatency(
    [...milestones].sort((a, b) => b.date.localeCompare(a.date)),
  );
}

export async function getMoments(): Promise<JournalMoment[]> {
  return simulateLatency(
    [...moments].sort((a, b) => b.date.localeCompare(a.date)),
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

function isValidPublishedDate(value: string) {
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && timestamp <= Date.now();
}

const getCollectionSource = cache(async () => {
  const [sourcePosts, categoryList] = await Promise.all([
    simulateLatency(posts),
    getCategories(),
  ]);
  const orderedPosts = sourcePosts
    .filter(
      (post) =>
        (!post.isDemo || IS_DEMO_MODE) &&
        isValidPublishedDate(post.publishedAt) &&
        !(
          IS_DEMO_MODE &&
          collectionFixtureSet.emptyChapterSlug === post.categorySlug
        ),
    )
    .sort(
      (first, second) =>
        second.publishedAt.localeCompare(first.publishedAt) ||
        first.slug.localeCompare(second.slug),
    );
  const firstNumber = Math.max(14, orderedPosts.length + 6);
  const entries = orderedPosts.map((post, index) => {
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
