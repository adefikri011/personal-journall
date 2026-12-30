import type { Metadata } from "next";
import { CollectionExplorer } from "@/components/collection/collection-explorer";
import { CollectionPageHeader } from "@/components/collection/page-header";
import {
  hasCollectionQueryParams,
  type CollectionSearchParams,
} from "@/lib/collection-params";
import { getCollectionCatalog } from "@/lib/data/queries";

export async function generateMetadata({
  searchParams,
}: PageProps<"/journal">): Promise<Metadata> {
  const params = await searchParams;
  const catalog = await getCollectionCatalog();
  const noindex =
    catalog.entries.length === 0 || hasCollectionQueryParams(params);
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

export default function CollectionPage({
  searchParams,
}: PageProps<"/journal">) {
  const catalogPromise = getCollectionCatalog();

  return (
    <main className="collection-page" id="main">
      <CollectionPageHeader catalogPromise={catalogPromise} />
      <CollectionExplorer
        catalogPromise={catalogPromise}
        categorySlug="all"
        searchParams={searchParams as Promise<CollectionSearchParams>}
      />
    </main>
  );
}
