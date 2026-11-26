#!/usr/bin/env node
/**
 * Validate production asset registry against filesystem.
 */

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ROOT } from "./lib/paths.mjs";

const registryPath = path.join(ROOT, "src/config/asset-registry-data.json");
const publicDir = path.join(ROOT, "public");
const sourceDir = path.join(ROOT, "source-assets");
const referencesDir = path.join(ROOT, "references");

function publicPathToAbs(p) {
  if (!p?.startsWith("/")) return null;
  return path.join(publicDir, p.replace(/^\//, ""));
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const errors = [];
  const warnings = [];
  const registry = JSON.parse(await fs.readFile(registryPath, "utf8"));
  const ids = Object.keys(registry.assets);
  const idSet = new Set(ids);
  if (idSet.size !== ids.length) errors.push("Duplicate asset IDs detected");

  let checkedFiles = 0;

  for (const id of ids) {
    const a = registry.assets[id];
    if (a.status === "missing") {
      if (a.optimizedPath) errors.push(`${id}: missing status but has optimizedPath`);
      continue;
    }

    if (!a.optimizedPath) {
      errors.push(`${id}: non-missing asset without optimizedPath`);
      continue;
    }

    const abs = publicPathToAbs(a.optimizedPath);
    if (!abs || !(await exists(abs))) {
      errors.push(`${id}: missing file ${a.optimizedPath}`);
      continue;
    }

    try {
      const meta = await sharp(abs).metadata();
      checkedFiles += 1;
      if (a.width && meta.width && a.width !== meta.width) {
        errors.push(
          `${id}: width mismatch registry=${a.width} file=${meta.width}`,
        );
      }
      if (a.height && meta.height && a.height !== meta.height) {
        errors.push(
          `${id}: height mismatch registry=${a.height} file=${meta.height}`,
        );
      }
    } catch (e) {
      errors.push(`${id}: cannot decode ${a.optimizedPath}: ${e}`);
    }

    for (const [w, variantPath] of Object.entries(a.variants || {})) {
      const vAbs = publicPathToAbs(variantPath);
      if (!vAbs || !(await exists(vAbs))) {
        errors.push(`${id}: missing variant ${w} -> ${variantPath}`);
      } else {
        try {
          await sharp(vAbs).metadata();
          checkedFiles += 1;
        } catch (e) {
          errors.push(`${id}: cannot decode variant ${variantPath}: ${e}`);
        }
      }
    }

    if (a.sourceFilename) {
      const src = path.join(sourceDir, a.sourceFilename);
      if (!(await exists(src))) {
        errors.push(`${id}: source missing ${a.sourceFilename}`);
      }
    }
  }

  // Ensure references / originals are not copied into public
  const banned = ["references", "source-assets"];
  for (const name of banned) {
    if (await exists(path.join(publicDir, name))) {
      errors.push(`public/${name} must not exist`);
    }
  }

  // Ensure originals still present
  const srcFiles = (await fs.readdir(sourceDir)).filter((f) =>
    f.toLowerCase().endsWith(".png"),
  );
  if (srcFiles.length !== 47) {
    errors.push(`Expected 47 source PNGs, found ${srcFiles.length}`);
  }
  const refFiles = (await fs.readdir(referencesDir)).filter((f) =>
    f.toLowerCase().endsWith(".jpg"),
  );
  if (refFiles.length !== 10) {
    errors.push(`Expected 10 reference JPGs, found ${refFiles.length}`);
  }

  // No reference screenshots under public/assets
  async function walk(dir) {
    const out = [];
    for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) out.push(...(await walk(p)));
      else out.push(p);
    }
    return out;
  }

  if (await exists(path.join(publicDir, "assets"))) {
    const files = await walk(path.join(publicDir, "assets"));
    for (const f of files) {
      if (/screen-\d+/i.test(f) || /zubizo/i.test(f)) {
        errors.push(`Suspicious public asset path: ${f}`);
      }
      if (f.toLowerCase().endsWith(".jpg") && /reference/i.test(f)) {
        errors.push(`Reference-like jpg in public: ${f}`);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        ok: errors.length === 0,
        checkedFiles,
        registered: ids.length,
        errors,
        warnings,
      },
      null,
      2,
    ),
  );

  if (errors.length) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
