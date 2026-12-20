import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { MilestoneTable } from "@/components/milestone-table";
import { PageIntro } from "@/components/page-intro";
import { LoadingRegion, Skeleton } from "@/components/skeletons";
import { getCurrentFocus, getMilestones } from "@/lib/data/queries";
import { formatDate } from "@/lib/formatters";
import { CONTACT_EMAIL, IS_DEMO_MODE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Kenali Journal, ruang personal untuk menulis, mendokumentasikan pengalaman, dan merawat gagasan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Tentang Journal",
    description:
      "Kenali Journal, ruang personal untuk menulis, mendokumentasikan pengalaman, dan merawat gagasan.",
    url: "/about",
  },
};

async function AboutContent() {
  const [focus, milestones] = await Promise.all([
    getCurrentFocus(),
    getMilestones(),
  ]);
  const visibleMilestones = milestones.filter(
    (milestone) => !milestone.isDemo || IS_DEMO_MODE,
  );

  return (
    <>
      <section className="grid gap-8 border-t border-line py-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <p className="section-eyebrow">01 / Cerita</p>
          <h2 className="font-editorial text-h2 font-semibold tracking-tight text-ink">
            Ruang untuk memahami proses.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-editorial text-lead leading-relaxed text-ink">
            Journal mengumpulkan tulisan personal, catatan pembelajaran,
            dokumentasi kegiatan, dan pengalaman mengerjakan proyek.
          </p>
          <p className="mt-4 text-ui leading-relaxed text-ink-secondary">
            Nama, potret, dan riwayat pribadi belum ditambahkan. Bagian ini
            sengaja tidak memakai identitas atau cerita pengganti.
          </p>
          <p className="mt-6">
            <Link
              className="action-text"
              href="/journal"
            >
              Baca tulisan
            </Link>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="about-focus-title"
        className="grid gap-8 border-t border-line py-8 md:grid-cols-12 md:gap-10"
        id="current-focus"
      >
        <div className="md:col-span-4">
          <p className="section-eyebrow">02 / Sekarang</p>
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink"
            id="about-focus-title"
          >
            Fokus saat ini.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-editorial text-h3 font-medium text-ink">
            {focus.title}.
          </p>
          <p className="mt-3 text-ui leading-relaxed text-ink-secondary">
            {focus.description}
          </p>
          <p className="numeric mt-4 text-small text-ink-secondary">
            Diperbarui {formatDate(focus.updatedAt)}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="about-timeline-title"
        className="border-t border-line py-8"
      >
        <div className="mb-5 grid gap-4 md:grid-cols-12 md:gap-10">
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink md:col-span-4"
            id="about-timeline-title"
          >
            Perjalanan yang tercatat.
          </h2>
          <p className="text-ui leading-relaxed text-ink-secondary md:col-span-7 md:col-start-6">
            {visibleMilestones.some((milestone) => milestone.isDemo)
              ? "Contoh milestone ditandai sebagai fixture lokal."
              : "Catatan yang ditampilkan berasal dari data milestone yang tersedia."}
          </p>
        </div>
        {visibleMilestones.length > 0 ? (
          <MilestoneTable milestones={visibleMilestones} />
        ) : (
          <p className="text-ui text-ink-secondary">
            Belum ada milestone untuk ditampilkan.
          </p>
        )}
      </section>

      <section
        aria-labelledby="about-links-title"
        className="grid gap-8 border-t border-line py-8 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-4">
          <p className="section-eyebrow">03 / Tautan</p>
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink"
            id="about-links-title"
          >
            Jejak lain.
          </h2>
        </div>
        <p className="text-ui leading-relaxed text-ink-secondary md:col-span-7 md:col-start-6">
          Tautan proyek dan media sosial belum ditambahkan. Hanya tautan yang
          benar-benar ingin dibagikan yang akan ditampilkan di sini.
        </p>
      </section>

      <section
        aria-labelledby="contact-title"
        className="grid gap-5 border-t border-line py-8 md:grid-cols-12 md:items-center md:gap-10"
        id="contact"
      >
        <div className="md:col-span-8">
          <p className="section-eyebrow">04 / Kontak</p>
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink"
            id="contact-title"
          >
            Ada hal yang ingin dibicarakan?
          </h2>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          {CONTACT_EMAIL ? (
            <Link
              className="action-primary"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              Hubungi saya
            </Link>
          ) : (
            <p className="text-ui text-ink-secondary">
              Alamat email belum disediakan.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

function AboutSkeleton() {
  return (
    <LoadingRegion>
      {[0, 1, 2, 3].map((section) => (
        <div className="grid gap-6 border-t border-line py-8 md:grid-cols-12" key={section}>
          <Skeleton className="h-8 w-3/4 md:col-span-4" />
          <div className="space-y-3 md:col-span-7 md:col-start-6">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </LoadingRegion>
  );
}

export default function AboutPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <div>
        <PageIntro
          description="Tentang ruang ini, hal-hal yang disimpan, dan fokus yang sedang dirawat."
          eyebrow="Tentang Journal"
          title="Sebuah ruang untuk terus belajar."
        />
      </div>
      <Suspense fallback={<AboutSkeleton />}>
        <AboutContent />
      </Suspense>
    </main>
  );
}
