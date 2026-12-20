import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { ArchiveRowSkeleton, LoadingRegion } from "@/components/skeletons";
import { categories } from "@/lib/data/mock-data";
import { getPosts } from "@/lib/data/queries";
import type { JournalPost } from "@/lib/data/types";
import { formatDate, getUtcMonth, getUtcYear } from "@/lib/formatters";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Arsip",
  description:
    "Telusuri tulisan Journal secara kronologis, dikelompokkan berdasarkan tahun dan bulan.",
  alternates: { canonical: "/archive" },
  openGraph: {
    title: "Arsip — Journal",
    description:
      "Telusuri tulisan Journal secara kronologis, dikelompokkan berdasarkan tahun dan bulan.",
    url: "/archive",
  },
};

type MonthGroup = {
  month: number;
  posts: JournalPost[];
};

type YearGroup = {
  year: number;
  months: MonthGroup[];
};

function groupByYearAndMonth(posts: JournalPost[]): YearGroup[] {
  const years = new Map<number, Map<number, JournalPost[]>>();

  for (const post of posts) {
    const year = getUtcYear(post.publishedAt);
    const month = getUtcMonth(post.publishedAt);
    const months = years.get(year) ?? new Map<number, JournalPost[]>();
    const monthPosts = months.get(month) ?? [];
    monthPosts.push(post);
    months.set(month, monthPosts);
    years.set(year, months);
  }

  return [...years.entries()]
    .sort(([yearA], [yearB]) => yearB - yearA)
    .map(([year, months]) => ({
      year,
      months: [...months.entries()]
        .sort(([monthA], [monthB]) => monthB - monthA)
        .map(([month, monthPosts]) => ({
          month,
          posts: monthPosts.sort((a, b) =>
            b.publishedAt.localeCompare(a.publishedAt),
          ),
        })),
    }));
}

function monthLabel(month: number, year: number) {
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month, 1)));
}

async function ArchiveContent() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return (
      <EmptyState
        description="Arsip akan tersusun setelah tulisan pertama diterbitkan."
        href="/journal"
        linkLabel="Jelajahi jurnal"
        title="Belum ada tulisan di arsip."
      />
    );
  }

  const groups = groupByYearAndMonth(posts);

  return (
    <>
      <nav
        aria-label="Pilih tahun arsip"
        className="mb-10 flex flex-wrap gap-2 border-b border-line pb-6"
      >
        {groups.map(({ year }) => (
          <Link
            className="inline-flex min-h-10 items-center rounded-md border border-line bg-surface px-3 font-mono text-small font-semibold text-ink no-underline hover:border-brand-accent-hover"
            href={`#archive-${year}`}
            key={year}
          >
            {year}
          </Link>
        ))}
      </nav>

      <div className="space-y-14">
        {groups.map(({ year, months }) => (
          <section aria-labelledby={`archive-${year}`} key={year}>
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-3">
              <h2
                className="font-editorial text-h2 font-bold tracking-tight text-ink"
                id={`archive-${year}`}
              >
                {year}.
              </h2>
              <p className="font-mono text-small text-ink-secondary">
                {months.reduce((total, item) => total + item.posts.length, 0)}{" "}
                tulisan
              </p>
            </div>
            <div className="mt-7 space-y-8">
              {months.map(({ month, posts: monthPosts }) => (
                <section
                  aria-labelledby={`month-${year}-${month}`}
                  className="grid gap-3 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8"
                  key={month}
                >
                  <h3
                    className="font-mono text-ui font-semibold text-ink"
                    id={`month-${year}-${month}`}
                  >
                    {monthLabel(month, year)}
                  </h3>
                  <ul className="divide-y divide-line border-t border-line">
                    {monthPosts.map((post) => {
                      const category = categories.find(
                        (item) => item.slug === post.categorySlug,
                      );
                      return (
                        <li key={post.id}>
                          <Link
                            className="grid gap-2 py-4 text-ink no-underline transition-colors hover:bg-surface/70 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-5"
                            href={`/journal/${post.slug}`}
                          >
                            <span className="font-editorial text-h3 font-semibold leading-tight hover:underline hover:decoration-brand-accent hover:decoration-2 hover:underline-offset-4">
                              {post.title}.
                            </span>
                            <span className="font-mono text-small text-ink-secondary sm:text-right">
                              {formatDate(post.publishedAt)} ·{" "}
                              {category?.name ?? "Jurnal"}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

function ArchiveDataSkeleton() {
  return (
    <LoadingRegion>
      <div className="mb-10 flex gap-2 border-b border-line pb-6">
        {[0, 1, 2].map((item) => (
          <ArchiveRowSkeleton key={item} />
        ))}
      </div>
      <div className="max-w-3xl space-y-8">
        <ArchiveRowSkeleton />
        <ArchiveRowSkeleton />
        <ArchiveRowSkeleton />
      </div>
    </LoadingRegion>
  );
}

export default function ArchivePage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Telusuri tulisan berdasarkan tahun dan bulan. Setiap entri tetap punya tautan permanen."
        eyebrow="Kronologi"
        path={String.raw`C:\Journal\Archive`}
        title="Arsip dari waktu ke waktu."
      />
      <Suspense fallback={<ArchiveDataSkeleton />}>
        <ArchiveContent />
      </Suspense>
    </main>
  );
}
