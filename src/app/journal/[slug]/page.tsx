import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/copy-link-button";
import { EntryIndex } from "@/components/entry-index";
import {
  getArticleHeadings,
  renderArticleDocument,
} from "@/lib/article-content";
import { categories } from "@/lib/data/content";
import { getPostBySlug, getPosts } from "@/lib/data/queries";
import { formatLongDate } from "@/lib/formatters";
import { getChapterNumber, getEntryNumber } from "@/lib/editorial";
import { SITE_URL } from "@/lib/site-config";
import { serializeJsonLd } from "@/lib/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Tulisan tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const canonical = `/journal/${post.slug}`;
  const title = post.seoTitle?.trim() || post.title;
  const description = post.seoDescription?.trim() || post.excerpt;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

function editorialPeriod(text: string) {
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function ArticleContent({
  post,
  allPosts,
}: {
  post: NonNullable<Awaited<ReturnType<typeof getPostBySlug>>>;
  allPosts: Awaited<ReturnType<typeof getPosts>>;
}) {
  if (!post.content) {
    throw new Error(`Artikel "${post.id}" tidak memiliki isi.`);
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
  const headings = getArticleHeadings(post.content);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription?.trim() || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${SITE_URL}/journal/${post.slug}`,
    articleSection: category?.name,
    keywords: post.tags.length > 0 ? post.tags : undefined,
  };

  return (
    <main className="site-container py-10 sm:py-14 lg:py-16" id="main">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleSchema),
        }}
        type="application/ld+json"
      />

      <article
        className={`article-layout${headings.length >= 4 ? " article-layout--toc" : ""}`}
      >
        {headings.length >= 4 ? (
          <aside className="article-rail">
            <nav aria-label="Daftar isi tulisan">
              <p className="article-rail__label">Di tulisan ini</p>
              <ol>
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <Link href={`#${heading.id}`}>{heading.text}</Link>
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
              ENTRI {getEntryNumber(post.slug, allPosts)}
            </p>
            <h1 className="article-title">{editorialPeriod(post.title)}</h1>
            <p className="article-deck">{post.excerpt}</p>
            <div className="article-meta numeric">
              <time dateTime={post.publishedAt}>
                {formatLongDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} menit baca</span>
            </div>
          </header>

          <div className="article-body">
            {renderArticleDocument(post.content)}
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
          <EntryIndex allPosts={allPosts} entries={relatedPosts} showExcerpt />
        </section>
      ) : null}
    </main>
  );
}

export default async function ArticlePage(
  props: PageProps<"/journal/[slug]">,
) {
  const { slug } = await props.params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getPosts(),
  ]);
  if (!post) notFound();

  return <ArticleContent allPosts={allPosts} post={post} />;
}
