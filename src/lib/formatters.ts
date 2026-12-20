const monthYearFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const longDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string) {
  return shortDateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function formatLongDate(value: string) {
  return longDateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function formatMonthYear(value: string) {
  return monthYearFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function getUtcYear(value: string) {
  return new Date(`${value}T00:00:00Z`).getUTCFullYear();
}

export function getUtcMonth(value: string) {
  return new Date(`${value}T00:00:00Z`).getUTCMonth();
}
