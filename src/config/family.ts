/**
 * Phase 07 — family introduction art direction & copy tokens.
 * Personal names always read from weddingConfig at render time.
 */

export const familyConfig = {
  sectionId: "family-introduction",
  sacredBoundaryId: "sacred-beginning",
  assets: {
    background: "family.background",
    /** Ornate Gold Indian Wedding Frame — portrait aperture (~0.91). */
    groomFrame: "dateReveal.frame",
    /**
     * Same gold frame for equal hierarchy. Ivory floral frame
     * (`dateReveal.ivoryFrame`) is landscape (~1.5) and unsuitable
     * for these portrait apertures without distortion.
     */
    brideFrame: "dateReveal.frame",
    botanicalShadow: "blessings.botanicalShadow",
    border: "family.transparentBorder",
  },
  copy: {
    eyebrow: "WITH THE BLESSINGS OF OUR FAMILIES",
    headline: "Two families,\none beautiful beginning.",
    teluguHeading: "రెండు కుటుంబాల కలయిక",
    supporting:
      "Together with our families, we invite you to celebrate our sacred union.",
    groomLabel: "THE GROOM",
    groomLabelTe: "వరుడు",
    brideLabel: "THE BRIDE",
    brideLabelTe: "వధువు",
    sonOf: "Son of",
    daughterOf: "Daughter of",
    unionLines: ["Two families.", "Two hearts.", "One sacred bond."] as const,
    unionBlessing:
      "Together with our loved ones, we seek your blessings as we begin this beautiful journey.",
    unionTelugu: "మీ ఆశీస్సులే మా ఆనందం",
  },
} as const;

export type FamilyConfig = typeof familyConfig;
