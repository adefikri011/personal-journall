import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { EntryIndex } from "@/components/entry-index";
import type { JournalCategory, JournalPost } from "@/lib/data/types";

const pageSize = 6;

type JournalBrowserProps = {
  posts: JournalPost[];
  categories: JournalCategory[];
  query: string;
  category: string;
  sort: "newest" | "oldest";
  requestedPage: number;
};

function pageHref(
  page: number,
  { query, category, sort }: Pick<JournalBrowserProps, "query" | "category" | "sort">,
) {
  const search = new URLSearchParams();
  if (query) search.set("q", query);
  if (category !== "all") search.set("category", category);
  if (sort !== "newest") search.set("sort", sort);
  search.set("page", String(page));
  return `/journal?${search.toString()}`;
}

export function JournalBrowser({
  posts,
  categories,
  query,
  category,
  sort,
  requestedPage,
}: JournalBrowserProps) {
  const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
  const results = posts
    .filter((post) => {
      const matchesCategory =
        category === "all" || post.categorySlug === category;
      const searchableText = [post.title, post.excerpt, ...post.tags]
        .join(" ")
        .toLocaleLowerCase("id-ID");

      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    })
    .sort((first, second) => {
      const difference = first.publishedAt.localeCompare(second.publishedAt);
      return sort === "newest" ? -difference : difference;
    });

  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), pageCount);
  const visiblePosts = results.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <form
        action="/journal"
        aria-label="Filter tulisan"
        className="journal-filters"
        method="get"
      >
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
          <div>
            <label
              className="mb-2 block text-small font-semibold text-ink"
              htmlFor="journal-search"
            >
              Cari tulisan
            </label>
            <input
              className="min-h-11 w-full border-b border-line bg-transparent px-1 text-ui text-ink placeholder:text-ink-tertiary focus-visible:border-pine"
              defaultValue={query}
              id="journal-search"
              name="q"
              placeholder="Judul, ringkasan, atau tag"
              type="search"
            />
          </div>
          <div>
            <label
              className="mb-2 block text-small font-semibold text-ink"
              htmlFor="journal-sort"
            >
              Urutkan
            </label>
            <select
              className="min-h-11 w-full border-b border-line bg-transparent px-1 text-ui text-ink"
              defaultValue={sort}
              id="journal-sort"
              name="sort"
            >
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="journal-mobile-category">
            <label
              className="mb-2 block text-small font-semibold text-ink"
              htmlFor="journal-category"
            >
              Bab
            </label>
            <select
              className="min-h-11 w-full border-b border-line bg-transparent px-1 text-ui text-ink"
              defaultValue={category}
              id="journal-category"
              name="category"
            >
              <option value="all">Semua bab</option>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <input name="page" type="hidden" value="1" />
          <button className="action-text" type="submit">
            Terapkan filter
          </button>
        </div>
      </form>

      <nav aria-label="Filter bab" className="journal-category-tabs">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <Link
              aria-current={category === "all" ? "page" : undefined}
              className="journal-category-tabs__link"
              href={pageHref(1, { query, category: "all", sort })}
            >
              Semua
            </Link>
          </li>
          {categories.map((item) => (
            <li key={item.slug}>
              <Link
                aria-current={category === item.slug ? "page" : undefined}
                className="journal-category-tabs__link"
                href={pageHref(1, { query, category: item.slug, sort })}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div
        aria-live="polite"
        className="my-5 flex flex-wrap items-baseline justify-between gap-2"
      >
        <p className="numeric text-small text-ink-secondary">
          {results.length} tulisan
        </p>
        {query || category !== "all" || sort !== "newest" ? (
          <Link
            className="text-small text-ink underline underline-offset-4"
            href="/journal"
          >
            Bersihkan filter
          </Link>
        ) : null}
      </div>

      {visiblePosts.length > 0 ? (
        <EntryIndex entries={visiblePosts} showChapter showExcerpt />
      ) : (
        <EmptyState
          description="Coba kata kunci lain atau hapus filter untuk melihat semua tulisan."
          href="/journal"
          linkLabel="Bersihkan filter"
          title="Belum ada tulisan yang cocok."
        />
      )}

      {pageCount > 1 ? (
        <nav
          aria-label="Halaman daftar tulisan"
          className="mt-8 border-t border-line pt-4"
        >
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {page > 1 ? (
              <li>
                <Link
                  className="inline-flex min-h-11 items-center text-ui underline underline-offset-4"
                  href={pageHref(page - 1, { query, category, sort })}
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
                    aria-current={page === pageNumber ? "page" : undefined}
                    className="inline-flex min-h-11 min-w-8 items-center justify-center text-ui text-ink underline-offset-4 hover:underline"
                    href={pageHref(pageNumber, { query, category, sort })}
                  >
                    {pageNumber}
                  </Link>
                </li>
              );
            })}
            {page < pageCount ? (
              <li>
                <Link
                  className="inline-flex min-h-11 items-center text-ui underline underline-offset-4"
                  href={pageHref(page + 1, { query, category, sort })}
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
