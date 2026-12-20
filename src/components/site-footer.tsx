import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { categories } from "@/lib/data/mock-data";

const siteLinks = [
  { href: "/", label: "Beranda" },
  { href: "/journal", label: "Jurnal" },
  { href: "/archive", label: "Arsip" },
  { href: "/about", label: "Tentang" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="site-container grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <Link
            aria-label="Journal, kembali ke beranda"
            className="font-editorial text-2xl font-bold tracking-tight text-ink no-underline"
            href="/"
          >
            journal.
          </Link>
          <p className="mt-3 max-w-xs text-body text-ink-secondary">
            Ruang untuk menulis, mendokumentasikan pengalaman, dan menyimpan
            gagasan.
          </p>
          <p className="mt-6 font-mono text-small text-ink-secondary">
            © Journal
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 md:col-span-7 md:col-start-6">
          <nav aria-label="Tautan situs">
            <h2 className="text-ui font-semibold text-ink">Situs</h2>
            <ul className="mt-3 space-y-2">
              {siteLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    className="inline-flex min-h-8 items-center text-ui text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tautan kategori">
            <h2 className="text-ui font-semibold text-ink">Kategori</h2>
            <ul className="mt-3 space-y-2">
              {categories.map(({ name, slug }) => (
                <li key={slug}>
                  <Link
                    className="inline-flex min-h-8 items-center text-ui text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                    href={`/categories/${slug}`}
                  >
                    {name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  className="inline-flex min-h-8 items-center text-ui font-medium text-ink underline underline-offset-4"
                  href="/categories"
                >
                  Semua kategori
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-ui font-semibold text-ink">Sosial</h2>
            <p className="mt-3 text-ui text-ink-secondary">
              Tautan sosial belum ditambahkan.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-ui font-medium text-ink underline underline-offset-4"
              href="#top"
            >
              Kembali ke atas
              <ArrowUp aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
