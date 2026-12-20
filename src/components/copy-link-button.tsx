"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyLinkButton({ url }: { url: string }) {
  const [status, setStatus] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Tautan berhasil disalin.");
    } catch {
      setStatus("Tautan tidak bisa disalin otomatis. Salin alamat dari bilah URL.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-ui font-semibold text-ink hover:bg-surface-muted"
        onClick={copyLink}
        type="button"
      >
        {status === "Tautan berhasil disalin." ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
        Salin tautan
      </button>
      <span aria-live="polite" className="text-small text-ink-secondary">
        {status}
      </span>
    </div>
  );
}
