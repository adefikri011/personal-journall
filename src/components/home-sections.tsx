import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { CategoryFolderCard, MilestoneCard, PostCard } from "@/components/content-cards";
import { EmptyState } from "@/components/empty-state";
import { FileExplorerWindow } from "@/components/file-explorer-window";
import { PathLabel } from "@/components/path-label";
import { SectionHeading } from "@/components/section-heading";
import {
  getCategories,
  getCurrentFocus,
  getMilestones,
  getMoments,
  getPosts,
} from "@/lib/data/queries";
import { formatDate } from "@/lib/formatters";

export async function HomeHeroSection() {
  const allPosts = await getPosts();

  return (
    <section className="site-container grid gap-10 border-b border-line py-12 sm:py-16 md:grid-cols-12 md:items-center md:gap-8 lg:py-20">
      <div className="md:col-span-6">
        <PathLabel path={String.raw`C:\Journal\Home\Index`} />
        <p className="mb-4 text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-secondary">
          Jurnal personal
        </p>
        <h1 className="max-w-[13ch] font-editorial text-display font-bold leading-[1.03] tracking-tight text-ink">
          Simpan yang ingin dipahami, diingat, dan dibagikan.
        </h1>
        <p className="mt-5 max-w-xl text-lead text-ink-secondary">
          Ruang untuk catatan belajar, pengalaman, dan proses kecil yang layak
          dibaca kembali.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-5 font-semibold text-ink no-underline transition-colors hover:bg-brand-accent/80 motion-reduce:transition-none"
            href="/journal"
          >
            Jelajahi tulisan
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-5 font-semibold text-ink no-underline transition-colors hover:border-ink-tertiary motion-reduce:transition-none"
            href="/archive"
          >
            Buka arsip
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>

      <div className="space-y-5 md:col-span-6">
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
          <figure className="overflow-hidden rounded-xl border border-line bg-surface p-2 md:-rotate-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-muted">
              <Image
                alt="Ilustrasi catatan belajar di atas meja"
                className="object-cover"
                fill
                priority
                sizes="(max-width: 640px) 45vw, 22vw"
                src="/images/demo/catatan-kuliah.svg"
              />
            </div>
            <figcaption className="px-2 pb-1 pt-3 font-mono text-small text-ink-secondary">
              contoh-catatan-kuliah.svg
            </figcaption>
          </figure>
          <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-surface p-2 md:rotate-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-muted">
              <Image
                alt="Ilustrasi cahaya pagi di meja kerja"
                className="object-cover"
                fill
                sizes="(max-width: 640px) 45vw, 22vw"
                src="/images/demo/cahaya-pagi.svg"
              />
            </div>
            <figcaption className="px-2 pb-1 pt-3 font-mono text-small text-ink-secondary">
              contoh-cahaya-pagi.svg
            </figcaption>
          </figure>
        </div>
        <FileExplorerWindow
          emptyMessage="Belum ada tulisan untuk ditampilkan."
          limit={3}
          path={String.raw`C:\Journal\Entries`}
          posts={allPosts}
        />
      </div>
    </section>
  );
}
export async function HomeNowSection() {
  const focus = await getCurrentFocus();

  return (
    <section
      className="site-container py-14 sm:py-16"
      id="current-focus"
    >
      <div className="rounded-xl border border-line bg-brand-accent/25 p-5 sm:p-7 md:flex md:items-center md:justify-between md:gap-8">
        <div className="max-w-3xl">
          <PathLabel path={String.raw`C:\Journal\Now`} />
          <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-secondary">
            Sekarang
          </p>
          <h2 className="mt-2 font-editorial text-h2 font-bold tracking-tight text-ink">
            {focus.title}.
          </h2>
          <p className="mt-3 text-body text-ink-secondary">
            {focus.description}
          </p>
        </div>
        <p className="mt-6 shrink-0 font-mono text-small text-ink-secondary md:mt-0">
          {focus.fileName} · diperbarui {formatDate(focus.updatedAt)}
        </p>
        <Link
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-ui font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2 md:mt-0"
          href="/about#current-focus"
        >
          Lihat semua
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
export async function HomeLatestSection() {
  const latestPosts = (await getPosts()).slice(0, 3);

  return (
    <section className="site-container border-t border-line py-14 sm:py-16">
      <SectionHeading
        href="/journal"
        path={String.raw`C:\Journal\Entries\Latest`}
        title="Tulisan terbaru."
        description="Catatan yang sedang disusun menjadi bagian dari arsip."
      />
      {latestPosts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          description="Tulisan yang sudah diterbitkan akan muncul di sini."
          href="/about"
          linkLabel="Tentang Journal"
          title="Belum ada tulisan terbit."
        />
      )}
    </section>
  );
}

export async function HomeCategoriesSection() {
  const [allCategories, allPosts] = await Promise.all([
    getCategories(),
    getPosts(),
  ]);

  return (
    <section className="site-container border-t border-line py-14 sm:py-16">
      <SectionHeading
        href="/categories"
        path={String.raw`C:\Journal\Categories`}
        title="Pilih folder untuk mulai."
        description="Enam ruang untuk menjaga tulisan tetap mudah ditemukan."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {allCategories.map((category) => (
          <CategoryFolderCard
            category={category}
            count={
              allPosts.filter((post) => post.categorySlug === category.slug)
                .length
            }
            key={category.slug}
          />
        ))}
      </div>
    </section>
  );
}

export async function HomeMilestonesSection() {
  const latestMilestones = (await getMilestones()).slice(0, 3);

  return (
    <section className="site-container border-t border-line py-14 sm:py-16">
      <SectionHeading
        href="/milestones"
        path={String.raw`C:\Journal\Milestones`}
        title="Langkah yang ingin diingat."
        description="Contoh milestone untuk memvisualisasikan arsip proses dan pencapaian."
      />
      {latestMilestones.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestMilestones.map((milestone) => (
            <MilestoneCard key={milestone.id} milestone={milestone} />
          ))}
        </div>
      ) : (
        <EmptyState
          description="Milestone akan muncul di sini setelah ada yang ditambahkan."
          href="/about"
          linkLabel="Tentang Journal"
          title="Belum ada milestone."
        />
      )}
    </section>
  );
}

export async function HomeMomentsSection() {
  const latestMoments = (await getMoments()).slice(0, 4);

  return (
    <section className="site-container border-t border-line py-14 sm:py-16">
      <SectionHeading
        href="/moments"
        path={String.raw`C:\Journal\Moments`}
        title="Potongan kecil dari perjalanan."
        description="Momen contoh yang nantinya bisa diganti dengan foto dan cerita milikmu."
      />
      {latestMoments.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {latestMoments.map((moment, index) => (
          <Link
            aria-label={`Lihat momen: ${moment.title}`}
            className={`group overflow-hidden rounded-xl border border-line bg-surface text-ink no-underline ${
              index === 1 ? "sm:mt-8" : ""
            }`}
            href="/moments"
            key={moment.id}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
              <Image
                alt={moment.imageAlt}
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                src={moment.image}
              />
            </div>
            <div className="p-3 sm:p-4">
              <p className="font-mono text-eyebrow text-ink-secondary">
                {moment.fileName}
              </p>
              <p className="mt-2 line-clamp-2 text-small font-semibold text-ink">
                {moment.title}
              </p>
            </div>
          </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          description="Momen baru akan muncul setelah foto dan keterangannya ditambahkan."
          href="/about"
          linkLabel="Tentang Journal"
          title="Belum ada momen."
        />
      )}
    </section>
  );
}

export async function HomeArchiveSection() {
  const allPosts = await getPosts();
  const years = [...new Set(allPosts.map((post) => post.publishedAt.slice(0, 4)))];

  return (
    <section className="site-container border-t border-line py-14 sm:py-16">
      <div className="grid gap-6 rounded-xl border border-line bg-surface p-5 sm:p-7 md:grid-cols-12 md:items-center md:gap-8">
        <div className="md:col-span-8">
          <PathLabel path={String.raw`C:\Journal\Archive`} />
          <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-secondary">
            Arsip
          </p>
          <h2 className="mt-2 font-editorial text-h2 font-bold tracking-tight text-ink">
            Catatan, dari waktu ke waktu.
          </h2>
          <p className="mt-3 text-body text-ink-secondary">
            Telusuri tulisan berdasarkan tahun dan bulan, tanpa kehilangan
            urutan ceritanya.
          </p>
          {years.length > 0 ? (
            <p className="mt-4 font-mono text-small text-ink-secondary">
              {years.join(" · ")}
            </p>
          ) : null}
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-4 font-semibold text-ink no-underline hover:bg-brand-accent/80"
            href="/archive"
          >
            Buka arsip
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeAboutSection() {
  return (
    <section className="border-t border-line bg-surface-muted py-14 sm:py-16">
      <div className="site-container grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <PathLabel path={String.raw`C:\Journal\About`} />
          <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-secondary">
            Tentang Journal
          </p>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <h2 className="font-editorial text-h2 font-bold tracking-tight text-ink">
            Ruang untuk hal yang layak dibaca kembali.
          </h2>
          <p className="mt-4 text-body text-ink-secondary">
            Journal merawat tulisan personal, catatan belajar, dokumentasi
            kegiatan, dan pengalaman mengerjakan proyek dalam satu arsip.
          </p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2"
            href="/about"
          >
            Kenali Journal
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
