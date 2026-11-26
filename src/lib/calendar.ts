import {
  ceremonyStartUtcCompact,
  coupleDisplayNames,
  getWeddingDateParts,
} from "@/lib/wedding-date";
import { weddingConfig } from "@/config/wedding";

function icsEscape(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function foldLine(line: string): string {
  if (line.length <= 75) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 75));
  rest = rest.slice(75);
  while (rest.length) {
    parts.push(` ${rest.slice(0, 74)}`);
    rest = rest.slice(74);
  }
  return parts.join("\r\n");
}

export function buildWeddingEventTitle(): string {
  return `${coupleDisplayNames()} — Wedding Ceremony`;
}

export function buildWeddingLocation(): string | null {
  const v = weddingConfig.venue;
  if (v.address?.trim()) {
    return v.address.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
  }
  if (v.name && v.city) return `${v.name}, ${v.city}`;
  return v.name;
}

export function buildWeddingEventDescription(): string {
  const m = weddingConfig.muhurtham;
  const lunch = weddingConfig.lunch;
  const lines = [
    `Join us for the wedding of ${coupleDisplayNames()}.`,
    m.timeDisplayEn ? `Sumuhurtham: ${m.timeDisplayEn}.` : null,
    m.lagnam?.en ? `${m.lagnam.en}.` : null,
    m.nakshatram?.en ? `${m.nakshatram.en}.` : null,
    lunch?.detailEn ?? null,
    m.endsAt ? null : "Ceremony end time to be shared separately.",
  ].filter(Boolean);
  return lines.join(" ");
}

/**
 * Timed ICS with confirmed DTSTART only.
 * No invented DTEND / duration when ceremony end is unknown.
 */
export function buildWeddingIcs(now = new Date()): string {
  const parts = getWeddingDateParts();
  const stamp = now
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
  const uid = `wedding-${parts.isoDate}@goutham-madhuri`;
  const title = icsEscape(buildWeddingEventTitle());
  const description = icsEscape(buildWeddingEventDescription());
  const location = buildWeddingLocation();
  const startUtc = ceremonyStartUtcCompact();

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Goutham Madhuri Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
  ];

  if (startUtc) {
    lines.push(`DTSTART:${startUtc}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${parts.isoDate.replace(/-/g, "")}`);
    lines.push(`DTEND;VALUE=DATE:${parts.year}1205`);
  }

  lines.push(`SUMMARY:${title}`, `DESCRIPTION:${description}`);
  if (location) lines.push(`LOCATION:${icsEscape(location)}`);
  lines.push("END:VEVENT", "END:VCALENDAR");

  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

/**
 * Google Calendar URL.
 * When ceremony end is unknown, use an explicitly labeled all-day template
 * with muhurtham details in the description (no invented duration).
 */
export function buildGoogleCalendarUrl(): string {
  const parts = getWeddingDateParts();
  const dates = `${parts.isoDate.replace(/-/g, "")}/${parts.year}1205`;
  const details = [
    buildWeddingEventDescription(),
    "Google Calendar entry is all-day because the ceremony end time is not confirmed; see Sumuhurtham in the details.",
  ].join(" ");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: buildWeddingEventTitle(),
    dates,
    details,
  });
  const location = buildWeddingLocation();
  if (location) params.set("location", location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWeddingIcs(filename = "goutham-madhuri-wedding.ics") {
  if (typeof window === "undefined") return;
  const blob = new Blob([buildWeddingIcs()], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
