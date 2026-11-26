/**
 * Phase 06 — scratch date reveal & countdown tokens.
 * Couple names and calendar titles always read from weddingConfig at use sites.
 */

export const dateRevealConfig = {
  sectionId: "wedding-date",
  countdownSectionId: "wedding-countdown",
  familyBoundaryId: "family-introduction",
  assets: {
    /** Primary courtyard — red drape + brass lamps baked in (matches refs 03/04). */
    background: "dateReveal.background",
    frame: "dateReveal.frame",
    botanicalShadow: "blessings.botanicalShadow",
    floralCorners: "dateReveal.floralCorners",
  },
  scratch: {
    /** Fraction of scratchable pixels that must be cleared. */
    revealThreshold: 0.6,
    /** Sample every N CSS pixels for coverage (performance). */
    sampleStep: 4,
    brushRadiusCss: 22,
    foilFadeMs: 500,
    persistenceKey: "gm-wedding-date-revealed-v1",
  },
  copy: {
    eyebrow: "SAVE THE DATE",
    headline: "Forever Begins",
    supporting: "Scratch gently to reveal the auspicious moment.",
    blessing: "With the blessings of our families.",
    teluguHeading: "శుభ ముహూర్తం",
    scratchHint: "Gently scratch to reveal our wedding date.",
    scratchLabel: "Reveal\nour date",
    scratchCaption: "SCRATCH GENTLY",
    revealButton: "Reveal date",
    countdownEyebrow: "THE MOST BEAUTIFUL DAY AWAITS",
    countdownHeading: "Counting down to our Sumuhurtham",
    countdownTelugu: "ఆ శుభ ముహూర్తం కోసం",
    countdownUntil: "Until our sacred wedding ceremony",
    weddingDayMessage: "The wedding day has begun.",
    afterMessage: "Our forever has begun.",
  },
} as const;

export type DateRevealConfig = typeof dateRevealConfig;
