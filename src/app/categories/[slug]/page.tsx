import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryFolderCard, PostCard } from "@/components/content-cards";
import { EmptyState } from "@/components/empty-state";
import { FileExplorerWindow } from "@/components/file-explorer-window";
import { PageIntro } from "@/components/page-intro";
import { PathLabel } from "@/components/path-label";
import {
  FileExplorerSkeleton,
  LoadingRegion,
  PostGridSkeleton,
} from "@/components/skeletons";
import {
  categories,
  posts,
} from "@/lib/data/mock-data";
import { getCategoryBySlug, getCategoryPosts } from "@/lib/data/queries";
import { IS_DEMO_MODE } from "@/lib/site-config";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return {
      title: "Folder tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const count = posts.filter((post) => post.categorySlug === slug).length;
  const description =
    category.description ??
    `Tulisan dalam kategori ${category.name} di Journal.`;

  return {
    title: category.name,
    description,
    alternates: { canonical: `/categories/${category.slug}` },
    robots:
      IS_DEMO_MODE || count === 0
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      title: `${category.name} — Journal`,
      description,
      url: `/categories/${category.slug}`,
    },
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, categoryPosts] = await Promise.all([
    getCategoryBySlug(slug),
    getCategoryPosts(slug),
  ]);
  if (!category) {
    notFound();
  }

  return (
    <>
      <PageIntro
        description={category.description}
        eyebrow={`${categoryPosts.length} tulisan`}
        path={category.path}
        title={`${category.name}.`}
      />
      <section aria-labelledby="folder-title" className="mb-12">
        <h2 className="sr-only" id="folder-title">
          File explorer kategori {category.name}
        </h2>
        <FileExplorerWindow
          emptyMessage="Folder ini masih kosong. Tulisan yang sesuai akan muncul di sini."
          path={category.path}
          posts={categoryPosts}
        />
      </section>
      {categoryPosts.length > 0 ? (
        <section aria-labelledby="category-posts-title">
          <PathLabel path={`${category.path}\\Entries`} />
          <h2
            className="mb-7 font-editorial text-h2 font-bold tracking-tight text-ink"
            id="category-posts-title"
          >
            Semua tulisan di folder ini.
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categoryPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          description="Folder ini akan terisi setelah tulisan pertama diterbitkan."
          href="/journal"
          linkLabel="Jelajahi semua tulisan"
          title="Belum ada tulisan di folder ini."
          icon="folder"
        />
      )}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories
          .filter((item) => item.slug !== category.slug)
          .slice(0, 3)
          .map((item) => (
            <CategoryFolderCard
              category={item}
              count={posts.filter((post) => post.categorySlug === item.slug).length}
              key={item.slug}
            />
          ))}
      </div>
    </>
  );
}

function CategoryDataSkeleton() {
  return (
    <LoadingRegion>
      <FileExplorerSkeleton />
      <div className="mt-12">
        <PostGridSkeleton count={3} />
      </div>
    </LoadingRegion>
  );
}

export default async function CategoryPage(
  props: PageProps<"/categories/[slug]">,
) {
  const { slug } = await props.params;
  if (!categories.some((category) => category.slug === slug)) {
    notFound();
  }

  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <Suspense fallback={<CategoryDataSkeleton />}>
        <CategoryContent params={props.params} />
      </Suspense>
    </main>
  );
}
