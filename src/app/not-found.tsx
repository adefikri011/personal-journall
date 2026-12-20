import Link from "next/link";

export default function NotFound() {
  return (
    <main className="site-container flex min-h-[68vh] items-center py-16">
      <div className="max-w-2xl">
        <p className="numeric text-small text-ink-secondary">
          404 / HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="mt-4 font-editorial text-display font-semibold tracking-tight text-ink">
          Halaman ini belum ada.
        </h1>
        <p className="mt-5 max-w-xl font-editorial text-lead text-ink-secondary">
          Mungkin alamatnya berubah, atau tulisan yang dicari belum disimpan di
          Journal.
        </p>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
          <Link className="action-primary" href="/">
            Kembali ke beranda
          </Link>
          <Link className="action-text" href="/journal">
            Buka jurnal
          </Link>
        </div>
      </div>
    </main>
  );
}
