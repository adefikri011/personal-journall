import { Window } from "@/components/desk/window";
import { JejakPhotoGallery, MilestoneEntry } from "@/components/jejak/jejak-gallery";
import type { JournalCategory, Milestone } from "@/lib/data/types";
import { getJejakGalleryPlan, type JejakMonth } from "@/lib/jejak";
import { formatDate, formatLongDate } from "@/lib/formatters";

type JejakTimelineProps = {
  months: JejakMonth[];
  categories: JournalCategory[];
  milestones: Milestone[];
};

function YearMarker({ year }: { year: number }) {
  return (
    <div className="jejak-row jejak-row--year">
      <span className="jejak-row__meta numeric">{year}</span>
      <span aria-hidden="true" className="jejak-row__node">
        <span className="jejak-node jejak-node--year">{year}</span>
      </span>
      <span className="jejak-row__content" />
    </div>
  );
}

function PhotoTimelineRow({
  month,
  plan,
}: {
  month: JejakMonth;
  plan: ReturnType<typeof getJejakGalleryPlan>;
}) {
  if (!plan.week && plan.mode === "none") {
    return null;
  }

  return (
    <div className="jejak-row jejak-row--photos jejak-event--photo">
      <p className="jejak-row__meta numeric">
        {month.allPhotos.length} foto
      </p>
      <span aria-hidden="true" className="jejak-row__node">
        <span className="jejak-node jejak-node--photo" />
      </span>
      <div className="jejak-row__content">
        <JejakPhotoGallery month={month} plan={plan} />
      </div>
    </div>
  );
}

export function JejakTimeline({
  months,
  categories,
  milestones,
}: JejakTimelineProps) {
  if (months.length === 0) {
    return (
      <Window
        className="jejak-empty-window"
        title="jejak.log (kosong)"
        status="Belum ada milestone atau foto untuk ditampilkan."
      >
        <p>Jejak akan tersusun setelah ada milestone atau foto yang tercatat.</p>
      </Window>
    );
  }

  const ordinalByMilestoneId = new Map(
    [...milestones]
      .sort((first, second) => first.date.localeCompare(second.date))
      .map((milestone, index) => [
        milestone.id,
        String(index + 1).padStart(3, "0"),
      ]),
  );
  const milestoneAnchorMonthId = months.find(
    (month) => month.milestones.length > 0,
  )?.id;
  const photoAnchorMonthId = months.find(
    (month) => month.allPhotos.length > 0,
  )?.id;

  return (
    <div className="jejak-timeline">
      <span aria-hidden="true" className="jejak-timeline__spine">
        <span className="jejak-timeline__spine-fill" />
      </span>
      {months.map((month, index) => {
        const showYear = month.year !== months[index - 1]?.year;
        const galleryPlan = getJejakGalleryPlan(month.photos);
        const totalPhotoCount = month.allPhotos.length;
        const visibleDates = [
          ...month.milestones.map(({ date }) => date),
          ...month.allPhotos.map(({ date }) => date),
        ].sort();
        const firstDate = visibleDates[0];
        const lastDate = visibleDates[visibleDates.length - 1];
        const milestoneAnchor = month.id === milestoneAnchorMonthId;
        const photoAnchor = month.id === photoAnchorMonthId;

        return (
          <section
            aria-labelledby={`${month.id}-title`}
            className="jejak-month"
            key={month.id}
          >
            {showYear ? <YearMarker year={month.year} /> : null}
            <header className="jejak-row jejak-row--month">
              <p className="jejak-row__meta numeric">
                {month.milestones.length} milestone
                {month.milestones.length === 1 ? "" : "s"}
                <br />
                {totalPhotoCount} foto
              </p>
              <span aria-hidden="true" className="jejak-row__node">
                <span className="jejak-node jejak-node--month" />
              </span>
              <div className="jejak-row__content jejak-month__heading">
                {photoAnchor ? (
                  <span className="jejak-anchor" id="foto" />
                ) : null}
                <p className="jejak-path numeric">
                  jejak / {month.year} / {month.label.split(" ")[0].toLowerCase()}
                </p>
                <h2 id={month.id}>{month.label}</h2>
                {firstDate && lastDate ? (
                  <p className="jejak-month__range numeric">
                    {firstDate === lastDate
                      ? formatLongDate(firstDate)
                      : `${formatDate(firstDate)}—${formatDate(lastDate)}`}
                  </p>
                ) : null}
              </div>
            </header>

            {month.milestones.length > 0 ? (
              <ol
                className="jejak-month__entries"
                id={milestoneAnchor ? "milestones" : undefined}
              >
                {month.milestones.map((milestone) => {
                  return (
                    <MilestoneEntry
                      categories={categories}
                      key={milestone.id}
                      milestone={milestone}
                      ordinal={ordinalByMilestoneId.get(milestone.id) ?? "000"}
                      relatedPhotos={month.relatedPhotos[milestone.id] ?? []}
                    />
                  );
                })}
              </ol>
            ) : null}

            <PhotoTimelineRow month={month} plan={galleryPlan} />
          </section>
        );
      })}
    </div>
  );
}
