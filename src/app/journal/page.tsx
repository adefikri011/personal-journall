import type { Metadata } from "next";
import { Suspense } from "react";
import { JournalBrowser } from "@/components/journal-browser";
import { PageIntro } from "@/components/page-intro";
import {
  ArchiveRowSkeleton,
  LoadingRegion,
  Skeleton,
} from "@/components/skeletons";
import { getCategories, getPosts } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Jurnal",
  description:
    "Jelajahi catatan belajar, dokumentasi, dan tulisan personal dalam arsip Journal.",
  alternates: { canonical: "/journal" },
  openGraph: {
    title: "Jurnal — Journal",
    description:
      "Jelajahi catatan belajar, dokumentasi, dan tulisan personal dalam arsip Journal.",
    url: "/journal",
  },
};

type JournalSearchParams = Promise<{
  q?: string | string[];
  category?: string | string[];
  sort?: string | string[];
  page?: string | string[];
}>;

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

async function JournalData({
  searchParams,
}: {
  searchParams: JournalSearchParams;
}) {
  const params = await searchParams;
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const rawCategory = firstValue(params.category);
  const category = categories.some((item) => item.slug === rawCategory)
    ? rawCategory
    : "all";
  const rawSort = firstValue(params.sort);
  const sort = rawSort === "oldest" ? "oldest" : "newest";
  const requestedPage = Number.parseInt(firstValue(params.page), 10);
  const query = firstValue(params.q).slice(0, 120);

  return (
    <JournalBrowser
      categories={categories}
      category={category}
      posts={posts}
      query={query}
      requestedPage={Number.isFinite(requestedPage) ? requestedPage : 1}
      sort={sort}
    />
  );
}

function JournalDataSkeleton() {
  return (
    <LoadingRegion>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-full" />
      </div>
      <div className="my-4 flex flex-wrap gap-6 border-b border-line pb-3">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton className="h-8 w-20" key={item} />
        ))}
      </div>
      <Skeleton className="my-5 h-3 w-36" />
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <ArchiveRowSkeleton key={item} />
      ))}
    </LoadingRegion>
  );
}

export default function JournalPage({
  searchParams,
}: PageProps<"/journal">) {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12" id="main">
      <PageIntro
        description="Catatan yang disusun dari proses belajar, pengalaman, dan hal-hal yang ingin dipahami lagi."
        eyebrow="Jurnal"
        title="Daftar isi."
      />
      <Suspense fallback={<JournalDataSkeleton />}>
        <JournalData searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
