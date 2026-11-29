import { locale } from "@/i18n";
import type { CareerEntry } from "@/types";

const toDate = (date: string) => {
  const [year = 0, month = 1, day = 1] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export function formatPeriod(entry: CareerEntry, since: (year: string) => string): string {
  if (entry.end && entry.start.length > 4) {
    // Node and browsers use different thin spaces around the dash, which breaks hydration.
    return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" })
      .formatRange(toDate(entry.start), toDate(entry.end))
      .replace(/\s/g, " ");
  }
  return entry.end ? `${entry.start}–${entry.end}` : since(entry.start);
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat(locale, { notation: "compact" }).format(value).replace(/\s/g, " ");
}
