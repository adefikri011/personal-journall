"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { JournalMoment } from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";

export function MomentsGallery({ moments }: { moments: JournalMoment[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selectedMoment, setSelectedMoment] = useState<JournalMoment | null>(
    null,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedMoment && !dialog.open) {
      dialog.showModal();
    } else if (!selectedMoment && dialog.open) {
      dialog.close();
    }
  }, [selectedMoment]);

  function closeLightbox() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelectedMoment(null);
    triggerRef.current?.focus();
  }

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {moments.map((moment, index) => (
          <figure
            className={`mb-5 break-inside-avoid overflow-hidden rounded-xl border border-line bg-surface ${
              index % 4 === 1 ? "sm:mt-8" : ""
            }`}
            key={moment.id}
          >
            <button
              aria-label={`Perbesar momen: ${moment.title}`}
              className="group block w-full text-left focus-visible:outline-offset-[-4px]"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelectedMoment(moment);
              }}
              type="button"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                <Image
                  alt={moment.imageAlt}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={moment.image}
                />
              </div>
              <figcaption className="p-4 sm:p-5">
                <p className="font-mono text-small text-ink-secondary">
                  {moment.fileName} · {formatDate(moment.date)}
                </p>
                <h2 className="mt-2 font-editorial text-h3 font-bold tracking-tight text-ink">
                  {moment.title}.
                </h2>
                <p className="mt-2 text-ui text-ink-secondary">
                  {moment.caption}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <dialog
        aria-labelledby="moment-dialog-title"
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,920px)] max-w-none overflow-auto rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/70"
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={() => {
          setSelectedMoment(null);
          triggerRef.current?.focus();
        }}
        ref={dialogRef}
      >
        {selectedMoment ? (
          <div>
            <div className="relative aspect-[4/3] max-h-[70dvh] bg-surface-muted">
              <Image
                alt={selectedMoment.imageAlt}
                className="object-contain"
                fill
                sizes="94vw"
                src={selectedMoment.image}
              />
              <button
                aria-label="Tutup foto"
                className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-surface-muted"
                onClick={closeLightbox}
                type="button"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <p className="font-mono text-small text-ink-secondary">
                {selectedMoment.fileName} · {formatDate(selectedMoment.date)}
              </p>
              <h2
                className="mt-2 font-editorial text-h2 font-bold tracking-tight text-ink"
                id="moment-dialog-title"
              >
                {selectedMoment.title}.
              </h2>
              <p className="mt-2 text-body text-ink-secondary">
                {selectedMoment.caption}
              </p>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
