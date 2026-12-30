"use client";

export default function AdminArticlesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      aria-labelledby="admin-articles-error-title"
      className="admin-articles-page"
    >
      <p className="admin-eyebrow">admin / tulisan</p>
      <h1 id="admin-articles-error-title">Tulisan tidak dapat dimuat.</h1>
      <p>Periksa koneksi, lalu coba muat ulang daftar tulisan.</p>
      <button className="admin-submit" onClick={reset} type="button">
        Coba lagi
      </button>
    </main>
  );
}
