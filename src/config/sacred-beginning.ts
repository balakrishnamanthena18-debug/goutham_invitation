/**
 * Phase 08 — Sacred Beginning art direction & copy.
 *
 * Primary plate `rituals.mandapLamps` already bakes Mandap architecture,
 * marigold/jasmine garlands, brass deepams with flames, and small kalasam-
 * style pots with coconut/mango-leaf accents. Do not stack duplicate décor.
 */

export const sacredBeginningConfig = {
  sectionId: "sacred-beginning",
  traditionsBoundaryId: "wedding-traditions",
  assets: {
    /**
     * Full ceremonial mandap plate — architecture, toran, deepams, kalasam pots.
     * Classification: full background plate.
     */
    background: "rituals.mandapLamps",
    /**
     * Isolated brass floral offering bowl — available for lab inspection only.
     * Not stacked on production (would duplicate baked ceremonial vessels).
     */
    centerpiecePreview: "rituals.talambraluBowl",
    /**
     * Isolated toran — available for lab inspection only.
     * Not stacked (garlands baked into mandap plate).
     */
    toranPreview: "rituals.toran",
    botanicalShadow: "blessings.botanicalShadow",
    standingDeepam: null as string | null,
    flame: null as string | null,
    sacredFire: null as string | null,
  },
  missingAssets: {
    /** No isolated Mangala Kalasam cutout — present baked into mandap plate */
    isolatedMangalaKalasam: true,
    /** No dedicated homam / agni plate — deepams baked into mandap */
    homamSacredFire: true,
    isolatedPasupuKumkuma: true,
  },
  copy: {
    eyebrow: "AN AUSPICIOUS BEGINNING",
    teluguHeading: "మంగళారంభం",
    englishTitle: "The Sacred Beginning",
    virtues: "FAITH · LOVE · BLESSINGS",
    message: "With divine blessings,\nwe begin our sacred journey together.",
    messageTe: "దైవ ఆశీస్సులతో మా వివాహ ప్రయాణం ప్రారంభం",
    traditionsCueEn: "Discover our wedding traditions",
    traditionsCueTe: "మన వివాహ సంప్రదాయాలు",
    showTraditionsNavigation: true,
  },
  events: {
    ready: "wedding:sacred-beginning-ready",
  },
} as const;

export type SacredBeginningConfig = typeof sacredBeginningConfig;
