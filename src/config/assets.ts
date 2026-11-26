import type {
  AssetCatalog,
  AssetRegistry,
  ProductionAsset,
} from "@/types/assets";
import { assetCategoryDirs } from "@/types/assets";
import registryData from "@/config/asset-registry-data.json";

/**
 * Centralized typed asset registry (Phase 02).
 * Paths are generated from docs/asset-pipeline-manifest.json — only existing files are marked ready.
 */

export const assetRegistry = registryData as AssetRegistry;

export const productionAssets: Record<string, ProductionAsset> =
  assetRegistry.assets as Record<string, ProductionAsset>;

export function getAsset(id: string): ProductionAsset | undefined {
  return productionAssets[id];
}

export function listAssets(): ProductionAsset[] {
  return Object.values(productionAssets);
}

export function getAssetsByScreen(screen: string): ProductionAsset[] {
  return Object.values(productionAssets).filter((a) =>
    a.screens.includes(screen),
  );
}

export function getReadyAssets(): ProductionAsset[] {
  return Object.values(productionAssets).filter(
    (a) => a.status === "ready" || a.status === "provisional",
  );
}

/** @deprecated Prefer productionAssets / assetRegistry */
export const assetCatalog: AssetCatalog = {
  backgrounds: [],
  decorations: [],
  frames: [],
  effects: [],
  rituals: [],
  couple: [],
  branding: [],
  audio: [],
};

export const assetsConfig = {
  catalog: assetCatalog,
  registry: assetRegistry,
  categoryDirs: assetCategoryDirs,
  sourceAssetsDir: "source-assets",
  referencesDir: "references",
} as const;

export default assetsConfig;
