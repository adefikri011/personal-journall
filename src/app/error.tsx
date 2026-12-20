"use client";

import { useEffect } from "react";
import Link from "next/link";

type RouteError = Error & { digest?: string };

export default function ErrorPage({
  error,
  retry,
}: {
  error: RouteError;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Journal route rendering failed.", {
      digest: error.digest,
    });
  }, [error]);

  return (
    <main className="site-container flex min-h-[68vh] items-center py-16">
      <div className="max-w-xl">
        <p className="numeric text-small text-ink-secondary">
          JOURNAL · KESALAHAN
        </p>
        <h1 className="mt-4 font-editorial text-h1 font-semibold tracking-tight text-ink">
          Ada yang belum berjalan.
        </h1>
        <p className="mt-4 text-body text-ink-secondary">
          Halaman ini gagal dimuat. Coba lagi, atau kembali ke beranda untuk
          melanjutkan.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            className="action-primary"
            onClick={() => retry()}
            type="button"
          >
            Coba lagi
          </button>
          <Link
            className="action-text"
            href="/"
          >
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
