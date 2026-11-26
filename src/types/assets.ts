/**
 * Typed production asset registry (Phase 02).
 */

export type AssetCategory =
  | "backgrounds"
  | "decorations"
  | "frames"
  | "effects"
  | "rituals"
  | "couple"
  | "branding"
  | "audio"
  | "lamps"
  | "door-layer";

export type TransparencyStatus =
  | "opaque"
  | "source-alpha"
  | "keyed-black"
  | "provisional-crop"
  | "unavailable";

export type AvailabilityStatus = "ready" | "provisional" | "missing";

export interface FlameAnchor {
  x: number;
  y: number;
  label?: string;
}

export interface ProductionAsset {
  id: string;
  sourceFilename: string | null;
  optimizedPath: string | null;
  variants: Record<string, string>;
  width: number | null;
  height: number | null;
  aspectRatio: number | null;
  category: AssetCategory;
  screens: string[];
  transparency: TransparencyStatus;
  classification: "decorative" | "meaningful";
  alt: string;
  objectFit: "cover" | "contain" | "fill" | "none";
  objectPosition: string;
  animationAnchors: FlameAnchor[] | null;
  layerOrder: number | null;
  mobileCrop: string | null;
  desktopCrop: string | null;
  originalBytes: number | null;
  optimizedBytes: number | null;
  status: AvailabilityStatus;
  notes?: string;
}

export interface AssetRegistry {
  version: 2;
  generatedAt?: string;
  generatedFromManifest: string;
  totals: {
    registered: number;
    ready: number;
    provisional: number;
    missing: number;
  };
  assets: Record<string, ProductionAsset>;
}

/** Legacy empty catalog retained for compatibility during migration. */
export interface AssetEntry {
  id: string;
  publicPath: string | null;
  category: AssetCategory;
  alt: string;
  sourceNote?: string;
}

export interface AssetCatalog {
  backgrounds: AssetEntry[];
  decorations: AssetEntry[];
  frames: AssetEntry[];
  effects: AssetEntry[];
  rituals: AssetEntry[];
  couple: AssetEntry[];
  branding: AssetEntry[];
  audio: AssetEntry[];
}

export const PUBLIC_ASSET_ROOT = "/assets" as const;

export const assetCategoryDirs = {
  backgrounds: `${PUBLIC_ASSET_ROOT}/backgrounds`,
  decorations: `${PUBLIC_ASSET_ROOT}/decorations`,
  frames: `${PUBLIC_ASSET_ROOT}/frames`,
  effects: `${PUBLIC_ASSET_ROOT}/effects`,
  rituals: `${PUBLIC_ASSET_ROOT}/rituals`,
  couple: `${PUBLIC_ASSET_ROOT}/couple`,
  branding: `${PUBLIC_ASSET_ROOT}/branding`,
  audio: `${PUBLIC_ASSET_ROOT}/audio`,
} as const;
