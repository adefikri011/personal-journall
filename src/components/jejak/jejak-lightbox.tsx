"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { JournalMoment } from "@/lib/data/types";
import { formatDate, formatLongDate } from "@/lib/formatters";

type JejakLightboxProps = {
  moments: JournalMoment[];
};

function sortMonthPhotos(moments: JournalMoment[]) {
  return [...moments].sort(
    (first, second) =>
      second.date.localeCompare(first.date) ||
      first.fileName.localeCompare(second.fileName),
  );
}

export function JejakLightbox({ moments }: JejakLightboxProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const activeMoment = moments.find((moment) => moment.id === activeId);
  const monthPhotos = activeMoment
    ? sortMonthPhotos(
        moments.filter((moment) => moment.date.slice(0, 7) === activeMoment.date.slice(0, 7)),
      )
    : [];
  const activeIndex = monthPhotos.findIndex((moment) => moment.id === activeId);
  const previous = activeIndex > 0 ? monthPhotos[activeIndex - 1] : undefined;
  const next =
    activeIndex >= 0 && activeIndex < monthPhotos.length - 1
      ? monthPhotos[activeIndex + 1]
      : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (activeId && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!activeId && dialog.open) {
      dialog.close();
    }
  }, [activeId]);

  useEffect(() => {
    if (!activeId) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeId]);

  useEffect(() => {
    function handlePhotoClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest<HTMLAnchorElement>(
        "[data-jejak-photo-id]",
      );
      const photoId = link?.dataset.jejakPhotoId;
      if (!link || !photoId || !moments.some((moment) => moment.id === photoId)) {
        return;
      }

      event.preventDefault();
      triggerRef.current = link;
      setActiveId(photoId);
    }

    document.addEventListener("click", handlePhotoClick);
    return () => document.removeEventListener("click", handlePhotoClick);
  }, [moments]);

  function closeLightbox() {
    setActiveId(null);
  }

  function moveTo(photo: JournalMoment | undefined) {
    if (photo) {
      setActiveId(photo.id);
    }
  }

  return (
    <dialog
      aria-label="Pratinjau foto"
      className="jejak-lightbox"
      onCancel={(event) => {
        event.preventDefault();
        closeLightbox();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          closeLightbox();
        }
      }}
      onClose={() => {
        setActiveId(null);
        triggerRef.current?.focus();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          moveTo(previous);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          moveTo(next);
        }
      }}
      ref={dialogRef}
    >
      {activeMoment ? (
        <>
          <header className="jejak-lightbox__header">
            <p className="numeric">
              {activeMoment.fileName} · {formatDate(activeMoment.date)}
            </p>
            <button
              aria-label="Tutup pratinjau foto"
              className="jejak-lightbox__close"
              onClick={closeLightbox}
              ref={closeButtonRef}
              type="button"
            >
              Tutup
            </button>
          </header>
          <div className="jejak-lightbox__image">
            <Image
              alt={activeMoment.imageAlt}
              className="jejak-lightbox__photo"
              fill
              sizes="(max-width: 767px) 100vw, 90vw"
              src={activeMoment.image}
            />
          </div>
          <div className="jejak-lightbox__caption">
            <div>
              <h2>{activeMoment.title}</h2>
              <p>{activeMoment.caption}</p>
              <time dateTime={activeMoment.date}>
                {formatLongDate(activeMoment.date)}
              </time>
            </div>
            <p aria-live="polite" className="numeric">
              {activeIndex + 1} / {monthPhotos.length} foto bulan yang sama
            </p>
          </div>
          <nav aria-label="Navigasi foto" className="jejak-lightbox__navigation">
            <button
              disabled={!previous}
              onClick={() => moveTo(previous)}
              type="button"
            >
              Foto sebelumnya
            </button>
            <button
              disabled={!next}
              onClick={() => moveTo(next)}
              type="button"
            >
              Foto berikutnya
            </button>
          </nav>
          {activeMoment.isDemo ? (
            <p className="jejak-lightbox__fixture">
              Fixture lokal untuk pengujian tampilan.
            </p>
          ) : null}
        </>
      ) : null}
    </dialog>
  );
}
