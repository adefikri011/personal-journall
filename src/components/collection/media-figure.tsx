import Image from "next/image";
import type { JournalImageAsset, JournalVideoAsset } from "@/lib/data/types";
import { IS_DEMO_MODE } from "@/lib/site-config";

type MediaFigureProps = {
  media: JournalImageAsset | JournalVideoAsset;
  mode?: "preview" | "player";
  sizes?: string;
};

function isVideo(media: JournalImageAsset | JournalVideoAsset): media is JournalVideoAsset {
  return "type" in media && media.type === "video";
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

export function MediaFigure({
  media,
  mode = "preview",
  sizes = "(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 50vw, 320px",
}: MediaFigureProps) {
  if (!isVideo(media)) {
    return (
      <figure className="collection-media">
        <Image
          alt={media.alt}
          className="collection-media__image"
          height={media.height}
          sizes={sizes}
          src={media.src}
          width={media.width}
        />
        <figcaption className="sr-only">{media.caption}</figcaption>
      </figure>
    );
  }

  const poster = media.poster;

  if (mode === "player" && media.src && poster) {
    return (
      <figure className="collection-media">
        <video
          aria-label={media.caption}
          controls
          height={media.height}
          playsInline
          poster={poster.src}
          preload="none"
          width={media.width}
        >
          <source src={media.src} />
          {media.captions ? (
            <track
              default
              kind="captions"
              label={media.captions.label}
              src={media.captions.src}
              srcLang={media.captions.srcLang}
            />
          ) : null}
          <a href={media.src}>Unduh video</a>
        </video>
        <figcaption>{media.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="collection-media">
      {poster ? (
        <div className="collection-media__video-poster">
          <Image
            alt={poster.alt}
            className="collection-media__image"
            height={poster.height}
            sizes={sizes}
            src={poster.src}
            width={poster.width}
          />
          {mode === "preview" ? (
            <svg
              aria-hidden="true"
              className="collection-media__play"
              fill="none"
              focusable="false"
              viewBox="0 0 32 32"
            >
              <path
                d="M12 8.5v15l12-7.5z"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          ) : null}
          {media.isDemoDuration ? (
            <span className="collection-media__fixture-label">
              poster contoh
            </span>
          ) : null}
        </div>
      ) : (
        <div className="collection-media__empty">
          {IS_DEMO_MODE ? "poster belum ada" : "Media video tidak dapat ditampilkan."}
        </div>
      )}
      <figcaption>
        {media.isDemoDuration ? "durasi contoh " : ""}
        {media.durationSeconds !== undefined
          ? formatDuration(media.durationSeconds)
          : "durasi belum dicatat"}
        {" · "}
        {media.caption}
      </figcaption>
    </figure>
  );
}
