import { categories, posts } from "@/lib/data/mock-data";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

const orderedPosts = [...posts].sort(
  (first, second) =>
    new Date(`${second.publishedAt}T00:00:00Z`).getTime() -
    new Date(`${first.publishedAt}T00:00:00Z`).getTime(),
);

const entryNumbers = new Map(
  orderedPosts.map((post, index) => [
    post.slug,
    String(Math.max(14, orderedPosts.length + 6) - index).padStart(3, "0"),
  ]),
);

export function getEntryNumber(slug: string) {
  const number = entryNumbers.get(slug);
  if (!number) {
    throw new Error(`No entry number is defined for "${slug}".`);
  }
  return number;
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
