import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CopyLinkButton } from "@/components/copy-link-button";
import { EmptyState } from "@/components/empty-state";
import { PostCard } from "@/components/content-cards";
import { PathLabel } from "@/components/path-label";
import {
  ArticleSkeleton,
} from "@/components/skeletons";
import { categories, posts } from "@/lib/data/mock-data";
import { getPostBySlug, getPosts } from "@/lib/data/queries";
import { formatLongDate } from "@/lib/formatters";
import { IS_DEMO_MODE, SITE_URL } from "@/lib/site-config";
import { serializeJsonLd } from "@/lib/json-ld";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Tulisan tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const canonical = `/journal/${post.slug}`;
  const robots = IS_DEMO_MODE
    ? { index: false, follow: false }
    : { index: true, follow: true };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    robots,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: canonical,
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage, alt: post.coverImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

function createHeadingId(heading: string) {
  return heading
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getPosts(),
  ]);
  if (!post) {
    notFound();
  }

  const category = categories.find((item) => item.slug === post.categorySlug);
  const orderedPosts = allPosts;
  const postIndex = orderedPosts.findIndex((item) => item.slug === post.slug);
  const previousPost = orderedPosts[postIndex + 1];
  const nextPost = orderedPosts[postIndex - 1];
  const relatedPosts = allPosts
    .filter(
      (item) =>
        item.slug !== post.slug && item.categorySlug === post.categorySlug,
    )
    .slice(0, 3);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: `${SITE_URL}${post.coverImage}`,
    mainEntityOfPage: `${SITE_URL}/journal/${post.slug}`,
  };

  return (
    <main className="site-container py-10 sm:py-14 lg:py-16">
      {!IS_DEMO_MODE && !post.isDemo ? (
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(articleSchema),
          }}
          type="application/ld+json"
        />
      ) : null}
      <nav aria-label="Jejak halaman" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-small text-ink-secondary">
          <li>
            <Link className="underline underline-offset-4" href="/journal">
              Jurnal
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-[min(70vw,36rem)] truncate">
            {post.title}
          </li>
        </ol>
      </nav>

      <article className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-12">
        <div className="min-w-0">
          <header className="max-w-[var(--reading-max)]">
            <PathLabel path={`C:\\Journal\\Entries\\${post.slug}`} />
            <p className="mb-4">
              <Link
                className="inline-flex min-h-8 items-center rounded-sm bg-brand-accent px-2 text-small font-semibold text-ink no-underline"
                href={`/categories/${post.categorySlug}`}
              >
                {category?.name ?? "Jurnal"}
              </Link>
            </p>
            <h1 className="font-editorial text-h1 font-bold leading-tight tracking-tight text-ink">
              {post.title}.
            </h1>
            <p className="mt-4 text-lead text-ink-secondary">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-small text-ink-secondary">
              <time dateTime={post.publishedAt}>
                {formatLongDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} menit baca</span>
              <span aria-hidden="true">·</span>
              <span>{post.chapter}</span>
            </div>
          </header>

          <figure className="mt-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-surface-muted">
              <Image
                alt={post.coverImageAlt}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                src={post.coverImage}
              />
            </div>
            <figcaption className="mt-3 font-mono text-small text-ink-secondary">
              {post.imageCaption}
            </figcaption>
          </figure>

          <div className="mt-10 max-w-[var(--reading-max)]">
            <div className="prose-journal">
              {post.sections.map((section) => (
                <section
                  aria-labelledby={createHeadingId(section.heading)}
                  className="mb-10"
                  key={section.heading}
                >
                  <h2
                    className="font-editorial text-h2 font-bold tracking-tight text-ink"
                    id={createHeadingId(section.heading)}
                  >
                    {section.heading}.
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p className="mt-4 text-body leading-[1.8] text-ink" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                  {section.quote ? (
                    <blockquote className="my-7 border-l-4 border-brand-accent pl-5 font-editorial text-h3 font-medium leading-snug text-ink">
                      {section.quote}
                    </blockquote>
                  ) : null}
                  {section.bullets ? (
                    <ul className="mt-5 list-disc space-y-2 pl-6 text-body leading-[1.8] text-ink">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="mb-3 text-ui font-semibold text-ink">
                Bagikan tulisan ini
              </p>
              <CopyLinkButton url={`${SITE_URL}/journal/${post.slug}`} />
            </div>
          </div>
        </div>

        {post.sections.length > 2 ? (
          <aside className="order-first lg:order-none">
            <nav
              aria-label="Daftar isi tulisan"
              className="rounded-xl border border-line bg-surface p-5 lg:sticky lg:top-28"
            >
              <h2 className="font-mono text-small font-semibold text-ink">
                Di tulisan ini
              </h2>
              <ol className="mt-3 space-y-2">
                {post.sections.map((section) => (
                  <li key={section.heading}>
                    <Link
                      className="inline-flex min-h-9 items-center text-small text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                      href={`#${createHeadingId(section.heading)}`}
                    >
                      {section.heading}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : null}
      </article>

      <nav
        aria-label="Navigasi antar tulisan"
        className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
      >
        {previousPost ? (
          <Link
            className="rounded-xl border border-line bg-surface p-5 text-ink no-underline hover:border-ink-tertiary"
            href={`/journal/${previousPost.slug}`}
          >
            <span className="inline-flex items-center gap-2 font-mono text-small text-ink-secondary">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Tulisan sebelumnya
            </span>
            <span className="mt-2 block font-editorial text-h3 font-bold">
              {previousPost.title}.
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextPost ? (
          <Link
            className="rounded-xl border border-line bg-surface p-5 text-right text-ink no-underline hover:border-ink-tertiary"
            href={`/journal/${nextPost.slug}`}
          >
            <span className="inline-flex items-center gap-2 font-mono text-small text-ink-secondary">
              Tulisan berikutnya
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
            <span className="mt-2 block font-editorial text-h3 font-bold">
              {nextPost.title}.
            </span>
          </Link>
        ) : null}
      </nav>

      {relatedPosts.length > 0 ? (
        <section aria-labelledby="related-title" className="mt-16 border-t border-line pt-10">
          <PathLabel path={String.raw`C:\Journal\Entries\Related`} />
          <h2
            className="mb-7 font-editorial text-h2 font-bold tracking-tight text-ink"
            id="related-title"
          >
            Masih satu folder.
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </section>
      ) : (
        <section className="mt-12">
          <EmptyState
            description="Jelajahi arsip untuk menemukan tulisan lainnya."
            href="/journal"
            linkLabel="Kembali ke jurnal"
            title="Belum ada tulisan terkait."
          />
        </section>
      )}
    </main>
  );
}

export default async function ArticlePage(
  props: PageProps<"/journal/[slug]">,
) {
  const { slug } = await props.params;
  if (!posts.some((post) => post.slug === slug)) {
    notFound();
  }

  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleContent params={props.params} />
    </Suspense>
  );
}
