import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AddressChip } from "@/components/desk/address-chip";
import { FileRow } from "@/components/desk/file-row";
import { FolderIcon } from "@/components/desk/folder-icon";
import { getCategoryTint } from "@/components/desk/category-tints";
import { Window } from "@/components/desk/window";
import {
  getCategories,
  getCurrentFocus,
  getMilestones,
  getMoments,
  getPosts,
} from "@/lib/data/queries";
import type {
  JournalCategory,
  JournalPost,
  Milestone,
} from "@/lib/data/types";
import { formatDate, formatMonthYear, getUtcMonth, getUtcYear } from "@/lib/formatters";
import {
  IS_DEMO_MODE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import { serializeJsonLd } from "@/lib/json-ld";

type ArchiveMonth = {
  month: number;
  posts: JournalPost[];
};

type ArchiveYear = {
  year: number;
  months: ArchiveMonth[];
};

function groupPostsByMonth(posts: JournalPost[]): ArchiveYear[] {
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
        .map(([month, monthPosts]) => ({ month, posts: monthPosts })),
    }));
}

function categoryName(
  categories: JournalCategory[],
  categorySlug: string,
) {
  return categories.find((category) => category.slug === categorySlug)?.name ??
    "Tanpa kategori";
}

function categoryForMilestone(
  categories: JournalCategory[],
  milestone: Milestone,
) {
  return categories.find((category) => category.name === milestone.category);
}

export default async function HomePage() {
  const [posts, categories, focus, milestones, moments] = await Promise.all([
    getPosts(),
    getCategories(),
    getCurrentFocus(),
    getMilestones(),
    getMoments(),
  ]);
  const latestPosts = posts.slice(0, 5);
  const latestPost = latestPosts[0];
  const featuredPost = posts.find(
    (post) =>
      post.featured &&
      !post.isDemo &&
      Boolean(post.coverImage.trim()) &&
      Boolean(post.coverImageAlt.trim()),
  );
  const realMoments = moments.filter((moment) => !moment.isDemo);
  const visibleMilestones = milestones.filter(
    (milestone) => !milestone.isDemo || IS_DEMO_MODE,
  );
  const archiveYears = groupPostsByMonth(posts);
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  };

  return (
    <main id="main">
      {!IS_DEMO_MODE ? (
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(websiteSchema),
          }}
          type="application/ld+json"
        />
      ) : null}

      <section aria-labelledby="home-title" className="desk-hero">
        <div className="desk-container desk-hero__grid">
          <div className="desk-hero__copy">
            <p className="desk-eyebrow">Jurnal personal</p>
            <h1 className="desk-hero__title" id="home-title">
              Catatan yang layak{" "}
              <span className="desk-highlight">dibaca kembali.</span>
            </h1>
            <p className="desk-hero__description">
              Ruang untuk merawat catatan belajar, pengalaman, dan gagasan agar
              tetap mudah ditemukan saat dibutuhkan.
            </p>
            <div className="desk-hero__actions">
              <AddressChip href="/journal" label="Lihat koleksi" />
              <Link className="desk-text-link" href="/archive">
                Buka arsip
              </Link>
            </div>
          </div>

          <div className="desk-hero__files">
            <Window
              action={
                <Link className="desk-window__action-link" href="/journal">
                  Lihat koleksi <span aria-hidden="true">→</span>
                </Link>
              }
              className="desk-files-window"
              headingLevel={2}
              status={
                <span>
                  {latestPosts.length} file
                  {latestPost ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      diperbarui{" "}
                      <time dateTime={latestPost.publishedAt}>
                        {formatDate(latestPost.publishedAt)}
                      </time>
                    </>
                  ) : null}
                </span>
              }
              title="koleksi / terbaru"
            >
              {latestPosts.length > 0 ? (
                <ul className="desk-file-list">
                  {latestPosts.map((post, index) => (
                    <FileRow
                      category={categoryName(categories, post.categorySlug)}
                      categorySlug={post.categorySlug}
                      index={index}
                      key={post.id}
                      publishedAt={post.publishedAt}
                      readTime={post.readTime}
                      slug={post.slug}
                      title={post.title}
                    />
                  ))}
                </ul>
              ) : (
                <p className="desk-window__empty">
                  Belum ada tulisan untuk dibaca.
                </p>
              )}
              {latestPost ? (
                <Link
                  className="desk-file-preview"
                  href={`/journal/${latestPost.slug}`}
                >
                  <span className="desk-file-preview__eyebrow">
                    Pratinjau · {latestPost.slug}.md
                  </span>
                  <span className="desk-file-preview__title">
                    {latestPost.title}
                  </span>
                  <span className="desk-file-preview__excerpt">
                    {latestPost.excerpt}
                  </span>
                </Link>
              ) : null}
            </Window>
          </div>
        </div>
      </section>

      {categories.length > 0 ? (
        <section
          aria-labelledby="folders-title"
          className="desk-section desk-wallpaper desk-folders"
        >
          <div className="desk-container">
            <div className="desk-section__intro">
              <h2 className="desk-section__title" id="folders-title">
                Folder tulisan
              </h2>
              <p>
                Pilih bab untuk menelusuri tulisan berdasarkan pokok bahasannya.
              </p>
            </div>
            <Window
              className="desk-folder-window"
              status={
                <div className="desk-folder-status">
                  <span className="desk-folder-status__default">
                    {categories.length} folder
                  </span>
                  {categories.map((category) => (
                    <span
                      className="desk-folder-status__description"
                      data-folder-status={category.slug}
                      key={category.slug}
                    >
                      {category.description}
                    </span>
                  ))}
                </div>
              }
              title="journal / bab"
            >
              <ul className="desk-folder-grid">
                {categories.map((category, index) => {
                  const tint = getCategoryTint(category.slug);
                  const count = posts.filter(
                    (post) => post.categorySlug === category.slug,
                  ).length;

                  return (
                    <li
                      key={category.slug}
                      style={{ "--i": `${index * 4}%` } as CSSProperties}
                    >
                      <Link
                        className="desk-folder-link"
                        data-category-slug={category.slug}
                        href={`/categories/${category.slug}`}
                        style={{ "--folder-tint": tint } as CSSProperties}
                      >
                        <FolderIcon tint={tint} />
                        <span className="desk-folder-link__name">
                          {category.name}
                        </span>
                        <span className="desk-folder-link__count">
                          {count} tulisan
                        </span>
                        <span className="desk-folder-link__description">
                          {category.description}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Window>
          </div>
        </section>
      ) : null}

      {featuredPost ? (
        <section
          aria-labelledby="featured-title"
          className="desk-section desk-featured"
        >
          <div className="desk-container">
            <div className="desk-section__intro">
              <h2 className="desk-section__title" id="featured-title">
                Tulisan unggulan
              </h2>
            </div>
            <Window
              className="desk-feature-window"
              title={`${featuredPost.slug}.md`}
            >
              <Link
                aria-label={`Baca tulisan unggulan: ${featuredPost.title}`}
                className="desk-feature"
                href={`/journal/${featuredPost.slug}`}
              >
                <span className="desk-feature__image-frame media-frame">
                  <Image
                    alt={featuredPost.coverImageAlt}
                    className="desk-feature__image"
                    height={800}
                    sizes="(max-width: 767px) calc(100vw - 56px), 1088px"
                    src={featuredPost.coverImage}
                    width={1200}
                  />
                </span>
                <div className="desk-feature__copy">
                  <p className="desk-feature__date">
                    {formatDate(featuredPost.publishedAt)}
                  </p>
                  <h3>{featuredPost.title}</h3>
                  <p>{featuredPost.excerpt}</p>
                  <span className="desk-feature__more">
                    Baca selengkapnya: {featuredPost.title}
                    <span aria-hidden="true"> →</span>
                  </span>
                </div>
              </Link>
            </Window>
          </div>
        </section>
      ) : null}

      {focus ? (
        <section
          aria-labelledby="now-title"
          className="desk-section desk-now-section"
        >
          <div className="desk-container">
            <Window
              className="desk-now-window"
              headingLevel={2}
              title={focus.fileName}
              titleText="pine"
            >
              <div className="desk-now__content">
                <time className="desk-now__date" dateTime={focus.updatedAt}>
                  Diperbarui {formatDate(focus.updatedAt)}
                </time>
                <h3 className="desk-now__title" id="now-title">
                  {focus.title}
                </h3>
                <p>{focus.description}</p>
              </div>
            </Window>
          </div>
        </section>
      ) : null}

      {visibleMilestones.length > 0 ? (
        <section
          aria-labelledby="milestones-title"
          className="desk-section desk-wallpaper desk-milestones"
        >
          <div className="desk-container">
            <div className="desk-section__intro">
              <h2 className="desk-section__title" id="milestones-title">
                Milestones
              </h2>
              <p>Catatan bertanggal tentang pekerjaan dan proses yang berjalan.</p>
            </div>
            <Window
              action={
                <Link
                  className="desk-window__action-link"
                  href="/jejak#milestones"
                >
                  Semua milestone <span aria-hidden="true">→</span>
                </Link>
              }
              className="desk-log-window"
              status={`${visibleMilestones.length} catatan`}
              title="milestones.log"
            >
              <ol className="desk-log-list">
                {visibleMilestones.slice(0, 5).map((milestone) => {
                  const category = categoryForMilestone(categories, milestone);
                  const tint = category
                    ? getCategoryTint(category.slug)
                    : "var(--color-pine)";

                  return (
                    <li className="desk-log-row" key={milestone.id}>
                      <time dateTime={milestone.date}>{milestone.date}</time>
                      <span className="desk-log-row__title">
                        {milestone.title}
                      </span>
                      <span
                        className="desk-log-row__category"
                        style={{ "--file-tint": tint } as CSSProperties}
                      >
                        <span aria-hidden="true" className="desk-file-row__dot" />
                        {milestone.category}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </Window>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="moments-title"
        className="desk-section desk-moments"
      >
        <div className="desk-container">
          <div className="desk-section__intro">
            <h2 className="desk-section__title" id="moments-title">
              Moments
            </h2>
            <p>Foto dan keterangan asli yang menyimpan konteks sebuah momen.</p>
          </div>
          {realMoments.length > 0 ? (
            <>
              <div className="desk-moments-grid">
                {realMoments.slice(0, 4).map((moment) => (
                  <figure key={moment.id}>
                    <div>
                      <Window
                        className="desk-moment-window"
                        headingLevel={3}
                        title={`${moment.fileName} · ${formatDate(moment.date)}`}
                      >
                        <div className="desk-moment__image">
                          <Image
                            alt={moment.imageAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 767px) 42vw, (max-width: 1023px) 28vw, 250px"
                            src={moment.image}
                          />
                        </div>
                      </Window>
                    </div>
                    <figcaption className="desk-moment__caption">
                      {moment.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <Link className="desk-text-link" href="/jejak#foto">
                Lihat foto dalam Jejak <span aria-hidden="true">→</span>
              </Link>
            </>
          ) : (
            <Window
              action={
                <Link className="desk-window__action-link" href="/jejak#foto">
                  Semua foto <span aria-hidden="true">→</span>
                </Link>
              }
              className="desk-empty-moments"
              title="moments / (kosong)"
            >
              <p>Foto asli belum ditambahkan.</p>
            </Window>
          )}
        </div>
      </section>

      {archiveYears.length > 0 ? (
        <section
          aria-labelledby="archive-title"
          className="desk-section desk-wallpaper desk-archive"
        >
          <div className="desk-container">
            <div className="desk-section__intro">
              <h2 className="desk-section__title" id="archive-title">
                Arsip
              </h2>
              <p>Jelajahi tulisan berdasarkan tahun dan bulan diterbitkan.</p>
            </div>
            <Window
              action={
                <Link className="desk-window__action-link" href="/archive">
                  Halaman arsip <span aria-hidden="true">→</span>
                </Link>
              }
              className="desk-archive-window"
              title="arsip /"
            >
              <div className="desk-archive-tree">
                {archiveYears.map(({ year, months }, yearIndex) => (
                  <details
                    className="desk-archive-year"
                    key={year}
                    open={yearIndex === 0}
                  >
                    <summary>
                      <span aria-hidden="true" className="desk-chevron" />
                      <FolderIcon tint="var(--color-wallpaper)" size={24} />
                      <span>{year}</span>
                      <span className="desk-archive-count">
                        {months.reduce((total, item) => total + item.posts.length, 0)}{" "}
                        tulisan
                      </span>
                    </summary>
                    <ul>
                      {months.map(({ month, posts: monthPosts }) => {
                        const monthDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
                        const archiveAnchor = `archive-${year}-${String(month + 1).padStart(2, "0")}`;

                        return (
                          <li key={month}>
                            <details className="desk-archive-month">
                              <summary>
                                <span
                                  aria-hidden="true"
                                  className="desk-chevron"
                                />
                                <FolderIcon
                                  tint="var(--color-surface)"
                                  size={20}
                                />
                                <span>{formatMonthYear(monthDate)}</span>
                                <span className="desk-archive-count">
                                  {monthPosts.length} tulisan
                                </span>
                              </summary>
                              <Link
                                className="desk-archive-link"
                                href={`/archive#${archiveAnchor}`}
                              >
                                Buka arsip {formatMonthYear(monthDate)}
                              </Link>
                            </details>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                ))}
              </div>
            </Window>
          </div>
        </section>
      ) : null}
    </main>
  );
}
