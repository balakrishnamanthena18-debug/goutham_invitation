import { notFound } from "next/navigation";
import { AssetGallery } from "@/components/dev/AssetGallery";
import { productionAssets, assetRegistry } from "@/config/assets";
import type { ProductionAsset } from "@/types/assets";

export const metadata = {
  title: "Wedding Asset Studio (Dev)",
  robots: { index: false, follow: false },
};

export default function DevAssetsPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const assets = Object.values(productionAssets) as ProductionAsset[];
  const totals = {
    sourceFiles: 47,
    uniqueSources: 42,
    duplicates: 5,
    registered: assetRegistry.totals.registered,
    ready: assetRegistry.totals.ready,
    provisional: assetRegistry.totals.provisional,
    missing: assetRegistry.totals.missing,
  };

  return <AssetGallery assets={assets} totals={totals} />;
}
