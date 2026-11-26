/**
 * Independent living-layer anchors for the closed-door temple entrance.
 * Baked ornaments remain on the architecture plates; these overlays add
 * purposeful motion that is not a single full-scene zoom.
 */

export type LivingOverlayId =
  | "toran"
  | "jasmineLeft"
  | "jasmineRight"
  | "marigoldAccent"
  | "bananaLeft"
  | "bananaRight"
  | "curtainLeft"
  | "curtainRight"
  | "bellLeft"
  | "bellRight"
  | "muggu"
  | "lightBreath";

export const livingEntranceAssets = {
  toran: "rituals.toran",
  garlandDisplay: "entrance.toranGarland",
  jasmineCorner: "venue.jasmineCorner",
  bananaBorder: "entrance.bananaBorder",
  curtains: "entrance.curtains",
  bells: "rituals.bellChandelier",
  tasselGarlands: "rsvp.tasselGarlands",
} as const;

/** Normalized placement (0–1) relative to the entrance stage. */
export const livingEntranceLayout = {
  toran: {
    left: 0.18,
    top: 0.105,
    width: 0.64,
    opacity: 0.55,
    blend: "soft-light" as const,
  },
  jasmineLeft: {
    left: -0.02,
    top: 0.12,
    width: 0.28,
    opacity: 0.42,
    blend: "soft-light" as const,
  },
  jasmineRight: {
    left: 0.74,
    top: 0.12,
    width: 0.28,
    opacity: 0.42,
    blend: "soft-light" as const,
    flip: true,
  },
  marigoldAccent: {
    left: 0.22,
    top: 0.08,
    width: 0.56,
    opacity: 0.38,
    blend: "soft-light" as const,
  },
  bananaLeft: {
    left: -0.08,
    top: 0.28,
    width: 0.34,
    opacity: 0.48,
    blend: "multiply" as const,
  },
  bananaRight: {
    left: 0.74,
    top: 0.28,
    width: 0.34,
    opacity: 0.48,
    blend: "multiply" as const,
    flip: true,
  },
  curtainLeft: {
    left: 0.02,
    top: 0.08,
    width: 0.34,
    height: 0.72,
    opacity: 0.28,
    blend: "multiply" as const,
    objectPosition: "12% 0%",
  },
  curtainRight: {
    left: 0.64,
    top: 0.08,
    width: 0.34,
    height: 0.72,
    opacity: 0.28,
    blend: "multiply" as const,
    objectPosition: "88% 0%",
    flip: true,
  },
  bellLeft: {
    left: 0.14,
    top: 0.15,
    width: 0.11,
    opacity: 0.72,
  },
  bellRight: {
    left: 0.75,
    top: 0.15,
    width: 0.11,
    opacity: 0.72,
  },
  muggu: {
    left: 0.5,
    top: 0.78,
    width: 0.42,
  },
} as const;

export const livingEntranceMotion = {
  /** Idle dolly breath while doors remain closed */
  idleCamera: {
    scale: 1.016,
    yPercent: -0.35,
    durationSec: 5.2,
  },
  /** Fade living overlays once doors begin opening */
  fadeOnOpen: true,
} as const;
