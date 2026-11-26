#!/usr/bin/env node
/**
 * Generate src/config/asset-registry-data.json from docs/asset-pipeline-manifest.json
 */

import fs from "node:fs/promises";
import path from "node:path";
import { MANIFEST_JSON, ROOT } from "./lib/paths.mjs";

function categoryFromId(id, role) {
  if (role === "door-layer") return "door-layer";
  if (role === "lamp") return "lamps";
  if (role === "background") return "backgrounds";
  if (role === "frame") return "frames";
  if (role === "effect") return "effects";
  if (role === "ritual") return "rituals";
  if (role === "decoration") return "decorations";
  if (id.startsWith("entrance.") || id.startsWith("blessings.") || id.startsWith("dateReveal.") || id.startsWith("family.") || id.startsWith("sacred.") || id.startsWith("venue.") || id.startsWith("rsvp.") || id.startsWith("finale.")) {
    return role === "background" ? "backgrounds" : "decorations";
  }
  return "decorations";
}

function transparencyStatus(t) {
  if (!t) return "opaque";
  if (t.provisionalRectangularCrop) return "provisional-crop";
  if (t.keyedBlack) return "keyed-black";
  if (t.sourceHasAlpha || t.preservedOrCreatedAlpha) return "source-alpha";
  return "opaque";
}

async function main() {
  const raw = JSON.parse(await fs.readFile(MANIFEST_JSON, "utf8"));
  /** @type {Record<string, unknown>} */
  const assets = {};

  for (const r of raw.assets) {
    assets[r.id] = {
      id: r.id,
      sourceFilename: r.source,
      optimizedPath: r.optimizedPath,
      variants: r.variants ?? {},
      width: r.optimizedWidth,
      height: r.optimizedHeight,
      aspectRatio:
        r.optimizedWidth && r.optimizedHeight
          ? Number((r.optimizedWidth / r.optimizedHeight).toFixed(4))
          : null,
      category: categoryFromId(r.id, r.role),
      screens: r.screens,
      transparency: transparencyStatus(r.transparency),
      classification: r.decorativeMeaning === "meaningful" ? "meaningful" : "decorative",
      alt: r.alt,
      objectFit: r.objectFit,
      objectPosition: r.objectPosition,
      animationAnchors: r.flameAnchors,
      layerOrder: r.layerOrder,
      mobileCrop: null,
      desktopCrop: null,
      originalBytes: r.originalBytes,
      optimizedBytes: r.optimizedBytes,
      status: r.feasibility === "provisional" ? "provisional" : "ready",
      notes: r.visualInspection ?? null,
    };
  }

  // Explicit missing optional slots (null paths — no broken refs)
  // Skip IDs already present from the optimized manifest (e.g. entrance.doorFrame after 04A.1).
  const missing = [
    {
      id: "entrance.emptyDoorway",
      note: "Matching clean open-doorway plate not yet imported into source-assets/entrance-v2/.",
    },
    {
      id: "entrance.innerMandap",
      note: "Matching inner mandap plate not yet imported into source-assets/entrance-v2/.",
    },
    {
      id: "effects.transparentFlame",
      note: "Independent transparent flame sprite not available — import Golden Spirit Flame.png.",
    },
    {
      id: "effects.floatingPetals",
      note: "Independent floating petal sprites not available — import petal sheet PNG.",
    },
    {
      id: "branding.monogram",
      note: "G&M monogram not provided.",
    },
    {
      id: "couple.primaryPortrait",
      note: "Real couple photograph not provided.",
    },
    {
      id: "audio.backgroundMusic",
      note: "Background music file not provided.",
    },
  ];

  for (const m of missing) {
    if (assets[m.id]) continue;
    assets[m.id] = {
      id: m.id,
      sourceFilename: null,
      optimizedPath: null,
      variants: {},
      width: null,
      height: null,
      aspectRatio: null,
      category: m.id.startsWith("audio")
        ? "audio"
        : m.id.startsWith("couple")
          ? "couple"
          : m.id.startsWith("branding")
            ? "branding"
            : m.id.startsWith("effects")
              ? "effects"
              : "backgrounds",
      screens: m.id.startsWith("entrance") ? ["01"] : [],
      transparency: "unavailable",
      classification: "decorative",
      alt: m.note,
      objectFit: "contain",
      objectPosition: "center",
      animationAnchors: null,
      layerOrder: null,
      mobileCrop: null,
      desktopCrop: null,
      originalBytes: null,
      optimizedBytes: null,
      status: "missing",
      notes: m.note,
    };
  }

  const out = {
    version: 2,
    generatedAt: new Date().toISOString(),
    generatedFromManifest: "docs/asset-pipeline-manifest.json",
    totals: {
      registered: Object.keys(assets).length,
      ready: Object.values(assets).filter((a) => a.status === "ready").length,
      provisional: Object.values(assets).filter((a) => a.status === "provisional").length,
      missing: Object.values(assets).filter((a) => a.status === "missing").length,
    },
    assets,
  };

  const outPath = path.join(ROOT, "src/config/asset-registry-data.json");
  await fs.writeFile(outPath, JSON.stringify(out, null, 2));
  console.log("Wrote", outPath, out.totals);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
