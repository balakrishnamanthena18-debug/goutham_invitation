import type { CSSProperties } from "react";
import entranceGeometry from "@/config/entrance-geometry.json";
import { getAsset, listAssets } from "@/config/assets";

export type EntranceLabLayerId =
  | "closedPlate"
  | "geometryOverlay"
  | "closedReconstruction"
  | "doorFrame"
  | "leftDoor"
  | "rightDoor"
  | "openArchitecture"
  | "emptyDoorway"
  | "innerMandap"
  | "flame"
  | "petals"
  | "curtains"
  | "alternateGate"
  | "mandapMood";

export type EntranceLabDoorState =
  | "closed"
  | "partial"
  | "revealed"
  | "mandap";

export interface EntranceLabLayer {
  id: EntranceLabLayerId;
  label: string;
  description: string;
  assetId: string | null;
  diagnosticSrc?: string;
  status: "ready" | "provisional" | "missing" | "diagnostic";
  defaultVisible: boolean;
  bakedOnClosedPlate?: boolean;
  compositeRole?: "base" | "door" | "frame" | "fx" | "compare";
}

export const entranceLabMeta = {
  selectedSourceFilename: "Ornate Indian Temple Wedding Entrance.png",
  selectedAssetId: "entrance.primaryBackground",
  geometryPath: "/assets/diagnostics/entrance-door-geometry.webp",
  reconstructionPath: "/assets/diagnostics/entrance-closed-reconstruction.webp",
  geometry: entranceGeometry,
} as const;

export const entranceLabDoorStates: Array<{
  id: EntranceLabDoorState;
  label: string;
  description: string;
}> = [
  {
    id: "closed",
    label: "01 Closed",
    description: "Frame + both doors fully closed (edge inspection)",
  },
  {
    id: "partial",
    label: "02 Opening",
    description: "Temporary diagnostic rotateY only — not production animation",
  },
  {
    id: "revealed",
    label: "03 Revealed",
    description: "Doors hidden — open doorway interior through aperture",
  },
  {
    id: "mandap",
    label: "04 Entered",
    description: "Inner wedding mandapam after stepping through",
  },
];

export const entranceLabLayers: EntranceLabLayer[] = [
  {
    id: "closedPlate",
    label: "Original closed master",
    description: "Approved Ornate Indian Temple Wedding Entrance.png",
    assetId: "entrance.primaryBackground",
    status: "ready",
    defaultVisible: false,
    compositeRole: "compare",
  },
  {
    id: "closedReconstruction",
    label: "Closed-state reconstruction",
    description: "Frame + left + right composite (alignment check)",
    assetId: null,
    diagnosticSrc: "/assets/diagnostics/entrance-closed-reconstruction.webp",
    status: "diagnostic",
    defaultVisible: false,
    compositeRole: "compare",
  },
  {
    id: "geometryOverlay",
    label: "Door geometry annotation",
    description: "Bounds, seam, hinges, handles",
    assetId: null,
    diagnosticSrc: "/assets/diagnostics/entrance-door-geometry.webp",
    status: "diagnostic",
    defaultVisible: false,
    compositeRole: "compare",
  },
  {
    id: "doorFrame",
    label: "Stationary architecture frame",
    description: "Transparent doorway aperture — Phase 04A.1 extract",
    assetId: "entrance.doorFrame",
    status: "ready",
    defaultVisible: true,
    compositeRole: "frame",
  },
  {
    id: "leftDoor",
    label: "Left door leaf",
    description: "Full-canvas true-alpha mask from master",
    assetId: "entrance.leftDoor",
    status: "ready",
    defaultVisible: true,
    compositeRole: "door",
  },
  {
    id: "rightDoor",
    label: "Right door leaf",
    description: "Full-canvas true-alpha mask from master",
    assetId: "entrance.rightDoor",
    status: "ready",
    defaultVisible: true,
    compositeRole: "door",
  },
  {
    id: "emptyDoorway",
    label: "Matching open doorway",
    description: "Aperture-masked interior from entrance-open-doorway.png",
    assetId: "entrance.emptyDoorway",
    status: "ready",
    defaultVisible: false,
    compositeRole: "base",
  },
  {
    id: "innerMandap",
    label: "Inner mandap",
    description: "Forward camera after entering — Ganesha-ready negative space",
    assetId: "entrance.innerMandap",
    status: "ready",
    defaultVisible: false,
    compositeRole: "base",
  },
  {
    id: "flame",
    label: "Independent flame",
    description: "Golden Spirit Flame.png — true alpha",
    assetId: "effects.transparentFlame",
    status: "ready",
    defaultVisible: false,
    compositeRole: "fx",
  },
  {
    id: "petals",
    label: "Floating petals sheet",
    description: "Source sheet — individual sprites listed below",
    assetId: "effects.floatingPetals",
    status: "ready",
    defaultVisible: false,
    compositeRole: "fx",
  },
  {
    id: "openArchitecture",
    label: "Legacy open-door plate",
    description: "Mood only — beige void, different interior",
    assetId: "entrance.openArchitecture",
    status: "ready",
    defaultVisible: false,
    compositeRole: "compare",
  },
  {
    id: "curtains",
    label: "Curtain overlay (optional)",
    description: "Baked into frame — toggle for alpha inspection",
    assetId: "entrance.curtains",
    status: "ready",
    defaultVisible: false,
    bakedOnClosedPlate: true,
    compositeRole: "fx",
  },
  {
    id: "alternateGate",
    label: "Alternate palace gate",
    description: "Carving reference only",
    assetId: "entrance.alternateGate",
    status: "ready",
    defaultVisible: false,
    compositeRole: "compare",
  },
  {
    id: "mandapMood",
    label: "Mandap mood plate",
    description: "Different camera — continuity reference",
    assetId: "blessings.background",
    status: "ready",
    defaultVisible: false,
    compositeRole: "compare",
  },
];

/** No required entrance layers missing after Phase 04A.1 final import. */
export const entranceMissingLayers: ReadonlyArray<{
  id: string;
  label: string;
  required: boolean;
}> = [];

export function listPetalSpriteAssets() {
  return listAssets()
    .filter((a) => /^effects\.petal\d{2}$/.test(a.id) && a.status === "ready")
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function resolveLabImage(layer: EntranceLabLayer): string | null {
  if (layer.diagnosticSrc) return layer.diagnosticSrc;
  if (!layer.assetId) return null;
  const asset = getAsset(layer.assetId);
  if (!asset || asset.status === "missing" || !asset.optimizedPath) return null;
  return asset.optimizedPath;
}

/** Temporary diagnostic transforms only — not production CSS 3D. */
export function doorDiagnosticStyle(
  side: "left" | "right",
  state: EntranceLabDoorState,
): CSSProperties {
  const origin =
    side === "left"
      ? `${entranceGeometry.normalized.leftHinge.x * 100}% 50%`
      : `${entranceGeometry.normalized.rightHinge.x * 100}% 50%`;

  if (state === "revealed" || state === "mandap") {
    return {
      transformOrigin: origin,
      transform: "none",
      visibility: "hidden",
    };
  }

  if (state === "closed") {
    return {
      transformOrigin: origin,
      transform: "none",
      visibility: "visible",
    };
  }

  // Partial open: inward (left +, right −) — free edges move to −Z (away from viewer).
  const angle = side === "left" ? 42 : -42;
  return {
    transformOrigin: origin,
    transform: `perspective(1400px) rotateY(${angle}deg)`,
    visibility: "visible",
  };
}
