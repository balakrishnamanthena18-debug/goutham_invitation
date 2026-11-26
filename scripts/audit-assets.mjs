#!/usr/bin/env node
/**
 * Phase 02 — Automated source-asset audit (Sharp + filesystem).
 * Does not modify originals. Writes docs/asset-audit.json and markdown reports.
 */

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { DOCS_DIR, SOURCE_DIR, kebabCase } from "./lib/paths.mjs";

const KNOWN_DUPLICATE_STEMS = [
  "Elegant Indian Wedding Invitation Panel",
  "Elegant Ivory Gold Wedding RSVP Card",
  "Ornate Golden Peacock Oil Lamp",
  "Ornate Indian Wedding Arch Border",
  "Ornate Pastel Map Invitation Frame",
];

function recommendCategory(filename) {
  const n = filename.toLowerCase();
  if (/ganesha|mandap|temple|entrance|gate|courtyard|backdrop|background|palace|archway/.test(n)) {
    if (/frame|border|overlay|card|panel/.test(n)) return "frames";
    if (/shadow|glitter|bokeh|wave/.test(n)) return "effects";
    return "backgrounds";
  }
  if (/frame|border|panel|card|divider/.test(n)) return "frames";
  if (/curtain|garland|toran|banana|floral|jasmine|tassel|foliage/.test(n)) return "decorations";
  if (/lamp|deepam|bell|tray|bowl|rice|offering|ritual/.test(n)) return "rituals";
  if (/shadow|glitter|bokeh|particle|wave/.test(n)) return "effects";
  return "decorations";
}

async function analyzeAlpha(img, width, height, channels) {
  if (channels < 4) {
    return {
      hasAlphaChannel: false,
      transparencyClass: "fully_opaque",
      transparencyPercent: 0,
      fullyTransparentPercent: 0,
      partiallyTransparentPercent: 0,
      minAlpha: 255,
      maxAlpha: 255,
      edgeOpaqueRatio: null,
      suspiciousBakedBackground: false,
    };
  }

  const { data } = await img
    .clone()
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const total = width * height;
  let fullyTransparent = 0;
  let partiallyTransparent = 0;
  let opaque = 0;
  let minA = 255;
  let maxA = 0;
  let edgeOpaque = 0;
  let edgeTotal = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      if (a < minA) minA = a;
      if (a > maxA) maxA = a;
      if (a === 0) fullyTransparent += 1;
      else if (a < 255) partiallyTransparent += 1;
      else opaque += 1;

      const onEdge = x === 0 || y === 0 || x === width - 1 || y === height - 1;
      if (onEdge) {
        edgeTotal += 1;
        if (a > 250) edgeOpaque += 1;
      }
    }
  }

  const transparencyPercent = ((fullyTransparent + partiallyTransparent) / total) * 100;
  const fullyTransparentPercent = (fullyTransparent / total) * 100;
  const partiallyTransparentPercent = (partiallyTransparent / total) * 100;
  const edgeOpaqueRatio = edgeTotal ? edgeOpaque / edgeTotal : null;

  let transparencyClass = "fully_opaque";
  if (fullyTransparent === 0 && partiallyTransparent === 0) {
    transparencyClass = "alpha_channel_but_no_transparent_pixels";
  } else if (partiallyTransparent > 0 && fullyTransparentPercent < 0.5) {
    transparencyClass = "semi_transparent_effects";
  } else if (fullyTransparentPercent >= 0.5) {
    transparencyClass = "genuine_transparent_decorative";
  }

  // Heuristic only — not visual verification
  const suspiciousBakedBackground =
    transparencyClass === "fully_opaque" ||
    transparencyClass === "alpha_channel_but_no_transparent_pixels"
      ? false
      : false;

  return {
    hasAlphaChannel: true,
    transparencyClass,
    transparencyPercent: Number(transparencyPercent.toFixed(3)),
    fullyTransparentPercent: Number(fullyTransparentPercent.toFixed(3)),
    partiallyTransparentPercent: Number(partiallyTransparentPercent.toFixed(3)),
    minAlpha: minA,
    maxAlpha: maxA,
    opaquePercent: Number(((opaque / total) * 100).toFixed(3)),
    edgeOpaqueRatio: edgeOpaqueRatio === null ? null : Number(edgeOpaqueRatio.toFixed(4)),
    suspiciousBakedBackground,
  };
}

async function sampleCornerLuminance(img) {
  const sample = await img
    .clone()
    .resize(64, 64, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = sample;
  const w = info.width;
  const h = info.height;
  const corners = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ];
  const luminances = corners.map(([x, y]) => {
    const i = (y * w + x) * 3;
    return (data[i] + data[i + 1] + data[i + 2]) / 3;
  });
  const avg = luminances.reduce((a, b) => a + b, 0) / luminances.length;
  return {
    cornerLuminanceAvg: Number(avg.toFixed(1)),
    likelyDarkBackdrop: avg < 18,
    likelyLightBackdrop: avg > 240,
  };
}

async function auditFile(filePath) {
  const filename = path.basename(filePath);
  const buf = await fs.readFile(filePath);
  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  const bytes = buf.length;

  let readable = true;
  let error = null;
  let meta = {};
  let alpha = {};
  let corners = {};
  let qualityConcerns = [];

  try {
    const img = sharp(buf, { failOn: "none" });
    const m = await img.metadata();
    const width = m.width ?? 0;
    const height = m.height ?? 0;
    const channels = m.channels ?? 0;
    meta = {
      width,
      height,
      aspectRatio: height ? Number((width / height).toFixed(4)) : null,
      format: m.format ?? null,
      space: m.space ?? null,
      channels,
      hasAlpha: Boolean(m.hasAlpha),
      density: m.density ?? null,
    };

    alpha = await analyzeAlpha(img, width, height, channels);
    corners = await sampleCornerLuminance(img);

    if (bytes > 2_800_000) qualityConcerns.push("large_source_file");
    if (width < 800 || height < 800) qualityConcerns.push("relatively_small_dimensions");
    if (
      !alpha.hasAlphaChannel &&
      corners.likelyDarkBackdrop &&
      /lamp|ganesha|curtain|toran|border|frame|overlay|bell|deepam|divider/i.test(filename)
    ) {
      qualityConcerns.push("likely_black_studio_backdrop_not_true_alpha");
      alpha.suspiciousBakedBackground = true;
      alpha.transparencyClassNote =
        "Automated corner luminance suggests a solid dark backdrop; not genuine alpha. Visual confirmation required before keying.";
    }
    if (
      !alpha.hasAlphaChannel &&
      corners.likelyLightBackdrop &&
      /frame|border|panel|card/i.test(filename)
    ) {
      qualityConcerns.push("possible_baked_light_or_white_background");
      alpha.suspiciousBakedBackground = true;
    }
  } catch (e) {
    readable = false;
    error = String(e);
    qualityConcerns.push("decode_failure");
  }

  const stem = filename.replace(/\.png$/i, "");
  const isParenDuplicate = /\(1\)\.png$/i.test(filename);

  return {
    filename,
    stem,
    kebab: kebabCase(filename),
    bytes,
    sha256: hash,
    readable,
    error,
    ...meta,
    ...alpha,
    ...corners,
    qualityConcerns,
    recommendedCategory: recommendCategory(filename),
    isParenDuplicateName: isParenDuplicate,
    knownDuplicateFamily: KNOWN_DUPLICATE_STEMS.find(
      (s) => stem === s || stem === `${s} (1)`,
    ) ?? null,
    inspection: {
      automatedMetadata: true,
      visualInspection: false,
    },
  };
}

function buildDuplicateGroups(records) {
  const byHash = new Map();
  for (const r of records) {
    if (!byHash.has(r.sha256)) byHash.set(r.sha256, []);
    byHash.get(r.sha256).push(r.filename);
  }

  const groups = [];
  for (const [sha256, files] of byHash) {
    if (files.length < 2) continue;
    const sorted = [...files].sort();
    const canonical = sorted.find((f) => !/\(1\)\.png$/i.test(f)) ?? sorted[0];
    groups.push({
      sha256,
      files: sorted,
      canonical,
      duplicates: sorted.filter((f) => f !== canonical),
      bytes: records.find((r) => r.filename === canonical)?.bytes ?? null,
    });
  }
  return groups.sort((a, b) => a.canonical.localeCompare(b.canonical));
}

function mdEscape(s) {
  return String(s).replace(/\|/g, "\\|");
}

async function writeMarkdownReports(audit) {
  const lines = [];
  lines.push("# Asset Inventory — Source Audit");
  lines.push("");
  lines.push(`Generated: ${audit.generatedAt}`);
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push(`| Metric | Value |`);
  lines.push(`| --- | --- |`);
  lines.push(`| Total source PNGs | ${audit.totals.total} |`);
  lines.push(`| Unique (by SHA-256) | ${audit.totals.unique} |`);
  lines.push(`| Exact duplicate groups | ${audit.totals.duplicateGroups} |`);
  lines.push(`| Readable | ${audit.totals.readable} |`);
  lines.push(`| Genuine transparent (automated) | ${audit.totals.genuineTransparent} |`);
  lines.push(`| Fully opaque | ${audit.totals.fullyOpaque} |`);
  lines.push(`| Alpha but no transparent pixels | ${audit.totals.alphaNoTransparent} |`);
  lines.push(`| Semi-transparent effects | ${audit.totals.semiTransparent} |`);
  lines.push(`| Suspicious black/light backdrop (heuristic) | ${audit.totals.suspiciousBackdrop} |`);
  lines.push(`| Total original bytes | ${audit.totals.totalBytes} |`);
  lines.push("");
  lines.push("> Automated metadata via Sharp. Visual inspection is recorded separately in screen mapping docs.");
  lines.push("");
  lines.push("## Files");
  lines.push("");
  lines.push(
    "| Filename | WxH | MB | Alpha class | Category | Concerns |",
  );
  lines.push("| --- | --- | --- | --- | --- | --- |");

  for (const r of audit.assets) {
    const mb = (r.bytes / 1_048_576).toFixed(2);
    lines.push(
      `| ${mdEscape(r.filename)} | ${r.width}×${r.height} | ${mb} | ${r.transparencyClass} | ${r.recommendedCategory} | ${(r.qualityConcerns || []).join(", ") || "—"} |`,
    );
  }

  await fs.writeFile(path.join(DOCS_DIR, "asset-inventory.md"), lines.join("\n") + "\n");

  const dupLines = [];
  dupLines.push("# Duplicate Assets");
  dupLines.push("");
  dupLines.push(`Generated: ${audit.generatedAt}`);
  dupLines.push("");
  dupLines.push("Exact SHA-256 matches. Both originals are preserved on disk.");
  dupLines.push("Only the **canonical** filename is used in the production optimization pipeline.");
  dupLines.push("");
  for (const g of audit.duplicateGroups) {
    dupLines.push(`## ${g.canonical}`);
    dupLines.push("");
    dupLines.push(`- SHA-256: \`${g.sha256}\``);
    dupLines.push(`- Canonical: **${g.canonical}**`);
    dupLines.push(`- Duplicate copies: ${g.duplicates.map((d) => `\`${d}\``).join(", ")}`);
    dupLines.push(`- Bytes: ${g.bytes}`);
    dupLines.push("");
  }
  await fs.writeFile(path.join(DOCS_DIR, "duplicate-assets.md"), dupLines.join("\n"));
}

async function listPngs(dir, base = "") {
  const ents = await fs.readdir(dir, { withFileTypes: true });
  /** @type {string[]} */
  const out = [];
  for (const e of ents) {
    if (e.name.startsWith(".")) continue;
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) {
      out.push(...(await listPngs(path.join(dir, e.name), rel)));
    } else if (/\.png$/i.test(e.name) && !e.name.startsWith("_")) {
      out.push(rel);
    }
  }
  return out.sort();
}

async function main() {
  const pngs = await listPngs(SOURCE_DIR);
  const assets = [];
  for (const f of pngs) {
    const record = await auditFile(path.join(SOURCE_DIR, f));
    record.filename = f;
    record.relativePath = f;
    assets.push(record);
    process.stdout.write(`audited ${f}\n`);
  }

  const duplicateGroups = buildDuplicateGroups(assets);
  const uniqueHashes = new Set(assets.map((a) => a.sha256));

  const audit = {
    generatedAt: new Date().toISOString(),
    sourceDir: "source-assets",
    totals: {
      total: assets.length,
      unique: uniqueHashes.size,
      duplicateGroups: duplicateGroups.length,
      readable: assets.filter((a) => a.readable).length,
      genuineTransparent: assets.filter(
        (a) => a.transparencyClass === "genuine_transparent_decorative",
      ).length,
      fullyOpaque: assets.filter((a) => a.transparencyClass === "fully_opaque").length,
      alphaNoTransparent: assets.filter(
        (a) => a.transparencyClass === "alpha_channel_but_no_transparent_pixels",
      ).length,
      semiTransparent: assets.filter(
        (a) => a.transparencyClass === "semi_transparent_effects",
      ).length,
      suspiciousBackdrop: assets.filter((a) => a.suspiciousBakedBackground).length,
      totalBytes: assets.reduce((s, a) => s + a.bytes, 0),
    },
    duplicateGroups,
    assets,
  };

  await fs.mkdir(DOCS_DIR, { recursive: true });
  await fs.writeFile(path.join(DOCS_DIR, "asset-audit.json"), JSON.stringify(audit, null, 2));
  await writeMarkdownReports(audit);
  console.log("\nAudit complete:", audit.totals);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
