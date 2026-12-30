import type { MetadataRoute } from "next";
import {
  getCategories,
  getMilestones,
  getMoments,
  getPosts,
} from "@/lib/data/queries";
import { SITE_URL } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, milestones, moments, posts] = await Promise.all([
    getCategories(),
    getMilestones(),
    getMoments(),
    getPosts(),
  ]);

  const staticRoutes = ["/", "/about"];
  if (posts.length > 0) staticRoutes.push("/journal", "/archive");
  const hasPublicJejakContent = milestones.length > 0 || moments.length > 0;
  if (hasPublicJejakContent) {
    staticRoutes.push("/jejak");
  }

  const populatedCategories = categories
    .filter((category) =>
      posts.some((post) => post.categorySlug === category.slug),
    )
    .map((category) => `/categories/${category.slug}`);

  const publishedPosts = posts
    .map((post) => `/journal/${post.slug}`);

  return [...staticRoutes, ...populatedCategories, ...publishedPosts].map(
    (pathname) => ({
      url: `${SITE_URL}${pathname}`,
    }),
  );
}
