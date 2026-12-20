import type { JournalMoment, Milestone } from "@/lib/data/types";
import { formatMonthYear } from "@/lib/formatters";

export type JejakMonth = {
  id: string;
  year: number;
  label: string;
  milestones: Milestone[];
  photos: JournalMoment[];
  allPhotos: JournalMoment[];
  relatedPhotos: Record<string, JournalMoment[]>;
};

export type JejakWeek = {
  startDate: string;
  endDate: string;
  photos: JournalMoment[];
  days: { date: string; photos: JournalMoment[] }[];
};

export type JejakGalleryPlan = {
  week?: JejakWeek;
  remaining: JournalMoment[];
  mode: "none" | "single" | "cluster" | "strip" | "contact-sheet";
};

function monthId(date: string) {
  return date.slice(0, 7);
}

function weekStartDate(date: string) {
  const day = new Date(`${date}T00:00:00Z`);
  const daysSinceMonday = (day.getUTCDay() + 6) % 7;
  day.setUTCDate(day.getUTCDate() - daysSinceMonday);
  return day.toISOString().slice(0, 10);
}

function addDays(date: string, amount: number) {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + amount);
  return day.toISOString().slice(0, 10);
}

function sortNewestFirst<T extends { date: string }>(items: T[]) {
  return [...items].sort((first, second) =>
    second.date.localeCompare(first.date),
  );
}

export function buildJejakMonths(
  milestones: Milestone[],
  moments: JournalMoment[],
): JejakMonth[] {
  const sortedMilestones = sortNewestFirst(milestones);
  const sortedMoments = sortNewestFirst(moments);
  const assignedPhotos = new Set<string>();
  const relatedPhotos = new Map<string, JournalMoment[]>();

  for (const milestone of sortedMilestones) {
    const sameDatePhotos = sortedMoments.filter(
      (moment) =>
        moment.date === milestone.date && !assignedPhotos.has(moment.id),
    );
    relatedPhotos.set(milestone.id, sameDatePhotos);
    for (const moment of sameDatePhotos) {
      assignedPhotos.add(moment.id);
    }
  }

  const monthMap = new Map<
    string,
    {
      milestones: Milestone[];
      allPhotos: JournalMoment[];
    }
  >();

  for (const milestone of sortedMilestones) {
    const id = monthId(milestone.date);
    const month = monthMap.get(id) ?? { milestones: [], allPhotos: [] };
    month.milestones.push(milestone);
    monthMap.set(id, month);
  }

  for (const moment of sortedMoments) {
    const id = monthId(moment.date);
    const month = monthMap.get(id) ?? { milestones: [], allPhotos: [] };
    month.allPhotos.push(moment);
    monthMap.set(id, month);
  }

  const months = [...monthMap.entries()]
    .sort(([first], [second]) => second.localeCompare(first))
    .map(([id, month]) => {
      const monthDate = `${id}-01`;
      const monthRelatedPhotos = Object.fromEntries(
        month.milestones.map((milestone) => [
          milestone.id,
          relatedPhotos.get(milestone.id) ?? [],
        ]),
      );

      return {
        id,
        year: Number(id.slice(0, 4)),
        label: formatMonthYear(monthDate),
        milestones: month.milestones,
        allPhotos: month.allPhotos,
        photos: month.allPhotos.filter(
          (moment) => !assignedPhotos.has(moment.id),
        ),
        relatedPhotos: monthRelatedPhotos,
      };
    });

  const accountedPhotoIds = [
    ...[...relatedPhotos.values()].flat().map(({ id }) => id),
    ...months.flatMap((month) => month.photos.map(({ id }) => id)),
  ];
  if (
    accountedPhotoIds.length !== sortedMoments.length ||
    new Set(accountedPhotoIds).size !== sortedMoments.length
  ) {
    throw new Error("Jejak photo grouping must render every photo exactly once.");
  }

  return months;
}

function groupPhotosByWeek(photos: JournalMoment[]) {
  const weeks = new Map<string, JournalMoment[]>();

  for (const moment of photos) {
    const startDate = weekStartDate(moment.date);
    const week = weeks.get(startDate) ?? [];
    week.push(moment);
    weeks.set(startDate, week);
  }

  return [...weeks.entries()]
    .map(([startDate, weekPhotos]) => ({
      startDate,
      photos: sortNewestFirst(weekPhotos),
    }))
    .sort(
      (first, second) =>
        second.photos.length - first.photos.length ||
        second.startDate.localeCompare(first.startDate),
    );
}

export function getJejakGalleryPlan(
  photos: JournalMoment[],
): JejakGalleryPlan {
  const sortedPhotos = sortNewestFirst(photos);
  const densestWeek = groupPhotosByWeek(sortedPhotos).find(
    (week) => week.photos.length >= 3,
  );
  const weeklyPhotoIds = new Set(densestWeek?.photos.map(({ id }) => id));
  const remaining = sortedPhotos.filter(
    (moment) => !weeklyPhotoIds.has(moment.id),
  );
  const week = densestWeek
    ? {
        startDate: densestWeek.startDate,
        endDate: addDays(densestWeek.startDate, 6),
        photos: densestWeek.photos,
        days: [...new Set(densestWeek.photos.map(({ date }) => date))]
          .sort((first, second) => second.localeCompare(first))
          .map((date) => ({
            date,
            photos: densestWeek.photos.filter((moment) => moment.date === date),
          })),
      }
    : undefined;

  const mode =
    remaining.length === 0
      ? "none"
      : remaining.length === 1
        ? "single"
        : remaining.length <= 4
          ? "cluster"
          : remaining.length <= 12
            ? "strip"
            : "contact-sheet";

  const displayedIds = [
    ...(week?.photos.map(({ id }) => id) ?? []),
    ...remaining.map(({ id }) => id),
  ];
  if (
    displayedIds.length !== sortedPhotos.length ||
    new Set(displayedIds).size !== sortedPhotos.length
  ) {
    throw new Error("Jejak gallery mode must render every unassigned photo once.");
  }

  return { week, remaining, mode };
}
