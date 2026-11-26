/**
 * Opened-corridor ceremonial accents — photographic assets only, no copy.
 * Positions are normalized 0–1 against the entrance stage.
 */

export type CorridorDeepamPlacement = {
  id: string;
  /** Horizontal center */
  x: number;
  /** Vertical anchor (bottom of lamp) */
  y: number;
  /** Width as fraction of stage width */
  width: number;
  opacity: number;
  flip?: boolean;
};

/** Receding antique brass deepams along the inner walkway. */
export const corridorDeepams: CorridorDeepamPlacement[] = [
  {
    id: "mid-left",
    x: 0.23,
    y: 0.58,
    width: 0.085,
    opacity: 0.92,
  },
  {
    id: "mid-right",
    x: 0.77,
    y: 0.575,
    width: 0.085,
    opacity: 0.92,
    flip: true,
  },
  {
    id: "far-left",
    x: 0.31,
    y: 0.505,
    width: 0.052,
    opacity: 0.78,
  },
  {
    id: "far-right",
    x: 0.69,
    y: 0.5,
    width: 0.052,
    opacity: 0.78,
    flip: true,
  },
  {
    id: "distant-left",
    x: 0.37,
    y: 0.455,
    width: 0.032,
    opacity: 0.62,
  },
  {
    id: "distant-right",
    x: 0.63,
    y: 0.452,
    width: 0.032,
    opacity: 0.62,
    flip: true,
  },
];

/** Soft floor petal scatter (sprite indices into petal registry). */
export const corridorFloorPetals = [
  { x: 0.42, y: 0.72, size: 0.028, rot: -18, sprite: 2, opacity: 0.72 },
  { x: 0.55, y: 0.74, size: 0.024, rot: 22, sprite: 5, opacity: 0.65 },
  { x: 0.48, y: 0.68, size: 0.02, rot: 8, sprite: 8, opacity: 0.55 },
  { x: 0.38, y: 0.64, size: 0.018, rot: -32, sprite: 11, opacity: 0.5 },
  { x: 0.6, y: 0.66, size: 0.019, rot: 14, sprite: 14, opacity: 0.52 },
  { x: 0.46, y: 0.6, size: 0.015, rot: -8, sprite: 17, opacity: 0.42 },
  { x: 0.53, y: 0.58, size: 0.014, rot: 28, sprite: 3, opacity: 0.4 },
  { x: 0.44, y: 0.78, size: 0.026, rot: 12, sprite: 9, opacity: 0.7 },
  { x: 0.57, y: 0.8, size: 0.022, rot: -24, sprite: 12, opacity: 0.68 },
] as const;

export const corridorEnhancementConfig = {
  /** Mandap focal blend — soft photographic enrichment only */
  mandap: {
    assetId: "entrance.innerMandap" as const,
    opacity: 0.42,
    /** Elliptical focus toward distant mandap */
    mask: "radial-gradient(ellipse 38% 28% at 50% 38%, #000 0%, #000 42%, transparent 78%)",
  },
  deepamAssetId: "entrance.standingDeepam" as const,
  garlandAssetId: "rituals.toran" as const,
  /** Restrained white muggu on the walkway */
  muggu: {
    /** Center of pattern on floor */
    x: 0.5,
    y: 0.695,
    width: 0.34,
  },
  atmosphere: {
    mandapWarmth: 0.34,
    depthHaze: 0.18,
  },
} as const;
