/**
 * Phase 10 — Wedding venue art direction & section tokens.
 * Personal / venue facts always read from weddingConfig.
 */

export const weddingVenueConfig = {
  sectionId: "wedding-venue",
  rsvpBoundaryId: "rsvp",
  assets: {
    /** Atmospheric mandap — not a photograph of P.M. Convention */
    background: "venue.background",
    goldFrame: "venue.goldTrimFrame",
    infoCard: "venue.infoCard",
    jasmineCorner: "venue.jasmineCorner",
    botanicalShadow: "blessings.botanicalShadow",
  },
  copy: {
    eyebrow: "JOIN US IN CELEBRATION",
    teluguHeading: "వివాహ వేడుక",
    englishTitle: "The Wedding Celebration",
    directions: "Get Directions",
    copyAddress: "Copy Address",
    copied: "Address copied",
    copyFailed: "Could not copy — please select the address manually",
    googleCalendar: "Add to Google Calendar",
    googleCalendarNote: "All-day entry · Sumuhurtham listed in details",
    downloadIcs: "Download Calendar Event",
    pinDisclaimer:
      "Directions use the printed venue address. The exact map pin has not been independently verified.",
    atmosphereNote:
      "Decorative mandap atmosphere — not a photograph of P.M. Convention.",
    hostsLabel: "Invited by",
    complimentsLabel: "With best compliments from",
    showRsvpNavigation: false,
    rsvpCueEn: "Kindly respond",
    rsvpCueTe: "దయచేసి ప్రతిస్పందించగలరు",
  },
} as const;

export type WeddingVenueConfig = typeof weddingVenueConfig;
