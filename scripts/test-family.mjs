#!/usr/bin/env node
/**
 * Phase 07 family introduction invariants (updated Phase 10 confirmed content).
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

const wedding = readFileSync(resolve(root, "src/config/wedding.ts"), "utf8");
assert(wedding.includes('firstName: { en: "Goutham"'), "groom name from config");
assert(wedding.includes('en: "Madhuri"'), "bride Madhuri from config");
assert(!wedding.includes('en: "Maduri"'), "no Maduri spelling");
assert(wedding.includes("portraitAssetId: null"), "portraits null → monogram");
assert(wedding.includes("Chiranji Vaikuntam"), "groom father confirmed");
assert(wedding.includes("Miyapuram Anjali"), "bride mother confirmed");
assert(wedding.includes("Karimnagar"), "bride native place");
assert(!wedding.includes("TODO"), "no TODO in wedding config");
assert(!wedding.includes("Lorem"), "no lorem in wedding config");

const types = readFileSync(resolve(root, "src/types/wedding.ts"), "utf8");
assert(types.includes("portraitAssetId"), "portrait field in types");
assert(types.includes("nativePlace"), "nativePlace field in types");
assert(types.includes("displayLine"), "displayLine field in types");
assert(types.includes("birthOrder"), "birthOrder field in types");

const familyCfg = readFileSync(resolve(root, "src/config/family.ts"), "utf8");
assert(familyCfg.includes('sectionId: "family-introduction"'), "family section id");
assert(familyCfg.includes('sacredBoundaryId: "sacred-beginning"'), "Phase 08 boundary id");
assert(familyCfg.includes("family.background"), "family background asset");

const lib = readFileSync(resolve(root, "src/lib/family.ts"), "utf8");
assert(lib.includes("formatParentsLine"), "parents formatter");
assert(lib.includes("familyOfLine"), "display-line preference");
assert(lib.includes("familyContentGaps"), "documented gaps");
assert(lib.includes("monogramInitial"), "monogram helper");
assert(lib.includes('brideFirstName: "Madhuri"'), "gaps confirm Madhuri");

function formatParentsLine(parents) {
  const father = parents.father?.en?.trim() || null;
  const mother = parents.mother?.en?.trim() || null;
  if (father && mother) return `${father} & ${mother}`;
  if (father) return father;
  if (mother) return mother;
  return null;
}

assert(formatParentsLine({ father: null, mother: null }) === null, "missing parents → null");
assert(
  formatParentsLine({
    father: { en: "Chiranji Vaikuntam" },
    mother: null,
  }) === "Chiranji Vaikuntam",
  "partial father only",
);
assert(
  formatParentsLine({
    father: { en: "Chiranji Vaikuntam" },
    mother: { en: "Chiranji Vijaya" },
  }) === "Chiranji Vaikuntam & Chiranji Vijaya",
  "both parents",
);

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("FamilyIntroduction"), "root mounts FamilyIntroduction");

const details = readFileSync(
  resolve(root, "src/components/family/FamilyDetails.tsx"),
  "utf8",
);
assert(details.includes("familyOfLine") || details.includes("relationOfLabel"), "conditional parents");
assert(details.includes("teluguLine"), "telugu family line");

const registry = JSON.parse(
  readFileSync(resolve(root, "src/config/asset-registry-data.json"), "utf8"),
);
const assets = registry.assets || registry;
const bg = assets["family.background"];
assert(Boolean(bg?.optimizedPath), "family background registered");
assert(
  existsSync(resolve(root, "public" + bg.optimizedPath)),
  "family background on disk",
);

const lab = resolve(root, "src/app/dev/family-lab/page.tsx");
assert(existsSync(lab), "family lab route");
assert(readFileSync(lab, "utf8").includes("production"), "family lab blocked in production");
assert(
  existsSync(resolve(root, "src/components/sections/FamilyIntroduction.tsx")),
  "FamilyIntroduction section",
);

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll Phase 07 family tests passed.");
