#!/usr/bin/env node
/**
 * Phase 09 wedding traditions invariants.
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

const cfg = readFileSync(resolve(root, "src/config/wedding-rituals.ts"), "utf8");
assert(cfg.includes('sectionId: "wedding-traditions"'), "traditions section id");
assert(cfg.includes('venueBoundaryId: "wedding-venue"'), "Phase 10 boundary");
assert(cfg.includes("jeelakarra-bellam"), "jeelakarra ritual");
assert(cfg.includes("mangalya-dharana"), "mangalya ritual");
assert(cfg.includes("talambralu"), "talambralu ritual");
assert(cfg.includes("saptapadi"), "saptapadi ritual");
assert(cfg.includes('id: "arundhati-darshanam"'), "arundhati defined");
assert(cfg.includes("enabled: false"), "optional ritual disabled");
assert(cfg.includes("rituals.jeelakarraBellam"), "jeelakarra asset");
assert(cfg.includes("rituals.talambraluBowl"), "talambralu asset");
assert(cfg.includes("authenticMangalyam: true"), "documents mangalyam gap");
assert(
  cfg.includes("A celebration of Telugu wedding traditions"),
  "cultural disclaimer",
);
assert(cfg.includes("showVenueNavigation: true"), "venue nav enabled");
assert(
  readFileSync(
    resolve(root, "src/components/sections/InvitationExperience.tsx"),
    "utf8",
  ).includes("WeddingVenue"),
  "venue mounted on root",
);

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("WeddingTraditions"), "root mounts WeddingTraditions");

const sacredCfg = readFileSync(
  resolve(root, "src/config/sacred-beginning.ts"),
  "utf8",
);
assert(
  sacredCfg.includes("showTraditionsNavigation: true"),
  "sacred cue links to traditions",
);

const particles = readFileSync(
  resolve(root, "src/components/rituals/TalambraluParticles.tsx"),
  "utf8",
);
assert(particles.includes("ellipse"), "rice grains procedural");
assert(particles.includes("useSafeReducedMotion"), "reduced-motion aware");
assert(particles.includes("2400"), "short burst duration");
assert(particles.includes("finished"), "terminates after burst");

const steps = readFileSync(
  resolve(root, "src/components/rituals/SacredSteps.tsx"),
  "utf8",
);
assert(steps.includes("Seven sacred steps"), "saptapadi a11y label");
assert(cfg.includes('label: "Companionship"'), "seventh step label");
assert(steps.includes("saptapadiSteps"), "steps read from config");

const registry = JSON.parse(
  readFileSync(resolve(root, "src/config/asset-registry-data.json"), "utf8"),
);
const assets = registry.assets || registry;
for (const id of ["rituals.jeelakarraBellam", "rituals.talambraluBowl", "rituals.mandapLamps"]) {
  assert(Boolean(assets[id]?.optimizedPath), `${id} registered`);
  assert(
    existsSync(resolve(root, "public" + assets[id].optimizedPath)),
    `${id} on disk`,
  );
}

const lab = resolve(root, "src/app/dev/rituals-lab/page.tsx");
assert(existsSync(lab), "rituals lab route");
assert(readFileSync(lab, "utf8").includes("production"), "lab blocked in production");

assert(
  existsSync(resolve(root, "src/components/sections/WeddingTraditions.tsx")),
  "WeddingTraditions section",
);

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll Phase 09 rituals tests passed.");
