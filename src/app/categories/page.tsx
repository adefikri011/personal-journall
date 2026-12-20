import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryIndex } from "@/components/category-index";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { LoadingRegion, CategoryGridSkeleton } from "@/components/skeletons";
import { getCategories, getPosts } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Kategori",
  description:
    "Jelajahi enam folder editorial Journal untuk belajar, proyek, catatan personal, dan dokumentasi.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "Kategori — Journal",
    description:
      "Jelajahi enam folder editorial Journal untuk belajar, proyek, catatan personal, dan dokumentasi.",
    url: "/categories",
  },
};

async function CategoryDirectory() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);

  if (categories.length === 0) {
    return (
      <EmptyState
        description="Bab akan muncul setelah ditambahkan."
        href="/journal"
        linkLabel="Jelajahi jurnal"
        title="Belum ada bab."
      />
    );
  }

  return <CategoryIndex categories={categories} posts={posts} />;
}

export default function CategoriesPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Enam bab memberi konteks pada tulisan dan membantu kamu menemukan catatan yang dicari."
        eyebrow="Daftar isi"
        title="Bab-bab Journal."
      />
      <Suspense
        fallback={
          <LoadingRegion>
            <CategoryGridSkeleton />
          </LoadingRegion>
        }
      >
        <CategoryDirectory />
      </Suspense>
    </main>
  );
}
