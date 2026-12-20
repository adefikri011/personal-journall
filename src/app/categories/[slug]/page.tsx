import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EntryIndex } from "@/components/entry-index";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import {
  LoadingRegion,
  PostGridSkeleton,
} from "@/components/skeletons";
import { categories, posts } from "@/lib/data/mock-data";
import { getCategoryBySlug, getCategoryPosts } from "@/lib/data/queries";
import { getChapterNumber } from "@/lib/editorial";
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

  const chapter = getChapterNumber(category.slug);
  const otherCategories = categories.filter((item) => item.slug !== slug);

  return (
    <>
      <PageIntro
        description={category.description}
        eyebrow={`BAB ${chapter} · ${categoryPosts.length} tulisan`}
        title={`${category.name}.`}
      />
      <section aria-labelledby="chapter-entries-title">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink"
            id="chapter-entries-title"
          >
            Isi bab.
          </h2>
        </div>
        {categoryPosts.length > 0 ? (
          <EntryIndex entries={categoryPosts} showExcerpt showChapter />
        ) : (
          <EmptyState
            description="Tulisan yang sesuai akan muncul di sini saat diterbitkan."
            href="/journal"
            linkLabel="Jelajahi jurnal"
            title="Bab ini belum memiliki tulisan."
          />
        )}
      </section>

      <nav aria-label="Bab lainnya" className="mt-14 border-t border-line pt-6">
        <h2 className="mb-3 font-editorial text-h3 font-semibold text-ink">
          Bab lainnya.
        </h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {otherCategories.map((item) => (
            <li key={item.slug}>
              <Link
                className="inline-flex min-h-11 items-center text-ui text-ink-secondary underline underline-offset-4 hover:text-ink"
                href={`/categories/${item.slug}`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

function CategoryDataSkeleton() {
  return (
    <LoadingRegion>
      <PostGridSkeleton count={6} />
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
