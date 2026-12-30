import { categories } from "@/lib/data/content";
import type { JournalPost } from "@/lib/data/types";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

export function getEntryNumber(
  slug: string,
  orderedPosts: readonly JournalPost[],
) {
  const index = orderedPosts.findIndex((post) => post.slug === slug);
  if (index < 0) {
    throw new Error(`No entry number is defined for "${slug}".`);
  }
  return String(Math.max(14, orderedPosts.length + 6) - index).padStart(3, "0");
}

export function getChapterNumber(categorySlug: string) {
  const index = categories.findIndex((category) => category.slug === categorySlug);
  if (index < 0 || !romanNumerals[index]) {
    throw new Error(`No chapter number is defined for "${categorySlug}".`);
  }
  return romanNumerals[index];
}

export function getChapterLabel(categorySlug: string) {
  const category = categories.find((item) => item.slug === categorySlug);
  if (!category) {
    throw new Error(`No category is defined for "${categorySlug}".`);
  }
  return `BAB ${getChapterNumber(categorySlug)} · ${category.name}`;
}
