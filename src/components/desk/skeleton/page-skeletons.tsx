import { Window } from "@/components/desk/window";
import {
  SkeletonBlock,
  SkeletonLine,
  SkeletonRegion,
  SkeletonRow,
  SkeletonWindow,
} from "@/components/desk/skeleton";

export function RootPageSkeleton() {
  return (
    <main className="site-container desk-skeleton-page" id="main">
      <SkeletonRegion className="desk-skeleton-page__content">
        <p className="desk-skeleton-root-label">memuat...</p>
        <div className="desk-skeleton-root-lines">
          <SkeletonLine />
          <SkeletonLine />
          <SkeletonLine />
        </div>
      </SkeletonRegion>
    </main>
  );
}

function ArchiveTreeRow({
  indent = false,
}: {
  indent?: boolean;
}) {
  return (
    <SkeletonRow
      className={`desk-skeleton-archive-row${indent ? " is-indented" : ""}`}
    >
      <SkeletonBlock className="desk-skeleton-archive-chevron" />
      <SkeletonBlock className="desk-skeleton-archive-folder" />
      <SkeletonLine />
    </SkeletonRow>
  );
}

export function ArchiveTreeSkeleton() {
  return (
    <SkeletonWindow
      className="archive-tree-window desk-skeleton-archive-window"
      regionClassName="desk-skeleton-archive-region"
      title="arsip /"
    >
      <div className="desk-skeleton-archive-tree">
        <ArchiveTreeRow />
        <ArchiveTreeRow indent />
        <ArchiveTreeRow indent />
        <ArchiveTreeRow />
      </div>
    </SkeletonWindow>
  );
}

export function ArchiveTerminalSkeleton() {
  return (
    <SkeletonWindow
      className="archive-terminal-window archive-terminal-skeleton"
      regionClassName="archive-terminal-skeleton-region"
      title="arsip / terminal"
      status={true}
    >
      <div aria-hidden="true" className="archive-terminal-skeleton__toolbar">
        <SkeletonLine />
        <SkeletonBlock />
      </div>
      <div aria-hidden="true" className="archive-terminal-skeleton__output">
        {Array.from({ length: 8 }, (_, index) => (
          <SkeletonLine key={index} />
        ))}
      </div>
      <div aria-hidden="true" className="archive-terminal-skeleton__input">
        <SkeletonLine />
        <SkeletonBlock />
      </div>
    </SkeletonWindow>
  );
}

export function ArticlePageSkeleton({
  hasCover = false,
}: {
  hasCover?: boolean;
}) {
  return (
    <main
      className="site-container desk-skeleton-article-page"
      id="main"
    >
      <SkeletonRegion className="desk-skeleton-article">
        <article className="article-layout">
          <div className="article-content">
            <SkeletonLine className="desk-skeleton-article__label" />
            <div className="desk-skeleton-article__title">
              <SkeletonLine />
              <SkeletonLine />
            </div>
            <div className="desk-skeleton-article__deck">
              <SkeletonLine />
              <SkeletonLine />
            </div>
            <SkeletonLine className="desk-skeleton-article__meta" />
            {hasCover ? (
              <SkeletonBlock className="desk-skeleton-article__cover" />
            ) : null}
            <div className="desk-skeleton-article__body">
              {Array.from({ length: 6 }, (_, index) => (
                <SkeletonLine key={index} />
              ))}
            </div>
          </div>
        </article>
      </SkeletonRegion>
    </main>
  );
}

export function CollectionDrawerSkeleton() {
  return (
    <SkeletonRegion className="collection-format-drawer desk-skeleton-collection-controls">
      <div aria-hidden="true" className="desk-skeleton-drawer">
        <div className="desk-skeleton-drawer__tabs">
          {["*", ".md", ".jpg", ".mp4"].map((extension) => (
            <div className="desk-skeleton-drawer__tab" key={extension}>
              <SkeletonLine />
              <SkeletonLine />
              <SkeletonBlock />
            </div>
          ))}
        </div>
        <div className="desk-skeleton-drawer__tools">
          <div className="desk-skeleton-drawer__search">
            <SkeletonLine />
          </div>
          <SkeletonBlock className="desk-skeleton-drawer__sort" />
          <div className="desk-skeleton-drawer__views">
            <SkeletonBlock />
            <SkeletonBlock />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="desk-skeleton-mobile-tools">
        <span>Semua format - Terbaru - Daftar</span>
        <SkeletonBlock />
      </div>
    </SkeletonRegion>
  );
}

export function CollectionEntriesSkeleton() {
  return (
    <SkeletonRegion className="collection-results desk-skeleton-collection-entries">
      <ol aria-hidden="true" className="collection-entry-list">
        {Array.from({ length: 6 }, (_, index) => {
          const hasMedia = index < 2;

          return (
            <li className="collection-entry" key={index}>
              <div
                className={`collection-entry__link collection-entry__skeleton${hasMedia ? " has-media" : ""}`}
              >
                <span className="collection-entry__number">
                  <SkeletonLine />
                </span>
                <span className="collection-entry__file">
                  <SkeletonLine />
                </span>
                <div className="collection-entry__copy">
                  <SkeletonLine className="desk-skeleton-entry-title" />
                  <SkeletonLine className="desk-skeleton-entry-copy" />
                  <SkeletonLine className="desk-skeleton-entry-copy is-short" />
                </div>
                {hasMedia ? (
                  <span className="collection-entry__media">
                    <SkeletonBlock />
                  </span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </SkeletonRegion>
  );
}

export function ChapterRailSkeleton() {
  return (
    <SkeletonWindow
      className="collection-chapter-window desk-skeleton-chapter-window"
      regionClassName="desk-skeleton-chapter-region"
      title="koleksi / bab"
    >
      <p className="collection-chapter-mobile-label">bab</p>
      <div className="collection-chapter-nav">
        <div className="collection-chapter-list desk-skeleton-chapter-list">
          {Array.from({ length: 7 }, (_, index) => (
            <SkeletonRow className="desk-skeleton-chapter-row" key={index}>
              <SkeletonBlock className="desk-skeleton-chapter-node" />
              <SkeletonLine />
            </SkeletonRow>
          ))}
        </div>
      </div>
    </SkeletonWindow>
  );
}

export function CollectionRouteSkeleton() {
  return (
    <main className="desk-skeleton-collection-page" id="main">
      <SkeletonRegion className="desk-skeleton-collection-heading">
        <SkeletonLine />
        <SkeletonLine />
        <SkeletonLine />
      </SkeletonRegion>
      <CollectionDrawerSkeleton />
      <CollectionEntriesSkeleton />
    </main>
  );
}

export function JejakStatusSkeleton() {
  return (
    <SkeletonRegion className="desk-skeleton-jejak-status">
      <SkeletonLine />
    </SkeletonRegion>
  );
}

export function JejakTimelineSkeleton() {
  return (
    <SkeletonRegion className="desk-skeleton-jejak">
      <div className="jejak-layout">
        <aside aria-hidden="true" className="jejak-index__rail">
          <p>tahun / bulan</p>
          <ol>
            <li><SkeletonLine /></li>
            <li><SkeletonLine /></li>
            <li><SkeletonLine /></li>
          </ol>
        </aside>
        <div className="desk-skeleton-jejak-index-mobile">
          <SkeletonLine />
        </div>
        <div className="jejak-timeline">
          {Array.from({ length: 3 }, (_, index) => (
            <div className="jejak-row desk-skeleton-jejak-row" key={index}>
              <div className="jejak-row__meta">
                <SkeletonLine />
              </div>
              <div className="jejak-row__node">
                <SkeletonBlock className="desk-skeleton-jejak-node" />
              </div>
              <div className="jejak-row__content">
                <Window
                  className="desk-skeleton-jejak-window"
                  headingLevel={null}
                  title="jejak.log"
                >
                  <div className="desk-skeleton-jejak-lines">
                    <SkeletonLine />
                    <SkeletonLine />
                  </div>
                </Window>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}
