import Link from "next/link";

const navigation = [
  { href: "#journal", label: "Jurnal" },
  { href: "#archive", label: "Arsip" },
  { href: "#about", label: "Tentang" },
];

export default function Home() {
  return (
    <>
      <header className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-3 px-5 md:h-[72px] md:px-8 lg:px-12">
        <Link
          className="font-editorial text-2xl font-semibold tracking-tight text-ink no-underline"
          href="/"
        >
          journal.
        </Link>
        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-1 sm:gap-3">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="inline-flex min-h-11 items-center px-1.5 text-ui font-medium text-ink-secondary hover:text-ink"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main
        className="mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12"
        id="top"
      >
        <section
          aria-labelledby="home-title"
          className="grid grid-cols-1 gap-8 border-b border-line py-14 md:grid-cols-12 md:gap-6 md:py-20"
        >
          <div className="md:col-span-7">
            <p className="text-eyebrow font-medium uppercase tracking-widest text-ink-secondary">
              Catatan personal
            </p>
            <h1
              className="mt-5 max-w-3xl font-editorial text-h1 font-medium tracking-tight text-ink md:mt-6"
              id="home-title"
            >
              Catatan tentang belajar, berkarya, dan hal-hal yang ingin diingat.
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="max-w-md text-body text-ink-secondary">
              Ruang untuk catatan belajar, tulisan personal, dokumentasi
              kegiatan, serta proyek yang ingin mudah ditemukan kembali.
            </p>
            <a
              className="mt-5 inline-flex min-h-11 items-center font-medium text-link"
              href="#journal"
            >
              Jelajahi tulisan
            </a>
          </div>
        </section>

        <section
          aria-labelledby="journal-title"
          className="grid grid-cols-1 border-b border-line py-14 md:py-20"
          id="journal"
        >
          <div className="grid gap-5 md:grid-cols-12 md:gap-6">
            <p className="text-eyebrow font-medium uppercase tracking-widest text-ink-secondary md:col-span-3">
              Jurnal
            </p>
            <div className="md:col-span-9">
              <h2
                className="font-editorial text-h2 font-semibold tracking-tight text-ink"
                id="journal-title"
              >
                Tulisan terbaru
              </h2>
              <div className="mt-6 border-y border-line py-7 md:mt-8 md:py-9">
                <p className="font-editorial text-h3 text-ink">
                  Belum ada tulisan yang diterbitkan.
                </p>
                <p className="mt-3 max-w-xl text-body text-ink-secondary">
                  Tulisan yang siap dibagikan akan muncul di sini.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="archive-title"
          className="grid grid-cols-1 gap-5 border-b border-line py-14 md:grid-cols-12 md:gap-6 md:py-16"
          id="archive"
        >
          <div className="md:col-span-5">
            <p className="text-eyebrow font-medium uppercase tracking-widest text-ink-secondary">
              Arsip
            </p>
            <h2
              className="mt-4 font-editorial text-h2 font-semibold tracking-tight text-ink"
              id="archive-title"
            >
              Catatan, dari waktu ke waktu.
            </h2>
          </div>
          <p className="max-w-xl text-body text-ink-secondary md:col-span-6 md:col-start-7 md:self-end">
            Arsip tahunan akan terbentuk setelah tulisan pertama diterbitkan.
          </p>
        </section>

        <section
          aria-labelledby="about-title"
          className="grid grid-cols-1 gap-5 py-14 md:grid-cols-12 md:gap-6 md:py-20"
          id="about"
        >
          <p className="text-eyebrow font-medium uppercase tracking-widest text-ink-secondary md:col-span-3">
            Tentang Journal
          </p>
          <div className="max-w-2xl md:col-span-8 md:col-start-5">
            <h2
              className="font-editorial text-h2 font-semibold tracking-tight text-ink"
              id="about-title"
            >
              Sebuah ruang untuk menyimpan hal-hal yang layak dibaca kembali.
            </h2>
            <p className="mt-4 text-body text-ink-secondary">
              Journal mengumpulkan tulisan personal, catatan pembelajaran,
              dokumentasi kegiatan, dan pengalaman mengerjakan proyek.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8 lg:px-12">
          <Link
            className="w-fit font-editorial text-xl font-semibold tracking-tight text-ink no-underline"
            href="/"
          >
            journal.
          </Link>
          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap items-center gap-x-5 text-small text-ink-secondary">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="inline-flex min-h-11 items-center hover:text-ink"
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
    </>
  );
}
