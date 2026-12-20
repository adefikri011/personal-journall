import Link from "next/link";
import type { CSSProperties } from "react";
import { categories } from "@/lib/data/mock-data";
import { getCategoryTint } from "@/components/desk/category-tints";

const siteLinks = [
  { href: "/journal", label: "Jurnal" },
  { href: "/categories", label: "Kategori" },
  { href: "/archive", label: "Arsip" },
  { href: "/milestones", label: "Milestones" },
  { href: "/moments", label: "Moments" },
  { href: "/about", label: "Tentang" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__main">
        <div className="site-footer__identity">
          <Link
            aria-label="Journal, kembali ke beranda"
            className="site-wordmark"
            href="/"
          >
            journal.
          </Link>
          <p>
            Tempat menulis, mendokumentasikan pengalaman, dan menyimpan gagasan
            agar mudah ditemukan kembali.
          </p>
        </div>

        <div className="site-footer__links">
          <nav aria-label="Tautan situs">
            <h2>Situs</h2>
            <ul>
              {siteLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tautan bab">
            <h2>Bab</h2>
            <ul>
              {categories.map(({ name, slug }) => (
                <li key={slug}>
                  <Link href={`/categories/${slug}`}>
                    <span
                      aria-hidden="true"
                      className="site-footer__category-dot"
                      style={{
                        "--category-tint": getCategoryTint(slug),
                      } as CSSProperties}
                    />
                    <span>{name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="site-container site-footer__status">
        <p>© {new Date().getFullYear()} Journal</p>
        <Link href="#top">Kembali ke atas ↑</Link>
      </div>
    </footer>
  );
}
