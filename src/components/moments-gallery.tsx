"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { JournalMoment } from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";

export function MomentsGallery({ moments }: { moments: JournalMoment[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [selectedMoment, setSelectedMoment] = useState<JournalMoment | null>(
    null,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedMoment && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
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
      <div className="moment-sheet">
        {moments.map((moment, index) => (
          <figure key={moment.id}>
            <button
              aria-label={`Buka foto: ${moment.title}`}
              className="block w-full text-left"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelectedMoment(moment);
              }}
              type="button"
            >
              <Image
                alt={moment.imageAlt}
                className="moment-sheet__photo"
                height={900}
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
                src={moment.image}
                width={1200}
              />
              <span className="moment-sheet__caption block">
                <span className="moment-sheet__number">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {formatDate(moment.date)}
                </span>
                <span className="mt-1 block font-medium">{moment.title}.</span>
                <span className="mt-1 block text-ui text-ink-secondary">
                  {moment.caption}
                </span>
              </span>
            </button>
          </figure>
        ))}
      </div>

      <dialog
        aria-labelledby="moment-dialog-title"
        className="moment-lightbox"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        onClose={() => {
          setSelectedMoment(null);
          triggerRef.current?.focus();
        }}
        ref={dialogRef}
      >
        {selectedMoment ? (
          <figure>
            <div className="moment-lightbox__image">
              <Image
                alt={selectedMoment.imageAlt}
                className="object-contain"
                fill
                sizes="94vw"
                src={selectedMoment.image}
              />
              <button
                aria-label="Tutup foto"
                className="moment-lightbox__close"
                onClick={closeLightbox}
                ref={closeRef}
                type="button"
              >
                <X aria-hidden="true" size={20} strokeWidth={1.7} />
              </button>
            </div>
            <figcaption className="p-5">
              <p className="moment-sheet__number">
                {formatDate(selectedMoment.date)}
              </p>
              <h2
                className="mt-2 font-editorial text-h2 font-semibold text-ink"
                id="moment-dialog-title"
              >
                {selectedMoment.title}.
              </h2>
              <p className="mt-2 text-ui text-ink-secondary">
                {selectedMoment.caption}
              </p>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
