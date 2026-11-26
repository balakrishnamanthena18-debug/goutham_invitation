/**
 * Divine Blessings (Phase 05) — content & art direction tokens.
 * Couple names always read from weddingConfig at render time.
 */

export const blessingsConfig = {
  assets: {
    background: "blessings.background",
    ganesha: "blessings.ganesha",
    botanicalShadow: "blessings.botanicalShadow",
    /** Continuity plate from entrance (optional soft cross-reference) */
    entranceMandap: "entrance.innerMandap",
  },
  copy: {
    namahaTe: "శ్రీ గణేశాయ నమః",
    invocationLines: ["Vakratunda Mahakaya", "Suryakoti Samaprabha"] as const,
    blessing: "May every new beginning be blessed.",
    weddingTe: "శుభ వివాహం",
    weddingEn: "THE WEDDING",
    supportingLine: "Two hearts. One sacred journey.",
    /** Ancestral line from weddingConfig — shown restrained below announcement */
    showAncestralBlessing: true,
    /** Full sloka reserved — not shown by default (spacing). */
    fullSlokaTe: [
      "వక్రతుండ మహాకాయ",
      "సూర్యకోటి సమప్రభ",
      "నిర్విఘ్నం కురు మే దేవ",
      "సర్వకార్యేషు సర్వదా",
    ] as const,
    showFullSloka: false,
  },
  timing: {
    settle: 0.45,
    ganesha: 0.7,
    invocation: 0.65,
    names: 0.9,
    announcement: 0.55,
    scrollCue: 0.4,
  },
  /** Phase 06 date section — navigation enabled once WeddingDateReveal ships. */
  showDateNavigation: true,
  dateSectionId: "wedding-date",
  sectionId: "divine-blessings",
} as const;

export type BlessingsConfig = typeof blessingsConfig;
