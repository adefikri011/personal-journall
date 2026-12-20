export const categoryTints: Record<string, string> = {
  academic: "var(--color-category-academic)",
  "campus-organization": "var(--color-category-campus)",
  "technology-learning": "var(--color-category-technology)",
  "projects-experiments": "var(--color-category-projects)",
  "personal-notes": "var(--color-category-personal)",
  "events-documentation": "var(--color-category-events)",
};

export function getCategoryTint(slug: string) {
  return categoryTints[slug] ?? "var(--color-pine)";
}
