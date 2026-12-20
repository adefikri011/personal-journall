import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CopyLinkButton } from "@/components/copy-link-button";
import { EntryIndex } from "@/components/entry-index";
import { ArticlePageSkeleton } from "@/components/desk/skeleton/page-skeletons";
import { categories, posts } from "@/lib/data/mock-data";
import { getPostBySlug, getPosts } from "@/lib/data/queries";
import { formatLongDate } from "@/lib/formatters";
import { getChapterNumber, getEntryNumber } from "@/lib/editorial";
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

function editorialPeriod(text: string) {
  return /[.!?]$/.test(text) ? text : `${text}.`;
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
  const postIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const previousPost = allPosts[postIndex + 1];
  const nextPost = allPosts[postIndex - 1];
  const relatedPosts = allPosts
    .filter(
      (item) =>
        item.slug !== post.slug && item.categorySlug === post.categorySlug,
    )
    .slice(0, 3);
  const hasCover = !post.isDemo && Boolean(post.coverImage);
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
    <main className="site-container py-10 sm:py-14 lg:py-16" id="main">
      {!IS_DEMO_MODE && !post.isDemo ? (
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(articleSchema),
          }}
          type="application/ld+json"
        />
      ) : null}

      <article
        className={`article-layout${post.sections.length >= 4 ? " article-layout--toc" : ""}`}
      >
        {post.sections.length >= 4 ? (
          <aside className="article-rail">
            <nav aria-label="Daftar isi tulisan">
              <p className="article-rail__label">Di tulisan ini</p>
              <ol>
                {post.sections.map((section) => (
                  <li key={section.heading}>
                    <Link href={`#${createHeadingId(section.heading)}`}>
                      {section.heading}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : null}

        <div className="article-content">
          <nav aria-label="Navigasi artikel" className="mb-6">
            <Link
              className="text-small text-ink-secondary underline underline-offset-4"
              href="/journal"
            >
              Koleksi
            </Link>
          </nav>
          <header>
            <Link
              className="article-chapter"
              href={`/categories/${post.categorySlug}`}
            >
              BAB {getChapterNumber(post.categorySlug)} ·{" "}
              {category?.name ?? "Jurnal"}
            </Link>
            <p className="numeric mt-3 text-small text-ink-secondary">
              ENTRI {getEntryNumber(post.slug)}
            </p>
            <h1 className="article-title">
              {editorialPeriod(post.title)}
            </h1>
            <p className="article-deck">{post.excerpt}</p>
            <div className="article-meta numeric">
              <time dateTime={post.publishedAt}>
                {formatLongDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} menit baca</span>
            </div>
          </header>

          {hasCover ? (
            <figure className="article-cover">
              <div className="article-cover__image media-frame">
                <Image
                  alt={post.coverImageAlt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 704px"
                  src={post.coverImage}
                />
              </div>
              <figcaption className="article-cover__caption">
                {post.imageCaption}
              </figcaption>
            </figure>
          ) : null}

          <div className="article-body">
            {post.sections.map((section) => (
              <section
                aria-labelledby={createHeadingId(section.heading)}
                key={section.heading}
              >
                <h2 id={createHeadingId(section.heading)}>
                  {editorialPeriod(section.heading)}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.quote ? (
                  <blockquote>{section.quote}</blockquote>
                ) : null}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="article-share">
            <p>Bagikan tulisan ini</p>
            <CopyLinkButton url={`${SITE_URL}/journal/${post.slug}`} />
          </div>
        </div>
      </article>

      {previousPost || nextPost ? (
        <nav
          aria-label="Navigasi antar tulisan"
          className="article-neighbors"
        >
          {previousPost ? (
            <Link href={`/journal/${previousPost.slug}`}>
              <span>Entri sebelumnya</span>
              <strong>{editorialPeriod(previousPost.title)}</strong>
            </Link>
          ) : (
            <span />
          )}
          {nextPost ? (
            <Link href={`/journal/${nextPost.slug}`}>
              <span>Entri berikutnya</span>
              <strong>{editorialPeriod(nextPost.title)}</strong>
            </Link>
          ) : null}
        </nav>
      ) : null}

      {relatedPosts.length > 0 ? (
        <section
          aria-labelledby="related-title"
          className="article-related"
        >
          <p className="section-eyebrow">Masih satu bab</p>
          <h2 className="mb-5 font-editorial text-h2 font-semibold" id="related-title">
            Lanjut membaca.
          </h2>
          <EntryIndex entries={relatedPosts} showExcerpt />
        </section>
      ) : null}
    </main>
  );
}

export default async function ArticlePage(
  props: PageProps<"/journal/[slug]">,
) {
  const { slug } = await props.params;
  const knownPost = posts.find((post) => post.slug === slug);
  if (!knownPost) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <ArticlePageSkeleton
          hasCover={!knownPost.isDemo && Boolean(knownPost.coverImage)}
        />
      }
    >
      <ArticleContent params={props.params} />
    </Suspense>
  );
}
