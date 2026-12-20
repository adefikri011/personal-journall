import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryFolderCard } from "@/components/content-cards";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import {
  CategoryGridSkeleton,
  LoadingRegion,
} from "@/components/skeletons";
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
        description="Folder kategori akan muncul setelah ditambahkan."
        href="/journal"
        linkLabel="Jelajahi jurnal"
        title="Belum ada kategori."
        icon="folder"
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <CategoryFolderCard
          category={category}
          count={
            posts.filter((post) => post.categorySlug === category.slug).length
          }
          key={category.slug}
        />
      ))}
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Setiap folder memberi konteks pada tulisan tanpa membuat arsip terasa rumit."
        eyebrow="Indeks topik"
        path={String.raw`C:\Journal\Categories`}
        title="Enam ruang untuk menemukan tulisan."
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
