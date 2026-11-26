import { weddingConfig } from "@/config/wedding";

/**
 * Legacy day-start fallback (unused once muhurtham is confirmed).
 * Kept for tests that assert preference order.
 */
export const WEDDING_DAY_START_UTC = "2026-12-03T18:30:00.000Z";

/** Confirmed Sumuhurtham UTC equivalent of 2026-12-04T08:30:00+05:30 */
export const CEREMONY_START_UTC = "2026-12-04T03:00:00.000Z";

export type CountdownPhase = "before" | "wedding-day" | "after";

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
};

export type WeddingDateParts = {
  isoDate: string;
  monthEn: string;
  dayNum: string;
  weekdayEn: string;
  year: string;
  displayEn: string;
  timezone: string;
};

const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
] as const;

/**
 * Countdown target: confirmed muhurtham / weddingDateISO.
 * Falls back to wedding-day start only if both are unset.
 */
export function getCountdownTargetMs(): number {
  const muhurtham = weddingConfig.muhurtham.startsAt;
  if (muhurtham) {
    const t = Date.parse(muhurtham);
    if (!Number.isNaN(t)) return t;
  }
  const absolute = weddingConfig.weddingDateISO;
  if (absolute) {
    const t = Date.parse(absolute);
    if (!Number.isNaN(t)) return t;
  }
  return Date.parse(WEDDING_DAY_START_UTC);
}

/** Exclusive end of wedding calendar day in Asia/Kolkata (start of Dec 5 IST). */
export function getWeddingDayEndMs(): number {
  return Date.parse("2026-12-04T18:30:00.000Z");
}

export function getWeddingDateParts(): WeddingDateParts {
  const { isoDate, weekdayEn, displayEn } = weddingConfig.weddingDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  const monthEn = MONTHS[(m ?? 1) - 1] ?? "DECEMBER";
  return {
    isoDate,
    monthEn,
    dayNum: String(d ?? 4).padStart(2, "0"),
    weekdayEn: weekdayEn.toUpperCase(),
    year: String(y ?? 2026),
    displayEn,
    timezone: weddingConfig.timezone,
  };
}

export function coupleDisplayNames(): string {
  const { groom, bride } = weddingConfig.couple;
  return `${groom.firstName.en} & ${bride.firstName.en}`;
}

export function getCountdownPhase(nowMs: number): CountdownPhase {
  const start = getCountdownTargetMs();
  const end = getWeddingDayEndMs();
  if (nowMs < start) return "before";
  if (nowMs < end) return "wedding-day";
  return "after";
}

export function getCountdownParts(nowMs: number): CountdownParts {
  const target = getCountdownTargetMs();
  const totalMs = Math.max(0, target - nowMs);
  const totalSec = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, totalMs };
}

export function pad2(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}

/** Ceremony start as compact UTC for ICS / Google (YYYYMMDDTHHMMSSZ). */
export function ceremonyStartUtcCompact(): string | null {
  const iso = weddingConfig.muhurtham.startsAt ?? weddingConfig.weddingDateISO;
  if (!iso) return null;
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return null;
  return new Date(ms)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}
