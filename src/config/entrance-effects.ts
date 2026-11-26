import type { EntrancePhase } from "@/config/entrance-animation";

/** Visual quality profiles for adaptive atmosphere. */
export type EffectsQuality = "low" | "standard" | "high";

export type FlameAnchor = {
  id: string;
  label: string;
  /** Normalized 0–1 in the 900×1600 scene */
  x: number;
  y: number;
  /** Width as fraction of scene width */
  width: number;
  /** Height as fraction of scene height */
  height: number;
  rotationDeg: number;
  baseOpacity: number;
  flickerIntensity: number;
  flickerDurationSec: number;
  delaySec: number;
  /** soft-light overlay avoids hard duplicate silhouettes over baked flames */
  blend: "soft-light" | "screen";
};

/**
 * Wick-aligned anchors measured from the 900×1600 master
 * (`temple-wedding-entrance.webp` / architecture frame).
 * Bright warm cores at hanging bowls + standing deepam oil cups.
 */
export const flameAnchors: FlameAnchor[] = [
  {
    id: "hanging-left",
    label: "Left hanging brass lamp",
    x: 0.09,
    y: 0.328,
    width: 0.055,
    height: 0.045,
    rotationDeg: -4,
    baseOpacity: 0.42,
    flickerIntensity: 0.18,
    flickerDurationSec: 2.4,
    delaySec: 0.15,
    blend: "soft-light",
  },
  {
    id: "hanging-right",
    label: "Right hanging brass lamp",
    x: 0.915,
    y: 0.33,
    width: 0.055,
    height: 0.045,
    rotationDeg: 5,
    baseOpacity: 0.42,
    flickerIntensity: 0.2,
    flickerDurationSec: 2.7,
    delaySec: 0.55,
    blend: "soft-light",
  },
  {
    id: "standing-left",
    label: "Left standing deepam",
    x: 0.078,
    y: 0.602,
    width: 0.048,
    height: 0.04,
    rotationDeg: -2,
    baseOpacity: 0.38,
    flickerIntensity: 0.16,
    flickerDurationSec: 3.1,
    delaySec: 0.9,
    blend: "soft-light",
  },
  {
    id: "standing-right",
    label: "Right standing deepam",
    x: 0.912,
    y: 0.59,
    width: 0.048,
    height: 0.04,
    rotationDeg: 3,
    baseOpacity: 0.38,
    flickerIntensity: 0.17,
    flickerDurationSec: 2.9,
    delaySec: 1.2,
    blend: "soft-light",
  },
];

export const petalSpriteIds = [
  "effects.petal01",
  "effects.petal02",
  "effects.petal03",
  "effects.petal04",
  "effects.petal05",
  "effects.petal06",
  "effects.petal07",
  "effects.petal08",
  "effects.petal09",
  "effects.petal10",
  "effects.petal11",
  "effects.petal12",
  "effects.petal13",
  "effects.petal14",
  "effects.petal15",
  "effects.petal16",
  "effects.petal17",
  "effects.petal18",
  "effects.petal19",
  "effects.petal20",
  "effects.petal21",
] as const;

export type PetalDepth = "background" | "midground" | "foreground";

export const qualityProfiles: Record<
  EffectsQuality,
  {
    ambientPetals: number;
    showerPetals: number;
    dustParticles: number;
    flameGlow: boolean;
    dustEnabled: boolean;
  }
> = {
  low: {
    ambientPetals: 5,
    showerPetals: 12,
    dustParticles: 0,
    flameGlow: false,
    dustEnabled: false,
  },
  standard: {
    ambientPetals: 8,
    showerPetals: 20,
    dustParticles: 18,
    flameGlow: true,
    dustEnabled: true,
  },
  high: {
    ambientPetals: 10,
    showerPetals: 24,
    dustParticles: 28,
    flameGlow: true,
    dustEnabled: true,
  },
};

export const entranceEffectsConfig = {
  flameAssetId: "effects.transparentFlame",
  petalSpriteIds,
  flameAnchors,
  illumination: {
    preparingWarmth: 0.08,
    openingInterior: 0.22,
    enteredCalm: 0.1,
  },
  dust: {
    minSizePx: 1,
    maxSizePx: 2.2,
    opacity: 0.16,
  },
  petals: {
    ambientLifetimeSec: [9, 16] as const,
    showerLifetimeSec: [5, 9] as const,
  },
} as const;

/** Seeded PRNG for stable client particle init (avoid hydration drift). */
export function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function defaultEffectsQuality(): EffectsQuality {
  if (typeof window === "undefined") return "standard";
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  if (cores <= 4 || mem <= 2) return "low";
  if (cores >= 8 && mem >= 8) return "high";
  return "standard";
}

export function effectsActiveForPhase(phase: EntrancePhase): {
  ambientPetals: boolean;
  shower: boolean;
  dust: boolean;
  flames: boolean;
  illumination: "closed" | "preparing" | "opening" | "entered";
} {
  switch (phase) {
    case "closed":
      return {
        ambientPetals: true,
        shower: false,
        /* Soft temple dust while the doorway is still closed */
        dust: true,
        flames: true,
        illumination: "closed",
      };
    case "preparing":
      return {
        ambientPetals: false,
        shower: false,
        dust: false,
        flames: true,
        illumination: "preparing",
      };
    case "opening":
      return {
        ambientPetals: false,
        shower: false,
        dust: false,
        flames: true,
        illumination: "opening",
      };
    case "revealed":
      return {
        /* Restrained airborne petals once the corridor is fully open */
        ambientPetals: true,
        shower: false,
        dust: false,
        flames: true,
        illumination: "opening",
      };
    case "entering":
      return {
        ambientPetals: true,
        shower: false,
        dust: false,
        flames: true,
        illumination: "opening",
      };
    case "entered":
      return {
        ambientPetals: true,
        shower: false,
        dust: false,
        flames: true,
        illumination: "entered",
      };
    default:
      return {
        ambientPetals: true,
        shower: false,
        dust: true,
        flames: true,
        illumination: "closed",
      };
  }
}
