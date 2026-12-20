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
import {
  moments as fixtureMoments,
  milestones as fixtureMilestones,
} from "@/lib/data/mock-data";
import { formatDate } from "@/lib/formatters";
import { IS_DEMO_MODE, SITE_NAME } from "@/lib/site-config";

const description =
  "Kronologi milestone dan foto Journal, disusun menurut bulan dengan tanggal dan keterangan asli.";

export function generateMetadata(): Metadata {
  const hasPublicContent = [...fixtureMilestones, ...fixtureMoments].some(
    (item) => !item.isDemo,
  );

  return {
    title: "Jejak",
    description,
    alternates: { canonical: "/jejak" },
    robots:
      IS_DEMO_MODE || !hasPublicContent
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      type: "website",
      title: `Jejak — ${SITE_NAME}`,
      description,
      url: "/jejak",
      images: [
        {
          url: "/images/demo/peta-proyek.svg",
          alt: "Ilustrasi folder dokumentasi Journal.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Jejak — ${SITE_NAME}`,
      description,
      images: ["/images/demo/peta-proyek.svg"],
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
  const visibleMilestones = milestones.filter(
    (milestone) => !milestone.isDemo || IS_DEMO_MODE,
  );
  const visibleMoments = moments.filter(
    (moment) => !moment.isDemo || IS_DEMO_MODE,
  );
  const allDates = [
    ...visibleMilestones.map(({ date }) => date),
    ...visibleMoments.map(({ date }) => date),
  ].sort();
  const firstDate = allDates[0];
  const lastDate = allDates[allDates.length - 1];
  const latestDate = lastDate;

  return (
    <div className="jejak-status numeric" role="status">
      <span>{visibleMilestones.length} milestones</span>
      <span aria-hidden="true">·</span>
      <span>{visibleMoments.length} foto</span>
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
  const visibleMilestones = milestones.filter(
    (milestone) => !milestone.isDemo || IS_DEMO_MODE,
  );
  const visibleMoments = moments.filter(
    (moment) => !moment.isDemo || IS_DEMO_MODE,
  );
  const months = buildJejakMonths(visibleMilestones, visibleMoments);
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
        <div className="jejak-layout">
          <JejakIndex items={timelineItems} />
          <JejakTimeline
            categories={categories}
            milestones={visibleMilestones}
            months={months}
          />
        </div>
      )}
      <JejakLightbox moments={visibleMoments} />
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

      <div className="jejak-timeline-slot">
        <Suspense fallback={<JejakTimelineSkeleton />}>
          <JejakTimelineContent {...dataPromises} />
        </Suspense>
      </div>
    </main>
  );
}
