import Image from "next/image";
import type { CSSProperties } from "react";
import { Window } from "@/components/desk/window";
import type { JournalMoment, JournalCategory, Milestone } from "@/lib/data/types";
import type { JejakGalleryPlan, JejakMonth } from "@/lib/jejak";
import { formatDate, formatLongDate } from "@/lib/formatters";
import { getCategoryTint } from "@/components/desk/category-tints";

type PhotoProps = {
  moment: JournalMoment;
  imageClassName?: string;
  caption?: "full" | "metadata" | "none";
};

function PhotoImage({
  moment,
  imageClassName = "",
  caption = "full",
}: PhotoProps) {
  const isPortrait = moment.image.endsWith("jejak-portrait.svg");

  return (
    <figure className="jejak-photo-figure">
      <a
        aria-label={`Buka foto ${moment.fileName}, ${formatDate(moment.date)}`}
        className="jejak-photo-link"
        data-jejak-photo-id={moment.id}
        href={moment.image}
      >
        <span
          className={`jejak-photo-frame${isPortrait ? " jejak-photo-frame--portrait" : ""}`}
        >
          <Image
            alt={moment.imageAlt}
            className={`jejak-photo-image ${imageClassName}`.trim()}
            fill
            loading="lazy"
            sizes="(max-width: 767px) 80vw, (max-width: 1279px) 34vw, 320px"
            src={moment.image}
          />
        </span>
      </a>
      {caption !== "none" ? (
        <figcaption className="jejak-photo-caption">
          <span>{moment.fileName}</span>
          <time dateTime={moment.date}>{formatDate(moment.date)}</time>
          {caption === "full" ? <span>{moment.caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

function WeeklyWindow({ plan }: { plan: JejakGalleryPlan }) {
  const week = plan.week;
  if (!week) {
    return null;
  }

  return (
    <Window
      className="jejak-week-window"
      status={`${week.photos.length} foto · ${formatDate(week.startDate)}—${formatDate(week.endDate)}`}
      title={`foto / pekan ${formatDate(week.startDate)}`}
    >
      <ol className="jejak-week-days">
        {week.days.map(({ date, photos }) => (
          <li className="jejak-week-day" key={date}>
            <time className="jejak-week-date numeric" dateTime={date}>
              {formatLongDate(date)}
            </time>
            <div className="jejak-week-photos">
              {photos.map((moment) => (
                <PhotoImage
                  caption="metadata"
                  key={moment.id}
                  moment={moment}
                />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Window>
  );
}

function SinglePhotoWindow({ moment }: { moment: JournalMoment }) {
  return (
    <Window
      className="jejak-single-window"
      status={
        <span>
          <time dateTime={moment.date}>{formatLongDate(moment.date)}</time>
          <span aria-hidden="true"> · </span>
          {moment.caption}
        </span>
      }
      title={moment.fileName}
    >
      <PhotoImage
        caption="none"
        imageClassName="jejak-photo-image--single"
        moment={moment}
      />
    </Window>
  );
}

function PhotoCluster({ photos }: { photos: JournalMoment[] }) {
  return (
    <div className="jejak-photo-cluster">
      {photos.map((moment) => (
        <div
          className="jejak-photo-cluster__item"
          key={moment.id}
        >
          <Window
            className="jejak-cluster-window"
            headingLevel={3}
            status={
              <span>
                <time dateTime={moment.date}>{formatDate(moment.date)}</time>
                <span aria-hidden="true"> · </span>
                {moment.caption}
              </span>
            }
            title={moment.fileName}
          >
            <PhotoImage caption="none" moment={moment} />
          </Window>
        </div>
      ))}
    </div>
  );
}

function PhotoStrip({
  month,
  photos,
}: {
  month: JejakMonth;
  photos: JournalMoment[];
}) {
  return (
    <Window
      className="jejak-strip-window"
      status={`${photos.length} foto · geser untuk melihat seluruh isi`}
      title={`foto / ${month.label}`}
    >
      <div
        aria-label={`Foto bulan ${month.label}`}
        className="jejak-photo-strip"
        role="region"
        tabIndex={0}
      >
        {photos.map((moment) => (
          <div
            className={`jejak-photo-strip__item${moment.image.endsWith("jejak-portrait.svg") ? " jejak-photo-strip__item--portrait" : ""}`}
            key={moment.id}
          >
            <PhotoImage moment={moment} />
          </div>
        ))}
      </div>
    </Window>
  );
}

function ContactSheet({
  month,
  photos,
}: {
  month: JejakMonth;
  photos: JournalMoment[];
}) {
  const visiblePhotos = photos.slice(0, 12);
  const remainingPhotos = photos.slice(12);

  return (
    <Window
      className="jejak-contact-window"
      status={`${photos.length} foto · 12 foto ditampilkan lebih dulu`}
      title={`foto / ${month.label}`}
    >
      <div className="jejak-contact-grid">
        {visiblePhotos.map((moment) => (
          <PhotoImage
            caption="metadata"
            key={moment.id}
            moment={moment}
          />
        ))}
      </div>
      {remainingPhotos.length > 0 ? (
        <details className="jejak-contact-more">
          <summary>Tampilkan semua {photos.length} foto</summary>
          <div className="jejak-contact-grid">
            {remainingPhotos.map((moment) => (
              <PhotoImage
                caption="metadata"
                key={moment.id}
                moment={moment}
              />
            ))}
          </div>
        </details>
      ) : null}
    </Window>
  );
}

export function JejakPhotoGallery({
  month,
  plan,
}: {
  month: JejakMonth;
  plan: JejakGalleryPlan;
}) {
  if (!plan.week && plan.mode === "none") {
    return null;
  }

  return (
    <div className="jejak-gallery-stack">
      <WeeklyWindow plan={plan} />
      {plan.mode === "single" ? (
        <SinglePhotoWindow moment={plan.remaining[0]} />
      ) : null}
      {plan.mode === "cluster" ? (
        <PhotoCluster photos={plan.remaining} />
      ) : null}
      {plan.mode === "strip" ? (
        <PhotoStrip month={month} photos={plan.remaining} />
      ) : null}
      {plan.mode === "contact-sheet" ? (
        <ContactSheet month={month} photos={plan.remaining} />
      ) : null}
    </div>
  );
}

export function MilestoneEntry({
  milestone,
  ordinal,
  relatedPhotos,
  categories,
}: {
  milestone: Milestone;
  ordinal: string;
  relatedPhotos: JournalMoment[];
  categories: JournalCategory[];
}) {
  const category = categories.find(
    (item) => item.name === milestone.category,
  );
  const tint = category ? getCategoryTint(category.slug) : "var(--color-pine)";
  const hasRelatedImage =
    relatedPhotos.length > 0 ||
    (!milestone.isDemo && Boolean(milestone.image));

  return (
    <li className="jejak-row jejak-row--entry jejak-entry--milestone">
      <p className="jejak-row__meta numeric">
        <time dateTime={milestone.date}>{formatDate(milestone.date)}</time>
        <span className="sr-only">Entri {ordinal}</span>
      </p>
      <span aria-hidden="true" className="jejak-row__node">
        <span className="jejak-node jejak-node--milestone">
          <span className="jejak-node__fill" />
          <span>{ordinal}</span>
        </span>
      </span>
      <div className="jejak-row__content">
        <Window
          className="jejak-milestone-window"
          headingLevel={3}
          status={
            <span className="jejak-category-label">
              <span
                aria-hidden="true"
                className="jejak-category-dot"
                style={{ "--category-tint": tint } as CSSProperties}
              />
              <time dateTime={milestone.date}>{formatLongDate(milestone.date)}</time>
              <span aria-hidden="true"> · </span>
              {milestone.category}
            </span>
          }
          title={`${milestone.id}.log`}
          tint={tint}
          titleText={category ? "ink" : "pine"}
        >
          <div className="jejak-milestone-body">
            <h4>{milestone.title}</h4>
            {hasRelatedImage ? (
              <div className="jejak-associated-photos">
                {relatedPhotos.length > 0
                  ? relatedPhotos.map((moment) => (
                      <PhotoImage
                        key={moment.id}
                        moment={moment}
                      />
                    ))
                  : (
                      <figure className="jejak-milestone-image">
                        <div className="jejak-photo-frame">
                          <Image
                            alt={milestone.imageAlt}
                            className="jejak-photo-image"
                            height={800}
                            loading="lazy"
                            sizes="(max-width: 767px) 75vw, 480px"
                            src={milestone.image}
                            width={1200}
                          />
                        </div>
                        <figcaption className="jejak-photo-caption">
                          {milestone.caption}
                        </figcaption>
                      </figure>
                    )}
              </div>
            ) : null}
          </div>
        </Window>
      </div>
    </li>
  );
}
