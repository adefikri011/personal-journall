import Link from "next/link";

const navigation = [
  { href: "#journal", label: "Jurnal" },
  { href: "#archive", label: "Arsip" },
  { href: "#about", label: "Tentang" },
];

function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex min-h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-5 md:h-[72px] md:px-8 lg:px-12">
        <Link
          aria-label="Journal, beranda"
          className="font-editorial text-2xl font-semibold tracking-tight text-ink no-underline"
          href="/"
        >
          journal.
        </Link>
        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-3 sm:gap-5 md:gap-7">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="inline-flex min-h-11 items-center text-ui font-medium text-ink-secondary no-underline transition-colors duration-150 hover:text-ink motion-reduce:transition-none"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function HomeHero() {
  return (
    <section
      aria-labelledby="home-title"
      className="grid gap-8 border-b border-line py-16 sm:py-20 md:grid-cols-12 md:gap-6 md:py-24"
    >
      <div className="md:col-span-8">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-brand-accent-hover">
          Jurnal personal
        </p>
        <h1
          className="mt-5 max-w-[760px] font-editorial text-display font-medium tracking-tight text-ink md:mt-6"
          id="home-title"
        >
          Mencatat hal yang dipelajari, dialami, dan ingin diingat.
        </h1>
      </div>
      <div className="md:col-span-4 md:self-end md:pb-1">
        <p className="max-w-sm text-lead text-ink-secondary">
          Tulisan personal dan dokumentasi perjalanan, disimpan agar mudah
          dibaca kembali.
        </p>
        <a
          className="mt-6 inline-flex min-h-11 items-center gap-3 bg-ink px-5 text-ui font-semibold text-surface no-underline transition-colors duration-150 hover:bg-brand-accent-hover focus-visible:outline-offset-4 motion-reduce:transition-none"
          href="#journal"
        >
          Lihat tulisan
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

function LatestWriting() {
  return (
    <section
      aria-labelledby="journal-title"
      className="grid gap-6 border-b border-line py-16 md:grid-cols-12 md:gap-6 md:py-20"
      id="journal"
    >
      <div className="md:col-span-3">
        <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary">
          Jurnal
        </p>
      </div>
      <div className="md:col-span-9">
        <h2
          className="font-editorial text-h2 font-semibold tracking-tight text-ink"
          id="journal-title"
        >
          Tulisan terbaru
        </h2>
        <div className="mt-7 grid gap-3 border-y border-line py-7 sm:grid-cols-2 sm:items-center sm:gap-8 md:mt-8 md:py-9">
          <p className="font-editorial text-h3 font-medium text-ink">
            Belum ada tulisan.
          </p>
          <p className="max-w-lg text-body text-ink-secondary">
            Tulisan yang sudah diterbitkan akan tersusun di sini, siap dibaca
            kapan saja.
          </p>
        </div>
      </div>
    </section>
  );
}

function ArchiveSection() {
  return (
    <section
      aria-labelledby="archive-title"
      className="grid gap-5 border-b border-line py-12 md:grid-cols-12 md:gap-6 md:py-14"
      id="archive"
    >
      <p className="text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-tertiary md:col-span-3">
        Arsip
      </p>
      <div className="md:col-span-9 md:flex md:items-baseline md:justify-between md:gap-8">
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
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-5 py-16 md:grid-cols-12 md:gap-6 md:px-8 md:py-20 lg:px-12">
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
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-5 md:px-8 lg:px-12">
        <Link
          aria-label="Journal, kembali ke beranda"
          className="w-fit font-editorial text-xl font-semibold tracking-tight text-ink no-underline"
          href="/"
        >
          journal.
        </Link>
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
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12">
        <HomeHero />
        <LatestWriting />
        <ArchiveSection />
      </main>
      <AboutJournal />
      <SiteFooter />
    </>
  );
}
