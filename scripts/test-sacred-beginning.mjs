#!/usr/bin/env node
/**
 * Phase 08 Sacred Beginning invariants.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
let failed = 0;

function assert(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error(`fail: ${msg}`);
  } else {
    console.log(`ok: ${msg}`);
  }
}

const cfg = readFileSync(resolve(root, "src/config/sacred-beginning.ts"), "utf8");
assert(cfg.includes('sectionId: "sacred-beginning"'), "sacred section id");
assert(cfg.includes('traditionsBoundaryId: "wedding-traditions"'), "Phase 09 boundary");
assert(cfg.includes("rituals.mandapLamps"), "mandap background");
assert(cfg.includes("మంగళారంభం"), "Telugu heading in config");
assert(cfg.includes("showTraditionsNavigation: true"), "traditions nav enabled");
assert(cfg.includes('traditionsBoundaryId: "wedding-traditions"'), "cue targets traditions id");
assert(cfg.includes("isolatedMangalaKalasam: true"), "documents missing isolated kalasam");

const scene = readFileSync(
  resolve(root, "src/components/sacred/SacredScene.tsx"),
  "utf8",
);
assert(scene.includes("rituals.mandapLamps") || scene.includes("background"), "scene uses config background");
assert(!scene.includes("rituals.toran"), "production scene does not stack toran");
assert(!scene.includes("talambraluBowl"), "production scene does not stack bowl");

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("SacredBeginning"), "root mounts SacredBeginning");
assert(!invite.includes("data-phase08-boundary"), "empty Phase 08 sentinel removed");

const section = readFileSync(
  resolve(root, "src/components/sections/SacredBeginning.tsx"),
  "utf8",
);
assert(section.includes("SacredHeading"), "sacred heading present");

const inviteTraditions = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(
  inviteTraditions.includes("WeddingTraditions"),
  "traditions mounted from root experience",
);

const flame = readFileSync(
  resolve(root, "src/components/sacred/SacredFlame.tsx"),
  "utf8",
);
assert(flame.includes("return null"), "no duplicate flame sprites");

const registry = JSON.parse(
  readFileSync(resolve(root, "src/config/asset-registry-data.json"), "utf8"),
);
const assets = registry.assets || registry;
const bg = assets["rituals.mandapLamps"];
assert(Boolean(bg?.optimizedPath), "rituals.mandapLamps registered");
assert(
  existsSync(resolve(root, "public" + bg.optimizedPath)),
  "rituals.mandapLamps on disk",
);

const lab = resolve(root, "src/app/dev/sacred-beginning-lab/page.tsx");
assert(existsSync(lab), "sacred lab route");
assert(readFileSync(lab, "utf8").includes("production"), "lab blocked in production");

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll Phase 08 sacred-beginning tests passed.");
