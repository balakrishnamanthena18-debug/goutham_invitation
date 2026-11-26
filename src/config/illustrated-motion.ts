/**
 * Illustrated V2C Stage B — layered cinematic motion tokens.
 * Background plates stay still artworks; motion comes from overlays + camera.
 */

export const illustratedOverlayAssets = {
  petal: "/assets/effects/petals/petal-01.webp",
  petalAlt: "/assets/effects/petals/petal-07.webp",
  petalSheet: "/assets/effects/petals/floating-petals-sheet.webp",
  flame: "/assets/effects/flames/golden-spirit-flame.webp",
  toran: "/assets/decorations/flowers/marigold-jasmine-toran.webp",
  tasselGarlands: "/assets/decorations/flowers/tassel-garlands.webp",
} as const;

export type SceneMotionPreset =
  | "devotional"
  | "invitation"
  | "romantic"
  | "ritual"
  | "celebration"
  | "fire"
  | "steps"
  | "architecture"
  | "finale";

export type SceneMotionLayers = {
  petals?: boolean;
  flames?: boolean;
  garland?: boolean;
  rice?: boolean;
  embers?: boolean;
  atmosphere?: boolean;
};

export const sceneMotionDefaults: Record<
  SceneMotionPreset,
  {
    layers: SceneMotionLayers;
    camera: "push" | "pull" | "drift" | "hold";
    imagePosition: string;
  }
> = {
  devotional: {
    layers: { flames: true, petals: true, atmosphere: true, garland: true },
    camera: "push",
    imagePosition: "center 18%",
  },
  invitation: {
    layers: { garland: true, atmosphere: true },
    camera: "drift",
    imagePosition: "center center",
  },
  romantic: {
    /** Side tassels only (title center stays clear). */
    layers: { petals: true, flames: true, garland: true, atmosphere: true },
    camera: "push",
    imagePosition: "center 10%",
  },
  ritual: {
    layers: { petals: true, atmosphere: true },
    camera: "drift",
    imagePosition: "center 30%",
  },
  celebration: {
    layers: { rice: true, petals: true, atmosphere: true },
    camera: "hold",
    imagePosition: "center 28%",
  },
  fire: {
    layers: { flames: true, embers: true, atmosphere: true },
    camera: "push",
    imagePosition: "center 55%",
  },
  steps: {
    layers: { flames: true, petals: true, atmosphere: true },
    camera: "drift",
    imagePosition: "center 40%",
  },
  architecture: {
    layers: { garland: true, atmosphere: true },
    camera: "drift",
    imagePosition: "center center",
  },
  finale: {
    layers: { petals: true, atmosphere: true, garland: true },
    camera: "pull",
    imagePosition: "center 35%",
  },
};
