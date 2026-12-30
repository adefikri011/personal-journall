import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { JejakIndex } from "@/components/jejak/jejak-index";
import { JejakLightbox } from "@/components/jejak/jejak-lightbox";
import { JejakTimeline } from "@/components/jejak/jejak-timeline";
import { Window } from "@/components/desk/window";
import {
  JejakStatusSkeleton,
  JejakTimelineSkeleton,
} from "@/components/desk/skeleton/page-skeletons";
import { buildJejakMonths } from "@/lib/jejak";
import {
  getCategories,
  getMilestones,
  getMoments,
} from "@/lib/data/queries";
import type {
  JournalCategory,
  JournalMoment,
  Milestone,
} from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";
import { SITE_NAME } from "@/lib/site-config";

const description =
  "Kronologi milestone dan foto Journal, disusun menurut bulan dengan tanggal dan keterangan asli.";

export async function generateMetadata(): Promise<Metadata> {
  const [milestones, moments] = await Promise.all([
    getMilestones(),
    getMoments(),
  ]);
  const hasPublicContent = milestones.length > 0 || moments.length > 0;

  return {
    title: "Jejak",
    description,
    alternates: { canonical: "/jejak" },
    robots: hasPublicContent
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "website",
      title: `Jejak — ${SITE_NAME}`,
      description,
      url: "/jejak",
    },
    twitter: {
      card: "summary",
      title: `Jejak — ${SITE_NAME}`,
      description,
    },
  };
}

type JejakDataPromises = {
  milestonesPromise: Promise<Milestone[]>;
  momentsPromise: Promise<JournalMoment[]>;
  categoriesPromise: Promise<JournalCategory[]>;
};

async function JejakStatus({
  milestonesPromise,
  momentsPromise,
}: Pick<JejakDataPromises, "milestonesPromise" | "momentsPromise">) {
  const [milestones, moments] = await Promise.all([
    milestonesPromise,
    momentsPromise,
  ]);
  const allDates = [
    ...milestones.map(({ date }) => date),
    ...moments.map(({ date }) => date),
  ].sort();
  const firstDate = allDates[0];
  const lastDate = allDates[allDates.length - 1];
  const latestDate = lastDate;

  return (
    <div className="jejak-status numeric" role="status">
      <span>{milestones.length} milestones</span>
      <span aria-hidden="true">·</span>
      <span>{moments.length} foto</span>
      {firstDate && lastDate ? (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {formatDate(firstDate)}—{formatDate(lastDate)}
          </span>
        </>
      ) : null}
      {latestDate ? (
        <>
          <span aria-hidden="true">·</span>
          <span>
            diperbarui{" "}
            <time dateTime={latestDate}>{formatDate(latestDate)}</time>
          </span>
        </>
      ) : null}
    </div>
  );
}

async function JejakTimelineContent({
  milestonesPromise,
  momentsPromise,
  categoriesPromise,
}: JejakDataPromises) {
  const [milestones, moments, categories] = await Promise.all([
    milestonesPromise,
    momentsPromise,
    categoriesPromise,
  ]);
  const months = buildJejakMonths(milestones, moments);
  const timelineItems = months.map((month) => ({
    id: month.id,
    label: month.label,
    year: month.year,
    milestoneCount: month.milestones.length,
    photoCount: month.allPhotos.length,
  }));

  return (
    <>
      {months.length === 0 ? (
        <Window
          action={
            <Link className="desk-window__action-link" href="/journal">
              Baca jurnal <span aria-hidden="true">→</span>
            </Link>
          }
          className="jejak-empty-window"
          headingLevel={2}
          status="Belum ada milestone atau foto untuk ditampilkan."
          title="jejak.log (kosong)"
        >
          <p>Jejak akan tersusun setelah ada milestone atau foto yang tercatat.</p>
        </Window>
      ) : (
        <>
          <fieldset className="jejak-filter">
            <legend>Tampilkan</legend>
            <label>
              <input defaultChecked id="jejak-filter-all" name="jejak-view" type="radio" />
              <span>Semua</span>
            </label>
            <label>
              <input id="jejak-filter-milestones" name="jejak-view" type="radio" />
              <span>Milestones</span>
            </label>
            <label>
              <input id="jejak-filter-photos" name="jejak-view" type="radio" />
              <span>Foto</span>
            </label>
          </fieldset>
          <div className="jejak-layout">
            <JejakIndex items={timelineItems} />
            <JejakTimeline
              categories={categories}
              milestones={milestones}
              months={months}
            />
          </div>
        </>
      )}
      <JejakLightbox moments={moments} />
    </>
  );
}

export default function JejakPage() {
  const dataPromises: JejakDataPromises = {
    milestonesPromise: getMilestones(),
    momentsPromise: getMoments(),
    categoriesPromise: getCategories(),
  };

  return (
    <main className="site-container jejak-page" id="main">
      <header className="jejak-header">
        <p className="jejak-eyebrow numeric">Kronologi / Journal</p>
        <h1>Jejak dari waktu ke waktu.</h1>
        <p>
          Milestone dan foto dalam satu urutan bulanan. Setiap catatan tetap
          terhubung pada tanggal dan keterangan sumbernya.
        </p>
      </header>

      <Suspense fallback={<JejakStatusSkeleton />}>
        <JejakStatus
          milestonesPromise={dataPromises.milestonesPromise}
          momentsPromise={dataPromises.momentsPromise}
        />
      </Suspense>

      <div className="jejak-timeline-slot">
        <Suspense fallback={<JejakTimelineSkeleton />}>
          <JejakTimelineContent {...dataPromises} />
        </Suspense>
      </div>
    </main>
  );
}
