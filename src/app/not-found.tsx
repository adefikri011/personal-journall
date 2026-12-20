import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { PathLabel } from "@/components/path-label";

export default function NotFound() {
  return (
    <main className="site-container flex min-h-[68vh] items-center py-16">
      <div className="max-w-2xl">
        <PathLabel path={String.raw`C:\Journal\404`} />
        <p className="font-mono text-small font-semibold text-ink-secondary">
          404 · BERKAS TIDAK DITEMUKAN
        </p>
        <h1 className="mt-4 font-editorial text-display font-bold tracking-tight text-ink">
          Halaman ini belum ada.
        </h1>
        <p className="mt-5 max-w-xl text-lead text-ink-secondary">
          Mungkin alamatnya berubah, atau file yang kamu cari memang belum
          disimpan di Journal.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-4 font-semibold text-ink no-underline hover:bg-brand-accent/80"
            href="/"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Kembali ke beranda
          </Link>
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 font-semibold text-ink no-underline hover:border-ink-tertiary"
            href="/journal"
          >
            <Search aria-hidden="true" className="size-4" />
            Jelajahi jurnal
          </Link>
        </div>
      </div>
    </main>
  );
}
