import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import { MomentsGallery } from "@/components/moments-gallery";
import { PageIntro } from "@/components/page-intro";
import { LoadingRegion, MomentGridSkeleton } from "@/components/skeletons";
import { getMoments } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Moments",
  description:
    "Potongan visual dan catatan singkat dari momen yang ingin disimpan.",
  alternates: { canonical: "/moments" },
  openGraph: {
    title: "Moments — Journal",
    description:
      "Potongan visual dan catatan singkat dari momen yang ingin disimpan.",
    url: "/moments",
  },
};

async function MomentsContent() {
  const moments = await getMoments();

  if (moments.length === 0) {
    return (
      <EmptyState
        description="Foto dan cerita singkat akan muncul di sini setelah ditambahkan."
        href="/about"
        linkLabel="Tentang Journal"
        title="Belum ada momen."
      />
    );
  }

  return <MomentsGallery moments={moments} />;
}

export default function MomentsPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Potongan kecil dari hari-hari, proyek, dan pengalaman yang ingin disimpan dalam konteksnya."
        eyebrow="Visual diary"
        path={String.raw`C:\Journal\Moments`}
        title="Momen yang ingin disimpan."
      />
      <Suspense
        fallback={
          <LoadingRegion>
            <MomentGridSkeleton />
          </LoadingRegion>
        }
      >
        <MomentsContent />
      </Suspense>
    </main>
  );
}
