"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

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
        <p className="font-mono text-small font-semibold text-ink-secondary">
          JOURNAL · KESALAHAN
        </p>
        <h1 className="mt-4 font-editorial text-h1 font-bold tracking-tight text-ink">
          Ada yang belum berjalan.
        </h1>
        <p className="mt-4 text-body text-ink-secondary">
          Halaman ini gagal dimuat. Coba lagi, atau kembali ke beranda untuk
          melanjutkan.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-4 font-semibold text-ink hover:bg-brand-accent/80"
            onClick={() => retry()}
            type="button"
          >
            <RefreshCw aria-hidden="true" className="size-4" />
            Coba lagi
          </button>
          <Link
            className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-4 font-semibold text-ink no-underline hover:border-ink-tertiary"
            href="/"
          >
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
