import Link from "next/link";
import type { CSSProperties } from "react";
import { getCategoryTint } from "@/components/desk/category-tints";
import type { CollectionFacets } from "@/lib/data/queries";
import type { JournalCategory } from "@/lib/data/types";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

type ChapterLinksProps = {
  categories: JournalCategory[];
  facets: CollectionFacets;
  activeSlug: string;
  listId: string;
};

export function ChapterLinks({
  categories,
  facets,
  activeSlug,
  listId,
}: ChapterLinksProps) {
  const activeCategoryIndex = categories.findIndex(
    (category) => category.slug === activeSlug,
  );
  const activeIndex = activeCategoryIndex < 0 ? 0 : activeCategoryIndex + 1;
  const latestDate = Object.values(facets.latestDateByCategory)
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1);
  const delayStyle = (itemIndex: number) =>
    ({
      "--chapter-open-delay": `${itemIndex * 20}ms`,
      "--chapter-close-delay": `${(categories.length - itemIndex) * 12}ms`,
    }) as CSSProperties;

  return (
    <nav
      aria-label="Jalur bab koleksi"
      className="collection-chapter-nav"
      id={listId}
    >
      <ol className="collection-chapter-list">
        <li
          className={`collection-chapter-item${activeIndex === 0 ? " is-active" : ""}`}
          data-chapter-index="0"
          style={delayStyle(0)}
        >
          <span aria-hidden="true" className="collection-chapter-node">
            0
          </span>
          <Link
            aria-current={activeIndex === 0 ? "page" : undefined}
            className="collection-chapter-sticker collection-chapter-sticker--all"
            href="/journal"
          >
            <span className="collection-chapter-sticker__name">
              {activeIndex === 0 ? (
                <svg
                  aria-hidden="true"
                  className="collection-chapter-sticker__check"
                  focusable="false"
                  fill="none"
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
              ) : null}
              <span>Semua</span>
            </span>
            <span className="collection-chapter-sticker__count">
              {facets.totalEntries}
            </span>
            {activeIndex === 0 ? (
              <span className="sr-only">dipilih</span>
            ) : null}
          </Link>
        </li>
        {categories.map((category, index) => {
          const itemIndex = index + 1;
          const count = facets.categoryCounts[category.slug] ?? 0;
          const active = activeIndex === itemIndex;
          const empty = count === 0;
          const isLatest =
            latestDate !== undefined &&
            facets.latestDateByCategory[category.slug] === latestDate;
          const style = {
            ...delayStyle(itemIndex),
            "--chapter-tint": getCategoryTint(category.slug),
          } as CSSProperties;
          const label = (
            <>
              <span className="collection-chapter-sticker__name">
                {active ? (
                  <svg
                    aria-hidden="true"
                    className="collection-chapter-sticker__check"
                    focusable="false"
                    fill="none"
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
                ) : null}
                {isLatest ? (
                  <span
                    aria-label="Berisi entri terbaru"
                    className="collection-chapter-sticker__latest"
                    role="img"
                  >
                    <span aria-hidden="true" />
                    <span className="sr-only">baru</span>
                  </span>
                ) : null}
                <span>{category.name}</span>
              </span>
              <span className="collection-chapter-sticker__count">{count}</span>
              {empty ? (
                <span className="sr-only">Belum ada entri</span>
              ) : null}
              {active ? <span className="sr-only">dipilih</span> : null}
            </>
          );

          return (
            <li
              className={`collection-chapter-item${active ? " is-active" : ""}${empty ? " is-empty" : ""}${itemIndex < activeIndex ? " has-active-segment" : ""}`}
              data-chapter-index={itemIndex}
              key={category.slug}
              style={style}
            >
              <span
                aria-hidden="true"
                className="collection-chapter-node"
              >
                {romanNumerals[index]}
              </span>
              {empty ? (
                <span
                  aria-current={active ? "page" : undefined}
                  aria-disabled="true"
                  className="collection-chapter-sticker"
                  style={style}
                >
                  {label}
                </span>
              ) : (
                <Link
                  aria-current={active ? "page" : undefined}
                  className="collection-chapter-sticker"
                  href={`/categories/${category.slug}`}
                  style={style}
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
