import { weddingConfig } from "@/config/wedding";

/** Project wedding timezone — never rely on the visitor's local TZ for wedding-day logic. */
export const WEDDING_TIMEZONE = weddingConfig.timezone;

/**
 * Format an absolute ISO instant in Asia/Kolkata.
 * Pass only strings that include an explicit offset or Z.
 */
export function formatInWeddingTimezone(
  isoInstant: string,
  options: Intl.DateTimeFormatOptions,
  locale = "en-IN",
): string {
  const date = new Date(isoInstant);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO instant: ${isoInstant}`);
  }

  return new Intl.DateTimeFormat(locale, {
    timeZone: WEDDING_TIMEZONE,
    ...options,
  }).format(date);
}

/**
 * Calendar date parts for the confirmed wedding day (YYYY-MM-DD)
 * interpreted as a civil date in Asia/Kolkata — not the browser local zone.
 */
export function getWeddingCivilDate(): {
  isoDate: string;
  year: number;
  month: number;
  day: number;
} {
  const [year, month, day] = weddingConfig.weddingDate.isoDate
    .split("-")
    .map(Number);

  return {
    isoDate: weddingConfig.weddingDate.isoDate,
    year,
    month,
    day,
  };
}
