import Link from "next/link";
import { Suspense } from "react";
import { AddressChip } from "@/components/desk/address-chip";
import {
  HomeArchiveSection,
  HomeFeaturedSection,
  HomeFocusSection,
  HomeFoldersSection,
  HomeLatestFiles,
  HomeMilestonesSection,
  HomeMomentsContent,
} from "@/components/desk/home-data-sections";
import {
  SkeletonBlock,
  SkeletonLine,
  SkeletonRegion,
  SkeletonRow,
  SkeletonWindow,
} from "@/components/desk/skeleton";
import { Window } from "@/components/desk/window";
import {
  getCategories,
  getCurrentFocus,
  getMilestones,
  getMoments,
  getPosts,
} from "@/lib/data/queries";
import type { JournalCategory, JournalPost } from "@/lib/data/types";
import { IS_DEMO_MODE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-config";
import { serializeJsonLd } from "@/lib/json-ld";

type HomePromises = {
  postsPromise: Promise<JournalPost[]>;
  categoriesPromise: Promise<JournalCategory[]>;
};

function LatestFilesSkeleton() {
  return (
    <SkeletonWindow
      className="desk-files-window"
      regionClassName="desk-skeleton-home-recent"
      status
      title="journal / tulisan"
    >
      <div aria-hidden="true" className="desk-file-list desk-skeleton-file-list">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            className={`desk-file-row${index === 4 ? " desk-file-row--fifth" : ""}`}
            key={index}
          >
            <SkeletonRow className="desk-file-row__link desk-skeleton-file-row">
              <SkeletonBlock className="desk-skeleton-file-dot" />
              <SkeletonLine className="desk-skeleton-file-name" />
              <SkeletonLine className="desk-skeleton-file-title" />
              <SkeletonLine className="desk-skeleton-file-category" />
              <SkeletonLine className="desk-skeleton-file-date" />
              <SkeletonLine className="desk-skeleton-file-read-time" />
            </SkeletonRow>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="desk-file-preview desk-skeleton-file-preview">
        <SkeletonLine className="desk-skeleton-preview-label" />
        <SkeletonLine className="desk-skeleton-preview-title" />
        <SkeletonLine className="desk-skeleton-preview-excerpt" />
        <SkeletonLine className="desk-skeleton-preview-excerpt is-short" />
      </div>
    </SkeletonWindow>
  );
}

function FolderWindowSkeleton() {
  return (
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
        <SkeletonWindow
          className="desk-folder-window"
          regionClassName="desk-skeleton-home-folders"
          status
          title="journal / bab"
        >
          <ul aria-hidden="true" className="desk-folder-grid">
            {Array.from({ length: 6 }, (_, index) => (
              <li key={index}>
                <div className="desk-folder-link desk-skeleton-folder">
                  <SkeletonBlock className="desk-skeleton-folder-icon" />
                  <SkeletonLine className="desk-skeleton-folder-name" />
                  <SkeletonLine className="desk-skeleton-folder-count" />
                </div>
              </li>
            ))}
          </ul>
        </SkeletonWindow>
      </div>
    </section>
  );
}

function FeatureSectionSkeleton() {
  return (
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
        <SkeletonWindow
          className="desk-feature-window"
          regionClassName="desk-skeleton-home-feature"
          title="memuat..."
        >
          <div aria-hidden="true" className="desk-skeleton-feature">
            <SkeletonBlock />
            <div className="desk-skeleton-feature__copy">
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonLine />
            </div>
          </div>
        </SkeletonWindow>
      </div>
    </section>
  );
}

function FocusWindowSkeleton() {
  return (
    <section className="desk-section desk-now-section">
      <div className="desk-container">
        <SkeletonWindow
          className="desk-now-window"
          regionClassName="desk-skeleton-home-focus"
          title="memuat..."
        >
          <div aria-hidden="true" className="desk-skeleton-focus">
            <SkeletonLine />
            <SkeletonLine />
            <SkeletonLine />
          </div>
        </SkeletonWindow>
      </div>
    </section>
  );
}

function MilestonesSectionSkeleton() {
  return (
    <section className="desk-section desk-wallpaper desk-milestones">
      <div className="desk-container">
        <div className="desk-section__intro">
          <h2 className="desk-section__title">Milestones</h2>
          <p>Catatan bertanggal tentang pekerjaan dan proses yang berjalan.</p>
        </div>
        <SkeletonWindow
          className="desk-log-window"
          regionClassName="desk-skeleton-home-milestones"
          status
          title="milestones.log"
        >
          <ol aria-hidden="true" className="desk-log-list">
            {Array.from({ length: 5 }, (_, index) => (
              <li className="desk-log-row" key={index}>
                <SkeletonLine />
                <SkeletonLine />
                <SkeletonLine />
              </li>
            ))}
          </ol>
        </SkeletonWindow>
      </div>
    </section>
  );
}

function MomentsSkeleton() {
  return (
    <SkeletonRegion className="desk-skeleton-home-moments">
      <div aria-hidden="true" className="desk-moments-grid desk-skeleton-moments">
        {Array.from({ length: 4 }, (_, index) => (
          <figure key={index}>
            <Window
              className="desk-moment-window desk-skeleton-moment-window"
              headingLevel={null}
              title="memuat..."
            >
              <SkeletonBlock className="desk-skeleton-moment-image" />
            </Window>
            <div className="desk-skeleton-moment-caption">
              <SkeletonLine />
              <SkeletonLine />
            </div>
          </figure>
        ))}
      </div>
    </SkeletonRegion>
  );
}

function ArchiveSectionSkeleton() {
  return (
    <section className="desk-section desk-wallpaper desk-archive">
      <div className="desk-container">
        <div className="desk-section__intro">
          <h2 className="desk-section__title">Arsip</h2>
          <p>Jelajahi tulisan berdasarkan tahun dan bulan diterbitkan.</p>
        </div>
        <SkeletonWindow
          className="desk-archive-window"
          regionClassName="desk-skeleton-home-archive"
          title="arsip /"
        >
          <div aria-hidden="true" className="desk-skeleton-archive-tree">
            {[0, 1, 2, 3].map((row) => (
              <SkeletonRow
                className={`desk-skeleton-archive-row${row === 1 || row === 2 ? " is-indented" : ""}`}
                key={row}
              >
                <SkeletonBlock className="desk-skeleton-archive-chevron" />
                <SkeletonBlock className="desk-skeleton-archive-folder" />
                <SkeletonLine />
              </SkeletonRow>
            ))}
          </div>
        </SkeletonWindow>
      </div>
    </section>
  );
}

export default function HomePage() {
  const postsPromise = getPosts();
  const categoriesPromise = getCategories();
  const focusPromise = getCurrentFocus();
  const milestonesPromise = getMilestones();
  const momentsPromise = getMoments();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  };

  const homeData: HomePromises = { postsPromise, categoriesPromise };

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
            <Suspense fallback={<LatestFilesSkeleton />}>
              <HomeLatestFiles {...homeData} />
            </Suspense>
          </div>
        </div>
      </section>

      <Suspense fallback={<FolderWindowSkeleton />}>
        <HomeFoldersSection {...homeData} />
      </Suspense>

      <Suspense fallback={<FeatureSectionSkeleton />}>
        <HomeFeaturedSection postsPromise={postsPromise} />
      </Suspense>

      <Suspense fallback={<FocusWindowSkeleton />}>
        <HomeFocusSection focusPromise={focusPromise} />
      </Suspense>

      <Suspense fallback={<MilestonesSectionSkeleton />}>
        <HomeMilestonesSection
          categoriesPromise={categoriesPromise}
          milestonesPromise={milestonesPromise}
        />
      </Suspense>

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
          <Suspense fallback={<MomentsSkeleton />}>
            <HomeMomentsContent momentsPromise={momentsPromise} />
          </Suspense>
        </div>
      </section>

      <Suspense fallback={<ArchiveSectionSkeleton />}>
        <HomeArchiveSection postsPromise={postsPromise} />
      </Suspense>
    </main>
  );
}
