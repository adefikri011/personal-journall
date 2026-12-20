import type { Metadata } from "next";
import { Suspense } from "react";
import { JournalBrowser } from "@/components/journal-browser";
import { PageIntro } from "@/components/page-intro";
import {
  FeaturedPostSkeleton,
  LoadingRegion,
  PostGridSkeleton,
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

async function JournalData() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  return <JournalBrowser categories={categories} posts={posts} />;
}

function JournalDataSkeleton() {
  return (
    <LoadingRegion>
      <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-11 w-full rounded-md" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-11 w-full rounded-md" />
          </div>
        </div>
        <Skeleton className="mt-5 h-4 w-32" />
        <div className="mt-3 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <Skeleton className="h-10 w-32 rounded-md" key={item} />
          ))}
        </div>
      </div>
      <div className="mt-8">
        <FeaturedPostSkeleton />
        <Skeleton className="mb-4 h-3 w-36" />
        <PostGridSkeleton count={6} />
      </div>
    </LoadingRegion>
  );
}

export default function JournalPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Catatan yang disusun dari proses belajar, pengalaman, dan hal-hal yang ingin dipahami lagi."
        eyebrow="Jurnal"
        path={String.raw`C:\Journal\Entries`}
        title="Tulisan yang ingin dibaca kembali."
      />
      <Suspense fallback={<JournalDataSkeleton />}>
        <JournalData />
      </Suspense>
    </main>
  );
}
