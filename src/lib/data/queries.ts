import {
  categories,
  currentFocus,
  milestones,
  moments,
  posts,
} from "./mock-data";
import type {
  CurrentFocus,
  JournalCategory,
  JournalMoment,
  JournalPost,
  Milestone,
} from "./types";

const MOCK_LATENCY_MS = 800;

async function simulateLatency<T>(value: T): Promise<T> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, MOCK_LATENCY_MS);
  });
  return value;
}

export async function getPosts(): Promise<JournalPost[]> {
  const sortedPosts = [...posts].sort((a, b) =>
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
  const categoryPosts = posts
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
