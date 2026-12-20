import type { MetadataRoute } from "next";
import { categories, posts } from "@/lib/data/mock-data";
import { SITE_URL, IS_DEMO_MODE } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_DEMO_MODE) {
    return [];
  }

  const staticRoutes = [
    "/",
    "/journal",
    "/categories",
    "/archive",
    "/milestones",
    "/moments",
    "/about",
  ];

  const populatedCategories = categories
    .filter((category) =>
      posts.some((post) => post.categorySlug === category.slug && !post.isDemo),
    )
    .map((category) => `/categories/${category.slug}`);

  const publishedPosts = posts
    .filter((post) => !post.isDemo)
    .map((post) => `/journal/${post.slug}`);

  return [...staticRoutes, ...populatedCategories, ...publishedPosts].map(
    (pathname) => ({
      url: `${SITE_URL}${pathname}`,
    }),
  );
}
