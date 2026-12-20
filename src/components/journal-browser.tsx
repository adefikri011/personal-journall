"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { FeaturedPostCard, PostCard } from "@/components/content-cards";
import type { JournalCategory, JournalPost } from "@/lib/data/types";

const pageSize = 6;

export function JournalBrowser({
  posts,
  categories,
}: {
  posts: JournalPost[];
  categories: JournalCategory[];
}) {
  const searchId = useId();
  const sortId = useId();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
    const results = posts.filter((post) => {
      const matchesCategory =
        categoryFilter === "all" || post.categorySlug === categoryFilter;
      const searchableText = [
        post.title,
        post.excerpt,
        ...post.tags,
      ]
        .join(" ")
        .toLocaleLowerCase("id-ID");

      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });

    return results.sort((a, b) => {
      const difference = a.publishedAt.localeCompare(b.publishedAt);
      return sortOrder === "newest" ? -difference : difference;
    });
  }, [categoryFilter, posts, query, sortOrder]);

  const featuredPost =
    query.trim() === "" && categoryFilter === "all"
      ? filteredPosts.find((post) => post.featured)
      : undefined;
  const listPosts = featuredPost
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts;
  const pageCount = Math.max(1, Math.ceil(listPosts.length / pageSize));
  const visiblePosts = listPosts.slice((page - 1) * pageSize, page * pageSize);

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function updateCategory(value: string) {
    setCategoryFilter(value);
    setPage(1);
  }

  function updateSort(value: "newest" | "oldest") {
    setSortOrder(value);
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    setCategoryFilter("all");
    setSortOrder("newest");
    setPage(1);
  }

  return (
    <div>
      <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
          <div>
            <label
              className="mb-2 block text-ui font-semibold text-ink"
              htmlFor={searchId}
            >
              Cari tulisan
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-secondary"
              />
              <input
                className="min-h-11 w-full rounded-md border border-line bg-canvas pl-10 pr-10 text-ui text-ink placeholder:text-ink-secondary focus-visible:outline-offset-2"
                id={searchId}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Cari judul, ringkasan, atau tag"
                type="search"
                value={query}
              />
              {query ? (
                <button
                  aria-label="Hapus pencarian"
                  className="absolute right-1 top-1 inline-flex size-9 items-center justify-center rounded-md text-ink-secondary hover:bg-surface-muted"
                  onClick={() => updateQuery("")}
                  type="button"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              ) : null}
            </div>
          </div>
          <div>
            <label
              className="mb-2 block text-ui font-semibold text-ink"
              htmlFor={sortId}
            >
              Urutkan
            </label>
            <select
              className="min-h-11 w-full rounded-md border border-line bg-canvas px-3 text-ui text-ink focus-visible:outline-offset-2"
              id={sortId}
              onChange={(event) =>
                updateSort(
                  event.target.value === "oldest" ? "oldest" : "newest",
                )
              }
              value={sortOrder}
            >
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
            </select>
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className="mb-2 text-ui font-semibold text-ink">
            Pilih kategori
          </legend>
          <div className="flex flex-wrap gap-2">
            <button
              aria-pressed={categoryFilter === "all"}
              className={`min-h-10 rounded-md border px-3 text-small font-medium transition-colors ${
                categoryFilter === "all"
                  ? "border-brand-accent bg-brand-accent text-ink"
                  : "border-line bg-surface text-ink-secondary hover:border-ink-tertiary"
              }`}
              onClick={() => updateCategory("all")}
              type="button"
            >
              Semua
            </button>
            {categories.map((category) => (
              <button
                aria-pressed={categoryFilter === category.slug}
                className={`min-h-10 rounded-md border px-3 text-small font-medium transition-colors ${
                  categoryFilter === category.slug
                    ? "border-brand-accent bg-brand-accent text-ink"
                    : "border-line bg-surface text-ink-secondary hover:border-ink-tertiary"
                }`}
                key={category.slug}
                onClick={() => updateCategory(category.slug)}
                type="button"
              >
                {category.name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div
        aria-live="polite"
        className="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3"
      >
        <p className="font-mono text-small text-ink-secondary">
          {filteredPosts.length} tulisan ditemukan
        </p>
        {query || categoryFilter !== "all" || sortOrder !== "newest" ? (
          <button
            className="inline-flex min-h-10 items-center gap-2 text-small font-semibold text-ink underline underline-offset-4"
            onClick={clearFilters}
            type="button"
          >
            Bersihkan filter
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : null}
      </div>

      {featuredPost ? (
        <section aria-label="Tulisan pilihan" className="mt-5">
          <FeaturedPostCard post={featuredPost} />
        </section>
      ) : null}

      {visiblePosts.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState
            description="Coba kata kunci lain atau hapus filter untuk melihat semua tulisan."
            icon="folder"
            title="Belum ada tulisan yang cocok."
          />
        </div>
      )}

      {listPosts.length > pageSize ? (
        <nav
          aria-label="Navigasi halaman tulisan"
          className="mt-8 flex items-center justify-between border-t border-line pt-5"
        >
          <button
            className="min-h-11 rounded-md border border-line px-4 text-ui font-medium text-ink disabled:cursor-not-allowed disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            type="button"
          >
            Sebelumnya
          </button>
          <p className="font-mono text-small text-ink-secondary">
            Halaman {page} dari {pageCount}
          </p>
          <button
            className="min-h-11 rounded-md border border-line px-4 text-ui font-medium text-ink disabled:cursor-not-allowed disabled:opacity-50"
            disabled={page === pageCount}
            onClick={() =>
              setPage((current) => Math.min(pageCount, current + 1))
            }
            type="button"
          >
            Berikutnya
          </button>
        </nav>
      ) : null}
    </div>
  );
}
