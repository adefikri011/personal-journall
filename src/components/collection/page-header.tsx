import Link from "next/link";
import { Suspense } from "react";
import type { CollectionCatalog } from "@/lib/data/queries";
import type { JournalCategory } from "@/lib/data/types";
import { getCategoryTint } from "@/components/desk/category-tints";
import { FolderIcon } from "@/components/desk/folder-icon";
import { Window } from "@/components/desk/window";
import {
  SkeletonLine,
  SkeletonRegion,
} from "@/components/desk/skeleton";
import { formatDate } from "@/lib/formatters";

function kindStatus(catalog: CollectionCatalog, total: number) {
  const { artikel, foto, video } = catalog.facets.kindCounts;

  return (
    <>
      {total} entri · {artikel} artikel · {foto} foto · {video} video
    </>
  );
}

function StatusSkeleton() {
  return (
    <SkeletonRegion as="span" className="desk-skeleton-inline-status">
      <SkeletonLine />
    </SkeletonRegion>
  );
}

async function CollectionHeaderStatus({
  catalogPromise,
}: {
  catalogPromise: Promise<CollectionCatalog>;
}) {
  const catalog = await catalogPromise;
  const latestDate = Object.values(catalog.facets.latestDateByCategory)
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1);

  return (
    <>
      {kindStatus(catalog, catalog.facets.totalEntries)}
      {latestDate ? (
        <>
          {" "}
          · diperbarui{" "}
          <time dateTime={latestDate}>{formatDate(latestDate)}</time>
        </>
      ) : null}
    </>
  );
}

async function CategoryHeaderStatus({
  catalogPromise,
  categorySlug,
}: {
  catalogPromise: Promise<CollectionCatalog>;
  categorySlug: string;
}) {
  const catalog = await catalogPromise;
  const total = catalog.facets.categoryCounts[categorySlug] ?? 0;
  return kindStatus(catalog, total);
}

export function CollectionPageHeader({
  catalogPromise,
}: {
  catalogPromise: Promise<CollectionCatalog>;
}) {
  return (
    <header className="collection-page-header">
      <p className="collection-page-header__eyebrow">koleksi /</p>
      <h1>
        Ditulis, dipotret, <span className="desk-highlight">direkam.</span>
      </h1>
      <p>
        Telusuri artikel, foto, dan video berdasarkan bab atau format.
      </p>
      <p className="collection-page-header__status">
        <Suspense fallback={<StatusSkeleton />}>
          <CollectionHeaderStatus catalogPromise={catalogPromise} />
        </Suspense>
      </p>
    </header>
  );
}

export function CategoryPageHeader({
  category,
  catalogPromise,
}: {
  category: JournalCategory;
  catalogPromise: Promise<CollectionCatalog>;
}) {
  const tint = getCategoryTint(category.slug);

  return (
    <>
      <nav aria-label="Breadcrumb koleksi" className="collection-breadcrumb">
        <ol>
          <li>
            <Link href="/journal">koleksi</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{category.name}</li>
        </ol>
      </nav>
      <Window
        className="collection-category-window"
        headingLevel={null}
        status={
          <Suspense fallback={<StatusSkeleton />}>
            <CategoryHeaderStatus
              catalogPromise={catalogPromise}
              categorySlug={category.slug}
            />
          </Suspense>
        }
        tint={tint}
        title={`koleksi / ${category.slug}`}
        titleText="ink"
      >
        <div className="collection-category-heading">
          <FolderIcon size={64} tint={tint} />
          <div>
            <h1>{category.name}</h1>
            {category.description ? <p>{category.description}</p> : null}
          </div>
        </div>
      </Window>
    </>
  );
}
