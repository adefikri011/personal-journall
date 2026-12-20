import type { CSSProperties } from "react";
import { Window } from "@/components/desk/window";
import { getCategoryTint } from "@/components/desk/category-tints";
import { ChapterLinks } from "./chapter-links";
import { ChapterRailToggle } from "./chapter-rail-state";
import type { CollectionFacets } from "@/lib/data/queries";
import type { JournalCategory } from "@/lib/data/types";

const chapterListId = "collection-chapter-links";

type ChapterRailProps = {
  categories: JournalCategory[];
  facets: CollectionFacets;
  activeSlug: string;
};

function ChapterPreview({
  count,
  label,
  tint,
}: {
  count: number;
  label: string;
  tint: string;
}) {
  return (
    <span
      className="collection-chapter-preview"
      style={{ "--chapter-preview-tint": tint } as CSSProperties}
    >
      <span aria-hidden="true" className="collection-chapter-preview__dot" />
      <span className="collection-chapter-preview__name">{label}</span>
      <span className="collection-chapter-preview__count">{count}</span>
      <svg
        aria-hidden="true"
        className="collection-chapter-preview__check"
        fill="none"
        focusable="false"
        viewBox="0 0 16 16"
      >
        <path
          d="m3.25 8.25 3 3 6.5-6.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}

export function ChapterRail({
  categories,
  facets,
  activeSlug,
}: ChapterRailProps) {
  const activeCategory = categories.find(
    (category) => category.slug === activeSlug,
  );
  const previewLabel = activeCategory?.name ?? "Semua";
  const previewCount = activeCategory
    ? (facets.categoryCounts[activeCategory.slug] ?? 0)
    : facets.totalEntries;
  const previewTint = activeCategory
    ? getCategoryTint(activeCategory.slug)
    : "var(--color-pine)";

  return (
    <Window
      action={
        <div className="collection-chapter-window__action">
          <span className="collection-chapter-mobile-label">bab</span>
          <ChapterPreview
            count={previewCount}
            label={previewLabel}
            tint={previewTint}
          />
          <ChapterRailToggle activeSlug={activeSlug} listId={chapterListId} />
        </div>
      }
      className="collection-chapter-window"
      headingLevel={null}
      title="koleksi / bab"
    >
      <noscript>
        <style>
          {`.collection-chapter-window .collection-chapter-pocket__grid{grid-template-rows:1fr!important;transition:none!important}.collection-chapter-window .collection-chapter-nav{visibility:visible!important}.collection-chapter-window .collection-chapter-pocket__preview,.collection-chapter-window__action .collection-chapter-preview{display:none!important}`}
        </style>
      </noscript>
      <div className="collection-chapter-pocket">
        <div className="collection-chapter-pocket__preview">
          <ChapterPreview
            count={previewCount}
            label={previewLabel}
            tint={previewTint}
          />
        </div>
        <div className="collection-chapter-pocket__grid">
          <div className="collection-chapter-pocket__clip">
            <ChapterLinks
              activeSlug={activeSlug}
              categories={categories}
              facets={facets}
              listId={chapterListId}
            />
          </div>
        </div>
      </div>
    </Window>
  );
}
