import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(__dirname, "../..");
export const SOURCE_DIR = path.join(ROOT, "source-assets");
export const REFERENCES_DIR = path.join(ROOT, "references");
export const PUBLIC_ASSETS_DIR = path.join(ROOT, "public", "assets");
export const DOCS_DIR = path.join(ROOT, "docs");
export const AUDIT_JSON = path.join(DOCS_DIR, "asset-audit.json");
export const MANIFEST_JSON = path.join(DOCS_DIR, "asset-pipeline-manifest.json");

export function kebabCase(name) {
  return name
    .replace(/\.png$/i, "")
    .replace(/\.jpe?g$/i, "")
    .replace(/\(1\)/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
