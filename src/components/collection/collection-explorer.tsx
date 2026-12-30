import Link from "next/link";
import { Suspense } from "react";
import type { CSSProperties } from "react";
import { Window } from "@/components/desk/window";
import { getCategoryTint } from "@/components/desk/category-tints";
import {
  ChapterRailSkeleton,
  CollectionDrawerSkeleton,
  CollectionEntriesSkeleton,
} from "@/components/desk/skeleton/page-skeletons";
import { ChapterRail } from "@/components/collection/chapter-rail";
import { CollectionControls } from "@/components/collection/collection-controls";
import { MediaFigure } from "@/components/collection/media-figure";
import { collectionHref } from "@/lib/collection-links";
import type { CollectionCatalog, CollectionEntry } from "@/lib/data/queries";
import {
  parseCollectionQuery,
  type CollectionQuery,
  type CollectionSearchParams,
} from "@/lib/collection-params";
import { formatDate } from "@/lib/formatters";

type CollectionExplorerProps = {
  catalogPromise: Promise<CollectionCatalog>;
  categorySlug: string;
  searchParams: Promise<CollectionSearchParams>;
};

function categoryName(catalog: CollectionCatalog, slug: string) {
  return (
    catalog.categories.find((category) => category.slug === slug)?.name ??
    "Semua bab"
  );
}

function entryMetric(entry: CollectionEntry) {
  if (entry.kind === "foto") {
    return `${entry.gallery?.length ?? 0} foto`;
  }

  if (entry.kind === "video") {
    const seconds = entry.video?.durationSeconds;
    if (seconds === undefined) return "durasi belum dicatat";
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  return `${entry.readTime} menit baca`;
}

function entryMedia(entry: CollectionEntry) {
  if (entry.kind === "video" && entry.video) {
    return <MediaFigure media={entry.video} mode="preview" />;
  }

  if (entry.kind === "foto" && entry.gallery?.[0]) {
    return <MediaFigure media={entry.gallery[0]} mode="preview" />;
  }

  return null;
}

function CollectionList({
  entries,
  categories,
}: {
  entries: CollectionEntry[];
  categories: CollectionCatalog["categories"];
}) {
  return (
    <ol className="collection-entry-list">
      {entries.map((entry) => {
        const tint = getCategoryTint(entry.categorySlug);
        const media = entryMedia(entry);
        const fileName = entry.fileName.slice(entry.number.length + 1);

        return (
          <li className="collection-entry" key={entry.id}>
            <Link
              className={`collection-entry__link${media ? " has-media" : ""}`}
              href={`/journal/${entry.slug}`}
            >
              <span className="collection-entry__number">{entry.number}</span>
              <span className="collection-entry__file">
                <span className="collection-entry__filename">{fileName}</span>
              </span>
              <div className="collection-entry__copy">
                <h3 className="collection-entry__title">{entry.title}</h3>
                <span className="collection-entry__excerpt">{entry.excerpt}</span>
                <span className="collection-entry__metadata">
                  <span
                    className="collection-entry__category"
                    style={{ "--category-tint": tint } as CSSProperties}
                  >
                    <span aria-hidden="true" />
                    {categories.find(
                      (category) => category.slug === entry.categorySlug,
                    )?.name ?? "Tanpa bab"}
                  </span>
                  <time dateTime={entry.publishedAt}>
                    {formatDate(entry.publishedAt)}
                  </time>
                  <span>{entryMetric(entry)}</span>
                </span>
              </div>
              {media ? (
                <div
                  className="collection-entry__media"
                  data-kind={entry.kind}
                >
                  {media}
                </div>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function CollectionGallery({ entries }: { entries: CollectionEntry[] }) {
  return (
    <ul className="collection-gallery">
      {entries.map((entry) => {
        const media = entryMedia(entry);

        if (!media) {
          return (
            <li key={entry.id}>
              <Link
                className="collection-gallery-text"
                href={`/journal/${entry.slug}`}
              >
                <span className="collection-gallery-text__filename">
                  {entry.fileName}
                </span>
                <span className="collection-gallery-text__title">
                  {entry.title}
                </span>
                <span>{entry.excerpt}</span>
                <time dateTime={entry.publishedAt}>
                  {formatDate(entry.publishedAt)}
                </time>
              </Link>
            </li>
          );
        }

        return (
          <li key={entry.id}>
            <Link
              aria-label={`${entry.fileName}: ${entry.title}`}
              className="collection-gallery-link"
              href={`/journal/${entry.slug}`}
            >
              <Window
                className="collection-gallery-window"
                headingLevel={null}
                status={`${entry.kind} · ${formatDate(entry.publishedAt)}`}
                title={entry.fileName}
              >
                <div className="collection-gallery-media">{media}</div>
              </Window>
              <span className="collection-gallery-caption">
                <strong>{entry.title}</strong>
                <time dateTime={entry.publishedAt}>
                  {formatDate(entry.publishedAt)}
                </time>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function CollectionEmptyState({
  categorySlug,
  catalog,
  query,
}: {
  categorySlug: string;
  catalog: CollectionCatalog;
  query: CollectionQuery;
}) {
  const categoryLinks = catalog.categories
    .filter((category) => category.slug !== categorySlug)
    .filter((category) => (catalog.facets.categoryCounts[category.slug] ?? 0) > 0);
  const catalogIsEmpty = catalog.facets.totalEntries === 0;

  return (
    <Window
      className="collection-empty-window"
      headingLevel={null}
      title="koleksi / (kosong)"
    >
      <div className="collection-empty">
        <p>
          {catalogIsEmpty
            ? "Belum ada entri di Koleksi."
            : "Tidak ada entri yang cocok dengan pilihan ini."}
        </p>
        {catalogIsEmpty ? (
          <Link href="/">Kembali ke beranda</Link>
        ) : (
          <Link href="/journal">Hapus semua filter</Link>
        )}
        {categoryLinks.length > 0 ? (
          <nav aria-label="Bab lain yang memiliki entri">
            <ul>
              {categoryLinks.map((category) => (
                <li key={category.slug}>
                  <Link href={`/categories/${category.slug}`}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <span className="sr-only">
          {query.query ? `Kata kunci: ${query.query}` : ""}
        </span>
      </div>
    </Window>
  );
}

async function CollectionRailContent({
  catalogPromise,
  categorySlug,
}: {
  catalogPromise: Promise<CollectionCatalog>;
  categorySlug: string;
}) {
  const catalog = await catalogPromise;
  return (
    <ChapterRail
      activeSlug={categorySlug}
      categories={catalog.categories}
      facets={catalog.facets}
    />
  );
}

async function CollectionControlsContent({
  catalogPromise,
  categorySlug,
  searchParams,
}: CollectionExplorerProps) {
  const [catalog, rawSearchParams] = await Promise.all([
    catalogPromise,
    searchParams,
  ]);
  const query = parseCollectionQuery(rawSearchParams);
  const pathname =
    categorySlug === "all" ? "/journal" : `/categories/${categorySlug}`;

  return (
    <CollectionControls
      categorySlug={categorySlug}
      categoryName={categoryName(catalog, categorySlug)}
      facets={catalog.facets}
      pathname={pathname}
      query={query}
    />
  );
}

async function CollectionResultsContent({
  catalogPromise,
  categorySlug,
  query,
}: {
  catalogPromise: Promise<CollectionCatalog>;
  categorySlug: string;
  query: CollectionQuery;
}) {
  const catalog = await catalogPromise;
  const categoryLabel = categoryName(catalog, categorySlug);
  const basePath =
    categorySlug === "all" ? "/journal" : `/categories/${categorySlug}`;
  const normalizedQuery = query.query.toLocaleLowerCase("id-ID");
  const filteredEntries = catalog.entries
    .filter((entry) => categorySlug === "all" || entry.categorySlug === categorySlug)
    .filter((entry) => !query.kind || entry.kind === query.kind)
    .filter((entry) => {
      if (!normalizedQuery) return true;
      const chapter = categoryName(catalog, entry.categorySlug);
      return [
        entry.title,
        entry.excerpt,
        entry.fileName,
        chapter,
        ...entry.tags,
      ]
        .join(" ")
        .toLocaleLowerCase("id-ID")
        .includes(normalizedQuery);
    })
    .sort((first, second) => {
      const order = first.publishedAt.localeCompare(second.publishedAt);
      return query.sort === "terlama"
        ? order || first.slug.localeCompare(second.slug)
        : -order || first.slug.localeCompare(second.slug);
    });
  const pageSize = query.view === "galeri" ? 24 : 12;
  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / pageSize));
  const page = Math.min(query.page, pageCount);
  const visibleEntries = filteredEntries.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );
  const kindSummary = query.kind
    ? query.kind
    : "semua format";
  const resultSummary = `${filteredEntries.length} entri - ${categoryLabel} - ${kindSummary}`;

  return (
    <div className="collection-results">
      <p aria-live="polite" className="sr-only">
        {resultSummary}
      </p>
      {visibleEntries.length > 0 ? (
        query.view === "galeri" ? (
          <CollectionGallery entries={visibleEntries} />
        ) : (
          <CollectionList
            categories={catalog.categories}
            entries={visibleEntries}
          />
        )
      ) : (
        <CollectionEmptyState
          catalog={catalog}
          categorySlug={categorySlug}
          query={query}
        />
      )}
      {pageCount > 1 ? (
        <nav aria-label="Halaman koleksi" className="collection-pagination">
          <ul>
            {page > 1 ? (
              <li>
                <Link
                  className="collection-pagination__direction"
                  href={collectionHref(basePath, query, { page: page - 1 })}
                >
                  Sebelumnya
                </Link>
              </li>
            ) : null}
            {Array.from({ length: pageCount }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <li key={pageNumber}>
                  <Link
                    aria-current={pageNumber === page ? "page" : undefined}
                    href={collectionHref(basePath, query, {
                      page: pageNumber,
                    })}
                  >
                    {pageNumber}
                  </Link>
                </li>
              );
            })}
            {page < pageCount ? (
              <li>
                <Link
                  className="collection-pagination__direction"
                  href={collectionHref(basePath, query, { page: page + 1 })}
                >
                  Berikutnya
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}

async function CollectionResultsForQuery({
  catalogPromise,
  categorySlug,
  searchParams,
}: CollectionExplorerProps) {
  const rawSearchParams = await searchParams;
  const query = parseCollectionQuery(rawSearchParams);

  return (
    <Suspense
      fallback={<CollectionEntriesSkeleton />}
      key={JSON.stringify(rawSearchParams)}
    >
      <CollectionResultsContent
        catalogPromise={catalogPromise}
        categorySlug={categorySlug}
        query={query}
      />
    </Suspense>
  );
}

export function CollectionExplorer({
  catalogPromise,
  categorySlug,
  searchParams,
}: CollectionExplorerProps) {
  return (
    <>
      <h2 className="sr-only">Filter koleksi</h2>
      <div className="collection-workspace">
        <aside className="collection-chapter-aside">
          <Suspense fallback={<ChapterRailSkeleton />}>
            <CollectionRailContent
              catalogPromise={catalogPromise}
              categorySlug={categorySlug}
            />
          </Suspense>
        </aside>
        <Suspense fallback={<CollectionDrawerSkeleton />}>
          <CollectionControlsContent
            catalogPromise={catalogPromise}
            categorySlug={categorySlug}
            searchParams={searchParams}
          />
        </Suspense>
        <Suspense fallback={<CollectionEntriesSkeleton />}>
          <CollectionResultsForQuery
            catalogPromise={catalogPromise}
            categorySlug={categorySlug}
            searchParams={searchParams}
          />
        </Suspense>
      </div>
    </>
  );
}
