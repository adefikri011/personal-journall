import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { AddressChip } from "@/components/desk/address-chip";
import { getCategoryTint } from "@/components/desk/category-tints";
import { FolderIcon } from "@/components/desk/folder-icon";
import { HomeFocusSection } from "@/components/desk/home-data-sections";
import { Window } from "@/components/desk/window";
import { PageIntro } from "@/components/page-intro";
import {
  aboutContent,
  aboutLinkGroups,
  type AboutLinkKey,
} from "@/content/about";
import type { CollectionCatalog } from "@/lib/data/queries";
import type { CurrentFocus } from "@/lib/data/types";
import { formatDate, getUtcYear } from "@/lib/formatters";

type CatalogPromise = Promise<CollectionCatalog>;

function InlineDataFallback({ label }: { label: string }) {
  return (
    <span className="about-inline-fallback" role="status">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" />
    </span>
  );
}

async function JournalEntryFact({
  catalogPromise,
}: {
  catalogPromise: CatalogPromise;
}) {
  const catalog = await catalogPromise;
  const entryCount = catalog.facets.totalEntries;

  if (entryCount === 0) return <>belum ada entri</>;

  const firstYear = catalog.entries.reduce(
    (earliest, entry) => Math.min(earliest, getUtcYear(entry.publishedAt)),
    getUtcYear(catalog.entries[0].publishedAt),
  );

  return (
    <>
      {entryCount} entri sejak {firstYear}
    </>
  );
}

function ChapterLinesFallback() {
  return (
    <span className="about-terminal-fallback" role="status">
      <span className="sr-only">Memuat daftar bab...</span>
      {Array.from({ length: 8 }, (_, index) => (
        <span
          aria-hidden="true"
          className="about-terminal-fallback__line"
          key={index}
        />
      ))}
    </span>
  );
}

async function ChapterLines({
  catalogPromise,
}: {
  catalogPromise: CatalogPromise;
}) {
  const catalog = await catalogPromise;

  return (
    <>
      {catalog.categories.map((category) => {
        const count = catalog.facets.categoryCounts[category.slug] ?? 0;

        return (
          <span className="about-terminal__line" key={category.slug}>
            <Link href={`/categories/${category.slug}`}>{category.slug}/</Link>
            <span> {count} entri</span>
          </span>
        );
      })}
    </>
  );
}

function RecentEntriesFallback() {
  return (
    <div className="about-inbox-fallback" role="status">
      <span className="sr-only">Memuat entri terbaru...</span>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          aria-hidden="true"
          className="about-inbox-fallback__row"
          key={index}
        >
          <span />
          <span />
        </span>
      ))}
    </div>
  );
}

function categoryName(catalog: CollectionCatalog, slug: string) {
  return (
    catalog.categories.find((category) => category.slug === slug)?.name ??
    "Tanpa kategori"
  );
}

async function RecentEntries({
  catalogPromise,
}: {
  catalogPromise: CatalogPromise;
}) {
  const catalog = await catalogPromise;
  const entries = catalog.entries.slice(0, 5);

  if (entries.length === 0) {
    return <p className="about-inbox-empty">Belum ada entri terbaru.</p>;
  }

  return (
    <ol className="about-inbox-list">
      {entries.map((entry) => (
        <li key={entry.id}>
          <Link
            aria-label={`${entry.fileName}: ${entry.title}, ${categoryName(
              catalog,
              entry.categorySlug,
            )}, ${formatDate(entry.publishedAt)}`}
            className="about-inbox-row"
            href={`/journal/${entry.slug}`}
          >
            <span
              aria-hidden="true"
              className="about-inbox-row__dot"
              style={
                {
                  "--about-entry-tint": getCategoryTint(entry.categorySlug),
                } as CSSProperties
              }
            />
            <span className="about-inbox-row__copy">
              <span className="about-inbox-row__title">{entry.title}</span>
              <span className="about-inbox-row__meta">
                <span className="about-inbox-row__filename">
                  {entry.fileName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="about-inbox-row__category">
                  {categoryName(catalog, entry.categorySlug)}
                </span>
              </span>
            </span>
            <time dateTime={entry.publishedAt}>
              {formatDate(entry.publishedAt)}
            </time>
          </Link>
        </li>
      ))}
    </ol>
  );
}

async function DeskStatus({ catalogPromise }: { catalogPromise: CatalogPromise }) {
  const catalog = await catalogPromise;
  const latestEntry = catalog.entries[0];

  return (
    <>
      {catalog.facets.totalEntries} entri
      {latestEntry ? (
        <>
          <span aria-hidden="true"> · </span>
          diperbarui{" "}
          <time dateTime={latestEntry.publishedAt}>
            {formatDate(latestEntry.publishedAt)}
          </time>
        </>
      ) : null}
    </>
  );
}

function AboutLinkFolder({ linkKey }: { linkKey: AboutLinkKey }) {
  const link = aboutContent.links[linkKey];
  const descriptionId = `about-link-description-${linkKey}`;

  return (
    <a
      aria-describedby={descriptionId}
      aria-label={`${link.label}, ${link.display}${
        link.opensInNewTab ? ", buka di tab baru" : ""
      }`}
      className="about-link-folder"
      href={link.href}
      rel={link.opensInNewTab ? "me noopener noreferrer" : undefined}
      target={link.opensInNewTab ? "_blank" : undefined}
    >
      <span aria-hidden="true" className="about-link-folder__art">
        {link.opensInNewTab ? (
          <span className="about-link-folder__paper">
            buka <ExternalArrow />
          </span>
        ) : null}
        <FolderIcon
          size={72}
          tabTint="var(--color-pine)"
          tint="var(--color-surface)"
        />
      </span>
      <span className="about-link-folder__label">{link.label}</span>
      <span className="about-link-folder__display">{link.display}</span>
      <span
        className="about-link-folder__description"
        id={descriptionId}
      >
        {link.description}
      </span>
    </a>
  );
}

function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="14"
      viewBox="0 0 16 16"
      width="14"
    >
      <path
        d="M9 3h4v4M13 3 7 9M12 9v4H3V4h4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function FocusWindowFallback() {
  return (
    <section className="desk-section desk-now-section">
      <div className="desk-container">
        <Window
          className="desk-now-window about-focus-window reveal"
          headingLevel={2}
          title="memuat..."
          tone="pine"
        >
          <div aria-hidden="true" className="about-focus-fallback">
            <span />
            <span />
            <span />
          </div>
        </Window>
      </div>
    </section>
  );
}

export function AboutPageContent({
  catalogPromise,
  focusPromise,
  portraitFilename,
  portraitSrc,
}: {
  catalogPromise: CatalogPromise;
  focusPromise: Promise<CurrentFocus | null>;
  portraitFilename: string;
  portraitSrc: string | null;
}) {
  const linkCount = aboutLinkGroups.reduce(
    (total, group) => total + group.links.length,
    0,
  );
  const externalLinkCount = Object.values(aboutContent.links).filter(
    (link) => link.opensInNewTab,
  ).length;
  const emailLinkCount = Object.values(aboutContent.links).filter(
    (link) => link.href.startsWith("mailto:"),
  ).length;

  return (
    <main className="about-page" id="main">
      <div className="site-container">
        <PageIntro
          className="about-page-intro reveal"
          description={aboutContent.introduction}
          eyebrow="tentang / ade-fikri"
          title={
            <>
              Di <span className="desk-highlight">balik</span> journal.
            </>
          }
        />
      </div>

      <section aria-label="Meja kerja" className="about-desk-section desk-wallpaper">
        <div className="site-container">
          <div className="about-desk-grid">
            <Window
              className="about-preview-window reveal"
              headingLevel={2}
              status={`${aboutContent.name} - @${aboutContent.handle}`}
              title={portraitFilename}
              tone="pine"
            >
              {portraitSrc ? (
                <figure className="about-preview-figure">
                  <div className="about-portrait-frame parallax-frame clip-reveal">
                    <Image
                      alt={aboutContent.portrait.alt}
                      className="about-portrait parallax-media"
                      height={aboutContent.portrait.height}
                      preload
                      sizes="(max-width: 767px) 240px, 315px"
                      src={portraitSrc}
                      width={aboutContent.portrait.width}
                    />
                  </div>
                </figure>
              ) : (
                <div className="about-portrait-empty">
                  {portraitFilename} (belum ditambahkan)
                </div>
              )}
            </Window>

            <div className="about-profile-column">
              <Window
                className="about-profile-window reveal"
                headingLevel={2}
                title="profil.txt"
                tone="marigold"
              >
                <dl className="about-profile-list">
                  <div className="about-profile-row">
                    <dt>nama</dt>
                    <dd>{aboutContent.name}</dd>
                  </div>
                  <div className="about-profile-row">
                    <dt>panggilan</dt>
                    <dd>@{aboutContent.handle}</dd>
                  </div>
                  <div className="about-profile-row">
                    <dt>lokasi</dt>
                    <dd>{aboutContent.city}</dd>
                  </div>
                  <div className="about-profile-row">
                    <dt>bidang</dt>
                    <dd>{aboutContent.field}</dd>
                  </div>
                  <div className="about-profile-row">
                    <dt>di journal</dt>
                    <dd>
                      <Suspense
                        fallback={
                          <InlineDataFallback label="Memuat jumlah entri..." />
                        }
                      >
                        <JournalEntryFact catalogPromise={catalogPromise} />
                      </Suspense>
                    </dd>
                  </div>
                </dl>
              </Window>
              <div className="about-story">
                {aboutContent.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <Window
              className="about-terminal-window reveal"
              headingLevel={2}
              title="Terminal"
              tone="ink"
            >
              <pre
                aria-label="Daftar bab dan jumlah entri"
                className="about-terminal"
              >
                <code>
                  <span className="about-terminal__command">
                    $ ls /journal/categories
                  </span>
                  <Suspense fallback={<ChapterLinesFallback />}>
                    <ChapterLines catalogPromise={catalogPromise} />
                  </Suspense>
                  <span className="about-terminal__command">$ _</span>
                </code>
              </pre>
            </Window>

            <Window
              className="about-inbox-window reveal"
              headingLevel={2}
              status={
                <Link className="desk-window__action-link" href="/journal">
                  Semua entri <span aria-hidden="true">→</span>
                </Link>
              }
              title="terakhir-terbit"
              tone="light"
            >
              <Suspense fallback={<RecentEntriesFallback />}>
                <RecentEntries catalogPromise={catalogPromise} />
              </Suspense>
            </Window>
          </div>

          <div className="desk-window__status about-desk-status">
            <span>4 jendela</span>
            <span aria-hidden="true">·</span>
            <Suspense
              fallback={
                <InlineDataFallback label="Memuat status koleksi..." />
              }
            >
              <DeskStatus catalogPromise={catalogPromise} />
            </Suspense>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-finder-heading"
        className="about-finder-section"
      >
        <div className="site-container">
          <h2 className="about-section-heading reveal" id="about-finder-heading">
            Finder
          </h2>
          <p className="about-section-intro">
            Tautan menuju tempat saya menulis, berbagi, dan menerima pesan.
          </p>
          <Window
            className="about-finder-window reveal"
            headingLevel={3}
            status={`${linkCount} item · ${externalLinkCount} tautan keluar · ${emailLinkCount} email`}
            title="finder / tautan"
            tone="light"
          >
            <div className="about-finder">
              <nav aria-label="Grup tautan" className="about-finder-sidebar">
                {aboutLinkGroups.map((group) => (
                  <a
                    className="about-finder-sidebar__link"
                    href={`#about-link-group-${group.id}`}
                    key={group.id}
                  >
                    <span>{group.label}</span>
                    <span className="about-finder-sidebar__count">
                      {group.links.length}
                    </span>
                  </a>
                ))}
              </nav>
              <div className="about-finder-groups">
                {aboutLinkGroups.map((group) => (
                  <section
                    aria-labelledby={`about-link-group-${group.id}-title`}
                    className="about-finder-group"
                    id={`about-link-group-${group.id}`}
                    key={group.id}
                  >
                    <h4 id={`about-link-group-${group.id}-title`}>
                      {group.label}
                    </h4>
                    <ul>
                      {group.links.map((linkKey) => (
                        <li className="stagger" key={linkKey}>
                          <AboutLinkFolder linkKey={linkKey} />
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </Window>
        </div>
      </section>

      <Suspense fallback={<FocusWindowFallback />}>
        <HomeFocusSection
          focusPromise={focusPromise}
          windowClassName="about-focus-window reveal"
        />
      </Suspense>

      <section className="about-page-ending">
        <div className="site-container">
          <p className="about-page-ending__line">{aboutContent.closing}</p>
          <AddressChip href="/journal" label="Baca koleksi" />
          <div className="about-colophon">
            <h2 className="about-section-heading">Kolofon</h2>
            <p>{aboutContent.colophon}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
