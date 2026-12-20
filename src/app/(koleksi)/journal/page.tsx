import type { Metadata } from "next";
import { CollectionExplorer } from "@/components/collection/collection-explorer";
import { CollectionPageHeader } from "@/components/collection/page-header";
import {
  hasCollectionQueryParams,
  parseCollectionQuery,
  type CollectionSearchParams,
} from "@/lib/collection-params";
import { getCollectionCatalog } from "@/lib/data/queries";
import { IS_DEMO_MODE } from "@/lib/site-config";

export async function generateMetadata({
  searchParams,
}: PageProps<"/journal">): Promise<Metadata> {
  const params = await searchParams;
  const noindex = IS_DEMO_MODE || hasCollectionQueryParams(params);
  const description =
    "Jelajahi artikel, foto, dan video yang disusun dalam bab-bab Koleksi Journal.";

  return {
    title: "Koleksi",
    description,
    alternates: { canonical: "/journal" },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: "Koleksi — Journal",
      description,
      url: "/journal",
    },
  };
}

export default async function CollectionPage({
  searchParams,
}: PageProps<"/journal">) {
  const [params, catalog] = await Promise.all([
    searchParams as Promise<CollectionSearchParams>,
    getCollectionCatalog(),
  ]);
  const query = parseCollectionQuery(params);

  return (
    <main className="collection-page" id="main">
      <CollectionPageHeader catalog={catalog} />
      <CollectionExplorer catalog={catalog} categorySlug="all" query={query} />
    </main>
  );
}
