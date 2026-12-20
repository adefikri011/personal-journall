import { Folder } from "lucide-react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

const navigation = [
  { href: "#journal", label: "Jurnal" },
  { href: "#archive", label: "Arsip" },
  { href: "#about", label: "Tentang" },
];

const categories = [
  "Academic",
  "Campus & Organization",
  "Technology & Learning",
  "Projects & Experiments",
  "Personal Notes",
  "Events & Documentation",
];

function WindowTitlebar({ path }: { path: string }) {
  return (
    <div className="flex min-h-11 items-center justify-between border-b border-line bg-surface-muted px-4">
      <span className="font-mono text-small text-ink-secondary">{path}</span>
      <span aria-hidden="true" className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-ink-tertiary/60" />
        <span className="size-2 rounded-full bg-ink-tertiary/60" />
        <span className="size-2 rounded-full bg-ink-tertiary/60" />
      </span>
    </div>
  );
}

function HomeHero() {
  return (
    <section
      aria-labelledby="home-title"
      className="grid gap-10 border-b border-line py-14 sm:py-16 md:grid-cols-12 md:gap-6 md:py-20"
    >
      <div className="md:col-span-7">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-brand-accent-hover">
          Jurnal personal
        </p>
        <h1
          className="mt-5 max-w-[14ch] font-editorial text-display font-medium tracking-tight text-ink md:mt-6"
          id="home-title"
        >
          Ruang untuk belajar, berkarya, dan menyimpan yang berarti.
        </h1>
        <p className="mt-5 max-w-xl text-lead text-ink-secondary md:mt-6">
          Catatan personal, pembelajaran, kegiatan, dan proyek—dirawat sebagai
          arsip yang mudah dibaca kembali.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 text-ui font-semibold text-surface no-underline transition-colors duration-150 hover:bg-brand-accent-hover motion-reduce:transition-none"
            href="#journal"
          >
            Jelajahi tulisan
          </a>
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-surface px-5 text-ui font-semibold text-ink no-underline transition-colors duration-150 hover:bg-surface-muted motion-reduce:transition-none"
            href="#archive"
          >
            Buka arsip
          </a>
        </div>
      </div>

      <div className="md:col-span-5 md:self-center">
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <WindowTitlebar path="journal/indeks" />
          <div className="p-5 sm:p-6">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary">
              Ruang publikasi
            </p>
            <h2 className="mt-3 font-editorial text-h3 font-semibold tracking-tight text-ink">
              Menulis, mendokumentasikan, merawat gagasan.
            </h2>
            <p className="mt-3 text-body text-ink-secondary">
              Sebuah arsip personal untuk hal-hal yang ingin disimpan dan
              ditemukan kembali.
            </p>
            <div className="mt-6 grid grid-cols-2 border-t border-line pt-4">
              <div>
                <p className="text-small text-ink-tertiary">Bentuk</p>
                <p className="mt-1 text-ui font-medium text-ink">
                  Tulisan & catatan
                </p>
              </div>
              <div>
                <p className="text-small text-ink-tertiary">Fokus</p>
                <p className="mt-1 text-ui font-medium text-ink">
                  Pengalaman & belajar
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 -mt-3 ml-6 max-w-[90%] rounded-md border border-line bg-surface-muted p-4 sm:ml-10">
          <p className="font-mono text-small text-ink-tertiary">
            journal/status
          </p>
          <p className="mt-2 text-ui font-medium text-ink">
            Belum ada tulisan terbit.
          </p>
        </div>
      </div>
    </section>
  );
}

function LatestWriting() {
  return (
    <section
      aria-labelledby="journal-title"
      className="border-b border-line py-14 sm:py-16 md:py-20"
      id="journal"
    >
      <div>
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary">
          Jurnal
        </p>
        <h2
          className="mt-2 font-editorial text-h2 font-semibold tracking-tight text-ink"
          id="journal-title"
        >
          Tulisan terbaru
        </h2>
      </div>
      <div className="mt-7 grid gap-3 border-y border-line bg-surface px-5 py-6 sm:grid-cols-2 sm:items-center sm:gap-8 sm:px-6 md:mt-8 md:py-8">
        <p className="font-editorial text-h3 font-medium text-ink">
          Belum ada tulisan terbit.
        </p>
        <div>
          <p className="max-w-lg text-body text-ink-secondary">
            Tulisan yang dipublikasikan akan muncul di sini dengan ringkasan dan
            informasi bacanya.
          </p>
          <a
            className="mt-3 inline-flex min-h-11 items-center text-ui font-semibold text-link underline underline-offset-4"
            href="#about"
          >
            Tentang Journal <span aria-hidden="true" className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function CategoryDirectory() {
  return (
    <section
      aria-labelledby="categories-title"
      className="grid gap-8 border-b border-line py-14 sm:py-16 md:grid-cols-12 md:gap-6 md:py-20"
      id="categories"
    >
      <div className="md:col-span-4">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary">
          Indeks topik
        </p>
        <h2
          className="mt-3 font-editorial text-h2 font-semibold tracking-tight text-ink"
          id="categories-title"
        >
          Ruang topik yang dirawat.
        </h2>
        <p className="mt-3 max-w-sm text-body text-ink-secondary">
          Enam kelompok untuk menjaga catatan tetap mudah dijelajahi saat
          tulisan mulai terbit.
        </p>
        <a
          className="mt-6 inline-flex min-h-11 items-center justify-between gap-8 rounded-md border border-line bg-surface px-4 text-ui font-medium text-ink no-underline transition-colors duration-150 hover:bg-surface-muted motion-reduce:transition-none"
          href="#archive"
        >
          Lihat arsip
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-surface md:col-span-8">
        <WindowTitlebar path="journal/kategori" />
        <ul className="grid grid-cols-2 gap-x-3 px-4 py-2 sm:grid-cols-3 sm:gap-x-5 sm:px-5">
          {categories.map((category) => (
            <li
              className="flex min-h-16 items-center gap-2 border-b border-line py-3 sm:gap-3"
              key={category}
            >
              <Folder
                aria-hidden="true"
                className="size-5 shrink-0 text-brand-accent-hover"
                strokeWidth={1.5}
              />
              <span className="text-ui font-medium text-ink">{category}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-line bg-surface-muted px-4 py-3 text-small text-ink-secondary sm:px-5">
          Kategori mengikuti struktur editorial Journal.
        </p>
      </div>
    </section>
  );
}

function ArchiveSection() {
  return (
    <section
      aria-labelledby="archive-title"
      className="grid gap-4 border-b border-line py-12 md:grid-cols-12 md:gap-6 md:py-14"
      id="archive"
    >
      <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary md:col-span-4">
        Arsip
      </p>
      <div className="md:col-span-8 md:flex md:items-baseline md:justify-between md:gap-8">
        <h2
          className="font-editorial text-h3 font-semibold tracking-tight text-ink"
          id="archive-title"
        >
          Catatan, dari waktu ke waktu.
        </h2>
        <p className="mt-2 max-w-md text-body text-ink-secondary md:mt-0">
          Arsip tahunan akan tersedia setelah tulisan pertama diterbitkan.
        </p>
      </div>
    </section>
  );
}

function AboutJournal() {
  return (
    <section aria-labelledby="about-title" className="bg-surface-muted" id="about">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-5 py-14 sm:py-16 md:grid-cols-12 md:gap-6 md:px-8 md:py-20 lg:px-12">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary md:col-span-3">
          Tentang Journal
        </p>
        <div className="max-w-2xl md:col-span-8 md:col-start-5">
          <h2
            className="font-editorial text-h2 font-semibold tracking-tight text-ink"
            id="about-title"
          >
            Ruang untuk tulisan yang layak dibaca kembali.
          </h2>
          <p className="mt-4 text-body text-ink-secondary">
            Journal menyimpan tulisan personal, catatan pembelajaran, dokumentasi
            kegiatan, dan pengalaman mengerjakan proyek dalam satu arsip.
          </p>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-5 md:px-8 lg:px-12">
        <div>
          <Link
            aria-label="Journal, kembali ke beranda"
            className="w-fit font-editorial text-xl font-semibold tracking-tight text-ink no-underline"
            href="/"
          >
            journal.
          </Link>
          <p className="mt-1 text-small text-ink-tertiary">
            Catatan yang disimpan untuk dibaca kembali.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <nav aria-label="Navigasi footer">
            <ul className="flex items-center gap-5">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="inline-flex min-h-11 items-center text-small text-ink-secondary no-underline transition-colors duration-150 hover:text-ink motion-reduce:transition-none"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-small text-ink-tertiary">
            © Journal
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader navigation={navigation} />
      <main className="mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12">
        <HomeHero />
        <LatestWriting />
        <CategoryDirectory />
        <ArchiveSection />
      </main>
      <AboutJournal />
      <SiteFooter />
    </>
  );
}
