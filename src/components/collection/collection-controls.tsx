import Link from "next/link";
import type { CSSProperties } from "react";
import { getCategoryTint } from "@/components/desk/category-tints";
import { collectionHref } from "@/lib/collection-links";
import type { EntryKind } from "@/lib/data/entry-kind";
import type { CollectionFacets } from "@/lib/data/queries";
import type { CollectionQuery } from "@/lib/collection-params";

type CollectionControlsProps = {
  pathname: string;
  categorySlug: string;
  categoryName: string;
  facets: CollectionFacets;
  query: CollectionQuery;
};

const kindOptions: {
  kind: EntryKind | null;
  extension: string;
  label: string;
}[] = [
  { kind: null, extension: "*", label: "Semua" },
  { kind: "artikel", extension: ".md", label: "Artikel" },
  { kind: "foto", extension: ".jpg", label: "Foto" },
  { kind: "video", extension: ".mp4", label: "Video" },
];

function countForKind(
  kind: EntryKind | null,
  categorySlug: string,
  facets: CollectionFacets,
) {
  if (kind) return facets.kindCounts[kind];
  return categorySlug === "all"
    ? facets.totalEntries
    : (facets.categoryCounts[categorySlug] ?? 0);
}

function getKindLabel(kind: EntryKind) {
  return kindOptions.find((option) => option.kind === kind)?.label ?? kind;
}

function FilterChips({
  pathname,
  categorySlug,
  categoryName,
  query,
}: CollectionControlsProps) {
  const hasActiveFilter =
    categorySlug !== "all" || query.kind !== null || query.query !== "";

  if (!hasActiveFilter) return null;

  return (
    <div
      aria-label="Filter aktif"
      className="collection-filter-chips"
      role="group"
    >
      {categorySlug !== "all" ? (
        <span className="collection-filter-chip">
          <span
            aria-hidden="true"
            className="collection-filter-chip__dot"
            style={
              { "--filter-tint": getCategoryTint(categorySlug) } as CSSProperties
            }
          />
          <span>Bab: {categoryName}</span>
          <Link
            aria-label={`Hapus filter bab ${categoryName}`}
            href={collectionHref("/journal", query, { page: 1 })}
          >
            <span aria-hidden="true">×</span>
          </Link>
        </span>
      ) : null}
      {query.kind ? (
        <span className="collection-filter-chip">
          <span>Format: {getKindLabel(query.kind)}</span>
          <Link
            aria-label={`Hapus filter format ${getKindLabel(query.kind)}`}
            href={collectionHref(pathname, query, { kind: null, page: 1 })}
          >
            <span aria-hidden="true">×</span>
          </Link>
        </span>
      ) : null}
      {query.query ? (
        <span className="collection-filter-chip">
          <span>Pencarian: {query.query}</span>
          <Link
            aria-label="Hapus filter pencarian"
            href={collectionHref(pathname, query, { query: "", page: 1 })}
          >
            <span aria-hidden="true">×</span>
          </Link>
        </span>
      ) : null}
      <Link
        className="collection-filter-chips__clear"
        href={collectionHref("/journal", query, {
          kind: null,
          query: "",
          page: 1,
        })}
      >
        Hapus semua filter
      </Link>
    </div>
  );
}

function ControlsContents({
  pathname,
  categorySlug,
  categoryName,
  facets,
  query,
  idSuffix,
}: CollectionControlsProps & { idSuffix: string }) {
  const sort = query.sort === "terbaru" ? "terbaru" : "terlama";
  const nextSort = sort === "terbaru" ? "terlama" : "terbaru";
  const searchId = `collection-search-${idSuffix}`;

  return (
    <>
      <nav aria-label="Format entri" className="collection-format-tabs">
        {kindOptions.map(({ kind, extension, label }) => {
          const count = countForKind(kind, categorySlug, facets);
          const active = query.kind === kind;
          const href = collectionHref(pathname, query, { kind, page: 1 });
          const tab = (
            <>
              <span className="collection-format-tab__extension">
                {extension}
              </span>
              <span className="collection-format-tab__label">{label}</span>
              <span className="collection-format-tab__count">{count}</span>
            </>
          );

          return (
            <div className="collection-format-tabs__item" key={label}>
              {count === 0 ? (
                <span
                  aria-disabled="true"
                  className={`collection-format-tab${active ? " is-active" : ""} is-disabled`}
                >
                  {tab}
                  <span className="sr-only">belum ada entri</span>
                </span>
              ) : (
                <Link
                  aria-current={active ? "true" : undefined}
                  className={`collection-format-tab${active ? " is-active" : ""}`}
                  href={href}
                >
                  {tab}
                </Link>
              )}
            </div>
          );
        })}
      </nav>

      <div className="collection-tools-row">
        <form action={pathname} className="collection-search-form" method="get">
          {query.kind ? (
            <input name="jenis" type="hidden" value={query.kind} />
          ) : null}
          {query.sort !== "terbaru" ? (
            <input name="urut" type="hidden" value={query.sort} />
          ) : null}
          {query.view !== "daftar" ? (
            <input name="tampilan" type="hidden" value={query.view} />
          ) : null}
          <label htmlFor={searchId}>cari /</label>
          <input
            defaultValue={query.query}
            id={searchId}
            maxLength={120}
            name="q"
            placeholder="judul, ringkasan, tag"
            type="text"
          />
          {query.query ? (
            <Link
              aria-label="Hapus pencarian"
              className="collection-search-form__clear"
              href={collectionHref(pathname, query, { query: "", page: 1 })}
            >
              ×
            </Link>
          ) : null}
          <button type="submit">Cari</button>
        </form>

        <Link
          aria-label={`Urutan ${sort}. Ganti ke ${nextSort}.`}
          className="collection-sort-toggle"
          href={collectionHref(pathname, query, {
            sort: nextSort,
            page: 1,
          })}
        >
          <span>{sort === "terbaru" ? "Terbaru" : "Terlama"}</span>
          <svg
            aria-hidden="true"
            className={sort === "terbaru" ? "is-descending" : "is-ascending"}
            fill="none"
            focusable="false"
            viewBox="0 0 16 16"
          >
            <path
              d="m3.5 6 4.5 4 4.5-4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </Link>

        <nav aria-label="Tampilan entri" className="collection-view-toggle">
          <Link
            aria-current={query.view === "daftar" ? "true" : undefined}
            aria-label="Daftar"
            className="collection-view-toggle__button"
            href={collectionHref(pathname, query, {
              view: "daftar",
              page: 1,
            })}
          >
            <svg
              aria-hidden="true"
              fill="none"
              focusable="false"
              viewBox="0 0 16 16"
            >
              <path
                d="M6 3.5h7M6 8h7m-7 4.5h7M2.5 3.5h.01M2.5 8h.01m-.01 4.5h.01"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
            <span className="collection-view-toggle__label">Daftar</span>
          </Link>
          <Link
            aria-current={query.view === "galeri" ? "true" : undefined}
            aria-label="Galeri"
            className="collection-view-toggle__button"
            href={collectionHref(pathname, query, {
              view: "galeri",
              page: 1,
            })}
          >
            <svg
              aria-hidden="true"
              fill="none"
              focusable="false"
              viewBox="0 0 16 16"
            >
              <path
                d="M2.5 2.5h4v4h-4zm7 0h4v4h-4zm-7 7h4v4h-4zm7 0h4v4h-4z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span className="collection-view-toggle__label">Galeri</span>
          </Link>
        </nav>
      </div>

      <FilterChips
        categoryName={categoryName}
        categorySlug={categorySlug}
        facets={facets}
        pathname={pathname}
        query={query}
      />
    </>
  );
}

function currentControlSummary(query: CollectionQuery) {
  const format = query.kind ? getKindLabel(query.kind) : "Semua format";
  const sort = query.sort === "terbaru" ? "Terbaru" : "Terlama";
  const view = query.view === "daftar" ? "Daftar" : "Galeri";

  return `${format} - ${sort} - ${view}`;
}

export function CollectionControls({
  pathname,
  categorySlug,
  categoryName,
  facets,
  query,
}: CollectionControlsProps) {
  const props = { pathname, categorySlug, categoryName, facets, query };

  return (
    <>
      <section aria-label="Laci format" className="collection-format-drawer">
        <ControlsContents {...props} idSuffix="desktop" />
      </section>
      <details className="collection-mobile-tools">
        <summary>
          <span>{currentControlSummary(query)}</span>
          <svg
            aria-hidden="true"
            className="collection-mobile-tools__chevron"
            fill="none"
            focusable="false"
            viewBox="0 0 16 16"
          >
            <path
              d="m3.5 6 4.5 4 4.5-4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </summary>
        <div className="collection-mobile-tools__content">
          <ControlsContents {...props} idSuffix="mobile" />
        </div>
      </details>
    </>
  );
}
