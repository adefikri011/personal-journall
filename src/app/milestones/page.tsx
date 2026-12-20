import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import { MilestoneCard } from "@/components/content-cards";
import { PageIntro } from "@/components/page-intro";
import {
  LoadingRegion,
  MilestoneGridSkeleton,
} from "@/components/skeletons";
import { getMilestones } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Milestones",
  description:
    "Arsip visual untuk proses, pencapaian, dan langkah yang ingin dikenang.",
  alternates: { canonical: "/milestones" },
  openGraph: {
    title: "Milestones — Journal",
    description:
      "Arsip visual untuk proses, pencapaian, dan langkah yang ingin dikenang.",
    url: "/milestones",
  },
};

async function MilestoneGrid() {
  const milestones = await getMilestones();

  if (milestones.length === 0) {
    return (
      <EmptyState
        description="Milestone akan muncul setelah ada proses atau pencapaian yang ingin disimpan."
        href="/about"
        linkLabel="Tentang Journal"
        title="Belum ada milestone."
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {milestones.map((milestone) => (
        <MilestoneCard key={milestone.id} milestone={milestone} />
      ))}
    </div>
  );
}

export default function MilestonesPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Catatan tentang proses yang selesai, hal yang dipelajari, dan langkah kecil yang ingin diingat."
        eyebrow="Proses"
        path={String.raw`C:\Journal\Milestones`}
        title="Langkah yang membentuk perjalanan."
      />
      <Suspense
        fallback={
          <LoadingRegion>
            <MilestoneGridSkeleton />
          </LoadingRegion>
        }
      >
        <MilestoneGrid />
      </Suspense>
    </main>
  );
}
