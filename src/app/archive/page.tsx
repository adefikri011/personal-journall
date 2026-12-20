import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import { EntryIndex } from "@/components/entry-index";
import { PageIntro } from "@/components/page-intro";
import { Window } from "@/components/desk/window";
import {
  ArchiveRowSkeleton,
  LoadingRegion,
  Skeleton,
} from "@/components/skeletons";
import { getPosts } from "@/lib/data/queries";
import type { JournalPost } from "@/lib/data/types";
import { formatMonthYear, getUtcMonth, getUtcYear } from "@/lib/formatters";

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
    .sort(([first], [second]) => second - first)
    .map(([year, months]) => ({
      year,
      months: [...months.entries()]
        .sort(([first], [second]) => second - first)
        .map(([month, monthPosts]) => ({
          month,
          posts: monthPosts.sort((first, second) =>
            second.publishedAt.localeCompare(first.publishedAt),
          ),
        })),
    }));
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
    <Window
    className="archive-tree-window"
    headingLevel={2}
    title="arsip /"
    >
    <>
      <nav aria-label="Pilih tahun arsip" className="mb-8 border-b border-line pb-4">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {groups.map(({ year }) => (
            <li key={year}>
              <Link
                className="inline-flex min-h-11 items-center text-ui text-ink-secondary underline underline-offset-4 hover:text-ink"
                href={`#archive-${year}`}
              >
                {year}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        {groups.map(({ year, months }) => (
          <section
            aria-labelledby={`archive-${year}`}
            className="archive-year"
            key={year}
          >
            <h3 className="archive-year__number numeric" id={`archive-${year}`}>
              {year}
            </h3>
            <div>
              <p className="mb-5 text-small text-ink-secondary">
                {months.reduce((total, item) => total + item.posts.length, 0)}{" "}
                tulisan
              </p>
              <div>
                {months.map(({ month, posts: monthPosts }) => {
                  const monthId = `archive-${year}-${String(month + 1).padStart(2, "0")}`;
                  const monthDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
                  return (
                    <section
                      aria-labelledby={`${monthId}-title`}
                      className="mb-8"
                      id={monthId}
                      key={month}
                    >
                      <h4
                        className="mb-2 font-editorial text-h4 font-medium text-ink"
                        id={`${monthId}-title`}
                      >
                        {formatMonthYear(monthDate)}
                      </h4>
                      <EntryIndex entries={monthPosts} showChapter />
                    </section>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>
      </>
    </Window>
  );
}

function ArchiveContentSkeleton() {
  return (
    <LoadingRegion>
      <div className="mb-8 flex gap-6 border-b border-line pb-4">
        <Skeleton className="h-10 w-12" />
        <Skeleton className="h-10 w-12" />
      </div>
      <div className="border-t border-line">
        {[0, 1].map((year) => (
          <div
            className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-6"
            key={year}
          >
            <Skeleton className="h-9 w-14" />
            <div>
              <Skeleton className="mb-5 h-3 w-24" />
              <Skeleton className="mb-3 h-5 w-32" />
              <ArchiveRowSkeleton />
              <ArchiveRowSkeleton />
            </div>
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}

export default function ArchivePage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <div>
        <PageIntro
          description="Telusuri tulisan berdasarkan tahun dan bulan. Setiap entri memiliki tautan permanen."
          eyebrow="Kronologi"
          title="Arsip dari waktu ke waktu."
        />
      </div>
      <Suspense fallback={<ArchiveContentSkeleton />}>
        <ArchiveContent />
      </Suspense>
    </main>
  );
}
