import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, NotebookPen } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { PathLabel } from "@/components/path-label";
import { LoadingRegion, Skeleton } from "@/components/skeletons";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { getCurrentFocus, getMilestones } from "@/lib/data/queries";
import { formatDate } from "@/lib/formatters";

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

  return (
    <>
      <section className="grid gap-8 border-b border-line pb-14 md:grid-cols-12 md:items-start md:gap-10">
        <figure className="md:col-span-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface-muted">
            <Image
              alt="Ilustrasi placeholder, bukan potret pemilik Journal."
              className="object-cover"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 36vw"
              src="/images/demo/portrait-placeholder.svg"
            />
          </div>
          <figcaption className="mt-3 font-mono text-small text-ink-secondary">
            contoh-potret.svg · ganti dengan potret asli
          </figcaption>
        </figure>

        <div className="md:col-span-7 md:col-start-6">
          <PathLabel path={String.raw`C:\Journal\About\Story`} />
          <h2 className="font-editorial text-h2 font-bold tracking-tight text-ink">
            Menulis untuk memahami proses.
          </h2>
          <div className="mt-4 space-y-4 text-body leading-[1.8] text-ink-secondary">
            <p>
              Journal adalah ruang untuk mengumpulkan tulisan personal, catatan
              pembelajaran, dokumentasi kegiatan, dan pengalaman mengerjakan
              proyek.
            </p>
            <p>
              Halaman ini sengaja belum memuat nama, riwayat, atau tautan sosial
              yang belum kamu berikan. Ganti ilustrasi dan narasi contoh dengan
              cerita serta aset yang benar-benar ingin kamu bagikan.
            </p>
          </div>
          <Link
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2"
            href="/journal"
          >
            Baca tulisan
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="about-timeline-title"
        className="grid gap-6 border-b border-line py-14 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-4">
          <PathLabel path={String.raw`C:\Journal\About\Timeline`} />
          <h2
            className="font-editorial text-h2 font-bold tracking-tight text-ink"
            id="about-timeline-title"
          >
            Perjalanan yang tercatat.
          </h2>
          <p className="mt-3 text-body text-ink-secondary">
            Urutan ini berisi milestone contoh; ganti dengan peristiwa nyata
            sebelum situs dipublikasikan.
          </p>
        </div>
        {milestones.length > 0 ? (
          <ol className="divide-y divide-line border-t border-line md:col-span-7 md:col-start-6">
            {milestones.map((milestone) => (
              <li
                className="grid gap-2 py-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5"
                key={milestone.id}
              >
                <time
                  className="font-mono text-small text-ink-secondary"
                  dateTime={milestone.date}
                >
                  {formatDate(milestone.date)}
                </time>
                <div>
                  <p className="font-semibold text-ink">
                    {milestone.title}.
                  </p>
                  <p className="mt-1 text-small text-ink-secondary">
                    {milestone.category} · contoh
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="md:col-span-7 md:col-start-6">
            <EmptyState
              description="Perjalanan akan tercatat setelah milestone nyata ditambahkan."
              href="/milestones"
              linkLabel="Lihat milestones"
              title="Belum ada milestone."
            />
          </div>
        )}
      </section>

      <section
        aria-labelledby="about-focus-title"
        className="grid gap-6 border-b border-line py-14 md:grid-cols-12 md:gap-10"
        id="current-focus"
      >
        <div className="md:col-span-4">
          <PathLabel path={String.raw`C:\Journal\About\Now`} />
          <h2
            className="font-editorial text-h2 font-bold tracking-tight text-ink"
            id="about-focus-title"
          >
            Fokus saat ini.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-editorial text-h3 font-semibold text-ink">
            {focus.title}.
          </p>
          <p className="mt-3 text-body text-ink-secondary">
            {focus.description}
          </p>
          <p className="mt-4 font-mono text-small text-ink-secondary">
            {focus.fileName} · diperbarui {formatDate(focus.updatedAt)}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="about-links-title"
        className="grid gap-6 border-b border-line py-14 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-4">
          <PathLabel path={String.raw`C:\Journal\About\Links`} />
          <h2
            className="font-editorial text-h2 font-bold tracking-tight text-ink"
            id="about-links-title"
          >
            Tautan yang relevan.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-5">
            <NotebookPen
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-ink-secondary"
            />
            <p className="text-body text-ink-secondary">
              Tautan sosial dan proyek belum diatur. Tambahkan hanya alamat
              yang memang ingin kamu bagikan.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-title"
        className="grid gap-5 py-14 md:grid-cols-12 md:items-center md:gap-8"
        id="contact"
      >
        <div className="md:col-span-8">
          <PathLabel path={String.raw`C:\Journal\About\Contact`} />
          <h2
            className="font-editorial text-h2 font-bold tracking-tight text-ink"
            id="contact-title"
          >
            Ada hal yang ingin dibicarakan?
          </h2>
          <p className="mt-3 text-body text-ink-secondary">
            Alamat kontak bisa ditambahkan melalui `JOURNAL_CONTACT_EMAIL`.
          </p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          {CONTACT_EMAIL ? (
            <Link
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-4 font-semibold text-ink no-underline hover:bg-brand-accent/80"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              <Mail aria-hidden="true" className="size-4" />
              Hubungi saya
            </Link>
          ) : (
            <p className="rounded-md border border-line bg-surface px-4 py-3 text-small text-ink-secondary">
              Alamat email belum diatur.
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
      <div className="grid gap-8 border-b border-line pb-14 md:grid-cols-12">
        <Skeleton className="aspect-[4/5] rounded-xl md:col-span-4" />
        <div className="space-y-4 md:col-span-7 md:col-start-6">
          <Skeleton className="h-3 w-36" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="mt-5 h-11 w-36 rounded-md" />
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-12">
        <Skeleton className="h-9 w-full md:col-span-4" />
        <div className="space-y-4 md:col-span-7 md:col-start-6">
          {[0, 1, 2, 3].map((item) => (
            <Skeleton className="h-14 w-full" key={item} />
          ))}
        </div>
      </div>
    </LoadingRegion>
  );
}

export default function AboutPage() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <PageIntro
        description="Tentang ruang ini, hal-hal yang disimpan, dan fokus yang sedang dirawat."
        eyebrow="Tentang Journal"
        path={String.raw`C:\Journal\About`}
        title="Sebuah ruang untuk terus belajar."
      />
      <Suspense fallback={<AboutSkeleton />}>
        <AboutContent />
      </Suspense>
    </main>
  );
}
