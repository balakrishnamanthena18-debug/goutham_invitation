#!/usr/bin/env node
/**
 * Phase 02 — Optimize selected canonical assets into public/assets.
 * Never modifies source-assets/ or references/.
 */

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  PRODUCTION_ASSETS,
  DOOR_LAYER_JOBS,
  ENTRANCE_V2_ASSETS,
} from "./asset-manifest.mjs";
import {
  DOCS_DIR,
  MANIFEST_JSON,
  PUBLIC_ASSETS_DIR,
  SOURCE_DIR,
} from "./lib/paths.mjs";

const WIDTHS = [480, 768, 1080, 1440, 1920];
const WEBP_QUALITY = 85;
const WEBP_ALPHA_QUALITY = 90;

async function ensureCleanOutputDirs() {
  // Deterministic: remove previous Phase-02 optimized tree categories we own,
  // but keep couple/branding/audio placeholders.
  const managed = [
    "backgrounds",
    "decorations",
    "frames",
    "effects",
    "rituals",
  ];
  for (const dir of managed) {
    const target = path.join(PUBLIC_ASSETS_DIR, dir);
    await fs.rm(target, { recursive: true, force: true });
  }
  await fs.mkdir(PUBLIC_ASSETS_DIR, { recursive: true });
}

async function keyBlackToAlpha(input, threshold = 18) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.from(data);
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    if (r <= threshold && g <= threshold && b <= threshold) {
      out[i + 3] = 0;
    }
  }

  return sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });
}

async function loadPipelineImage(absSource, preferKeyBlack) {
  const meta = await sharp(absSource).metadata();
  const hasUsefulAlpha =
    Boolean(meta.hasAlpha) && (meta.channels ?? 0) >= 4;

  if (preferKeyBlack && !hasUsefulAlpha) {
    return {
      image: await keyBlackToAlpha(absSource),
      keyedBlack: true,
      sourceHasAlpha: false,
    };
  }

  if (preferKeyBlack && hasUsefulAlpha) {
    // Still attempt mild black key for residual studio edges
    return {
      image: await keyBlackToAlpha(absSource, 12),
      keyedBlack: true,
      sourceHasAlpha: true,
    };
  }

  return {
    image: sharp(absSource),
    keyedBlack: false,
    sourceHasAlpha: hasUsefulAlpha,
  };
}

async function writeWebp(image, outPath, { withAlpha }) {
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const pipeline = withAlpha
    ? image.webp({ quality: WEBP_QUALITY, alphaQuality: WEBP_ALPHA_QUALITY, effort: 4 })
    : image.webp({ quality: WEBP_QUALITY, effort: 4 });
  await pipeline.toFile(outPath);
  const st = await fs.stat(outPath);
  const meta = await sharp(outPath).metadata();
  return { bytes: st.size, width: meta.width, height: meta.height, format: "webp" };
}

async function optimizeEntry(entry) {
  const absSource = path.join(SOURCE_DIR, entry.source);
  const originalStat = await fs.stat(absSource);
  const originalMeta = await sharp(absSource).metadata();
  const srcW = originalMeta.width ?? 0;
  const srcH = originalMeta.height ?? 0;

  const { image: baseImage, keyedBlack, sourceHasAlpha } = await loadPipelineImage(
    absSource,
    Boolean(entry.keyBlack || entry.preferTransparentWebp),
  );

  const withAlpha = Boolean(entry.preferTransparentWebp || keyedBlack || sourceHasAlpha);
  const primaryName = `${entry.basename}.webp`;
  const primaryRel = path.posix.join(entry.outDir, primaryName);
  const primaryAbs = path.join(PUBLIC_ASSETS_DIR, entry.outDir, primaryName);

  // Master: cap longest side reasonably without upscaling
  // Door layers share the same full-canvas registration as backgrounds — keep max edge equal.
  const masterMax =
    entry.role === "background" || entry.role === "door-layer" ? 1600 : 1400;
  const master = baseImage.clone().resize({
    width: srcW >= srcH ? Math.min(srcW, masterMax) : undefined,
    height: srcH > srcW ? Math.min(srcH, masterMax) : undefined,
    fit: "inside",
    withoutEnlargement: true,
  });

  const primary = await writeWebp(master, primaryAbs, { withAlpha });

  /** @type {Record<string, string>} */
  const variants = {};
  if (entry.responsive) {
    for (const w of WIDTHS) {
      if (w > srcW) continue;
      if (w > masterMax && entry.role !== "background") continue;
      const variantName = `${entry.basename}-${w}.webp`;
      const variantAbs = path.join(PUBLIC_ASSETS_DIR, entry.outDir, variantName);
      const resized = baseImage.clone().resize({
        width: w,
        fit: "inside",
        withoutEnlargement: true,
      });
      await writeWebp(resized, variantAbs, { withAlpha });
      variants[String(w)] = `/assets/${path.posix.join(entry.outDir, variantName)}`;
    }
  }

  const savings =
    originalStat.size > 0
      ? Number((((originalStat.size - primary.bytes) / originalStat.size) * 100).toFixed(1))
      : 0;

  return {
    id: entry.id,
    source: entry.source,
    role: entry.role,
    screens: entry.screens,
    alt: entry.alt,
    objectFit: entry.objectFit,
    objectPosition: entry.objectPosition,
    layerOrder: entry.layerOrder ?? null,
    flameAnchors: entry.flameAnchors ?? null,
    visualInspection: entry.visualInspection,
    originalBytes: originalStat.size,
    originalWidth: srcW,
    originalHeight: srcH,
    optimizedPath: `/assets/${primaryRel}`,
    optimizedBytes: primary.bytes,
    optimizedWidth: primary.width,
    optimizedHeight: primary.height,
    format: primary.format,
    compressionPercent: savings,
    variants,
    transparency: {
      sourceHasAlpha,
      keyedBlack,
      preservedOrCreatedAlpha: withAlpha,
    },
    decorativeMeaning:
      entry.role === "ritual" || entry.id.includes("ganesha")
        ? "meaningful"
        : "decorative",
  };
}

async function optimizeDoorLayers() {
  const results = [];
  for (const job of DOOR_LAYER_JOBS) {
    const absSource = path.join(SOURCE_DIR, job.source);
    const meta = await sharp(absSource).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    const left = Math.round(job.crop.left * w);
    const top = Math.round(job.crop.top * h);
    const width = Math.round(job.crop.width * w);
    const height = Math.round(job.crop.height * h);

    const outName = `${job.basename}.webp`;
    const outAbs = path.join(PUBLIC_ASSETS_DIR, job.outDir, outName);
    await fs.mkdir(path.dirname(outAbs), { recursive: true });

    await sharp(absSource)
      .extract({ left, top, width, height })
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toFile(outAbs);

    const st = await fs.stat(outAbs);
    const om = await sharp(outAbs).metadata();
    results.push({
      id: job.id,
      source: job.source,
      role: "door-layer",
      screens: job.screens,
      alt: job.alt,
      objectFit: "fill",
      objectPosition: "center",
      layerOrder: 15,
      flameAnchors: null,
      visualInspection: job.note,
      originalBytes: (await fs.stat(absSource)).size,
      originalWidth: w,
      originalHeight: h,
      optimizedPath: `/assets/${path.posix.join(job.outDir, outName)}`,
      optimizedBytes: st.size,
      optimizedWidth: om.width,
      optimizedHeight: om.height,
      format: "webp",
      compressionPercent: null,
      variants: {},
      transparency: {
        sourceHasAlpha: false,
        keyedBlack: false,
        preservedOrCreatedAlpha: false,
        provisionalRectangularCrop: true,
        cropPixels: { left, top, width, height },
      },
      decorativeMeaning: "decorative",
      feasibility: "provisional",
    });
    console.log(`door layer ${job.id} -> ${outName} (${width}x${height})`);
  }
  return results;
}

async function writeOptimizationReport(records) {
  const totalOriginal = records.reduce((s, r) => s + (r.originalBytes || 0), 0);
  const totalOptimized = records.reduce((s, r) => s + (r.optimizedBytes || 0), 0);
  const variantCount = records.reduce(
    (s, r) => s + Object.keys(r.variants || {}).length,
    0,
  );

  const lines = [];
  lines.push("# Asset Optimization Report");
  lines.push("");
  lines.push(`Generated: ${new Date().toISOString()}`);
  lines.push("");
  lines.push("## Totals");
  lines.push("");
  lines.push(`| Metric | Value |`);
  lines.push(`| --- | --- |`);
  lines.push(`| Optimized masters | ${records.length} |`);
  lines.push(`| Responsive variants | ${variantCount} |`);
  lines.push(`| Total original bytes (sources used) | ${totalOriginal} |`);
  lines.push(`| Total optimized master bytes | ${totalOptimized} |`);
  lines.push(
    `| Approx. master savings | ${totalOriginal ? (((totalOriginal - totalOptimized) / totalOriginal) * 100).toFixed(1) : 0}% |`,
  );
  lines.push("");
  lines.push("## Per asset");
  lines.push("");
  lines.push(
    "| ID | Source | Out | Orig MB | Opt MB | Dims | Savings % | Alpha |",
  );
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const r of records) {
    lines.push(
      `| ${r.id} | ${r.source} | ${r.optimizedPath} | ${(r.originalBytes / 1_048_576).toFixed(2)} | ${(r.optimizedBytes / 1_048_576).toFixed(2)} | ${r.optimizedWidth}×${r.optimizedHeight} | ${r.compressionPercent ?? "—"} | ${r.transparency.preservedOrCreatedAlpha ? "yes" : "no"} |`,
    );
  }
  await fs.writeFile(
    path.join(DOCS_DIR, "asset-optimization-report.md"),
    lines.join("\n") + "\n",
  );

  return { totalOriginal, totalOptimized, variantCount };
}

async function main() {
  await ensureCleanOutputDirs();

  // Preserve empty couple/branding/audio dirs
  for (const d of ["couple", "branding", "audio"]) {
    await fs.mkdir(path.join(PUBLIC_ASSETS_DIR, d), { recursive: true });
    await fs.writeFile(path.join(PUBLIC_ASSETS_DIR, d, ".gitkeep"), "");
  }

  const records = [];
  const pipelineEntries = [...PRODUCTION_ASSETS, ...ENTRANCE_V2_ASSETS];
  for (const entry of pipelineEntries) {
    const result = await optimizeEntry(entry);
    records.push(result);
    console.log(
      `optimized ${entry.id} (${result.compressionPercent}% savings) -> ${result.optimizedPath}`,
    );
  }

  // Legacy rectangular door crops disabled (DOOR_LAYER_JOBS empty after Phase 04A.1)
  const doorRecords = await optimizeDoorLayers();
  records.push(...doorRecords);

  const totals = await writeOptimizationReport(records);

  const manifest = {
    generatedAt: new Date().toISOString(),
    totals: {
      optimizedMasters: records.length,
      responsiveVariants: totals.variantCount,
      totalOriginalBytes: totals.totalOriginal,
      totalOptimizedMasterBytes: totals.totalOptimized,
    },
    assets: records,
  };

  await fs.writeFile(MANIFEST_JSON, JSON.stringify(manifest, null, 2));
  console.log("\nOptimization complete:", manifest.totals);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
