import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionExplorer } from "@/components/collection/collection-explorer";
import { CategoryPageHeader } from "@/components/collection/page-header";
import {
  hasCollectionQueryParams,
  parseCollectionQuery,
  type CollectionSearchParams,
} from "@/lib/collection-params";
import { getCollectionCatalog } from "@/lib/data/queries";
import { categories } from "@/lib/data/mock-data";
import { serializeJsonLd } from "@/lib/json-ld";
import { IS_DEMO_MODE, SITE_URL } from "@/lib/site-config";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const [{ slug }, rawSearchParams] = await Promise.all([params, searchParams]);
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return {
      title: "Bab tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const catalog = await getCollectionCatalog(slug);
  const empty = (catalog.facets.categoryCounts[slug] ?? 0) === 0;
  const noindex =
    IS_DEMO_MODE || empty || hasCollectionQueryParams(rawSearchParams);

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${category.name} — Koleksi Journal`,
      description: category.description,
      url: `/categories/${category.slug}`,
    },
  };
}

export default async function CategoryCollectionPage({
  params,
  searchParams,
}: PageProps<"/categories/[slug]">) {
  const [{ slug }, rawSearchParams] = await Promise.all([
    params,
    searchParams as Promise<CollectionSearchParams>,
  ]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const catalog = await getCollectionCatalog(slug);
  const query = parseCollectionQuery(rawSearchParams);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Koleksi",
        item: `${SITE_URL}/journal`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `${SITE_URL}/categories/${category.slug}`,
      },
    ],
  };

  return (
    <main className="collection-page" id="main">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbSchema),
        }}
        type="application/ld+json"
      />
      <CategoryPageHeader category={category} catalog={catalog} />
      <CollectionExplorer
        catalog={catalog}
        categorySlug={category.slug}
        query={query}
      />
    </main>
  );
}
