#!/usr/bin/env node
/**
 * Lightweight entrance invariant tests (no extra test framework).
 * Run: node scripts/test-entrance.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
let failed = 0;

function assert(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error("FAIL:", msg);
  } else {
    console.log("ok:", msg);
  }
}

const animPath = resolve(root, "src/config/entrance-animation.ts");
const anim = readFileSync(animPath, "utf8");
assert(anim.includes("leftOpenDeg: 88"), "left open +88 (inward)");
assert(anim.includes("rightOpenDeg: -88"), "right open -88 (inward)");
assert(anim.includes('perspectiveOrigin: "50% 46%"'), "perspective origin");
assert(anim.includes("perspectivePx: 1200"), "perspective 1200");
assert(
  anim.includes("doorTransformPerspective"),
  "per-door GSAP transformPerspective",
);

const geom = JSON.parse(
  readFileSync(resolve(root, "src/config/entrance-geometry.json"), "utf8"),
);
assert(
  Math.abs(geom.normalized.leftHinge.x - 0.2699) < 1e-6,
  "left hinge x",
);
assert(
  Math.abs(geom.normalized.rightHinge.x - 0.7279) < 1e-6,
  "right hinge x",
);

const effects = readFileSync(
  resolve(root, "src/config/entrance-effects.ts"),
  "utf8",
);
assert((effects.match(/id: "hanging-/g) || []).length >= 2, "hanging flames");
assert((effects.match(/id: "standing-/g) || []).length >= 2, "standing flames");
assert(
  (effects.match(/effects\.petal\d+/g) || []).length >= 21,
  "21 petal sprite ids",
);

// Free-edge Z inward check
function freeZ(lx, deg) {
  return -lx * Math.sin((deg * Math.PI) / 180);
}
assert(freeZ(83, 88) < 0, "left free edge −Z at +88");
assert(freeZ(-95, -88) < 0, "right free edge −Z at −88");
assert(freeZ(83, -88) > 0, "left free edge +Z at −88 (rejected)");

const events = readFileSync(resolve(root, "src/lib/entrance-events.ts"), "utf8");
assert(
  events.includes("wedding:entrance-complete"),
  "Phase 05 complete event constant",
);

assert(
  existsSync(resolve(root, "public/assets/audio/.gitkeep")),
  "audio dir present",
);
assert(
  !existsSync(resolve(root, "public/assets/audio/temple-bell.mp3")),
  "temple-bell still missing (expected)",
);

const grand = readFileSync(
  resolve(root, "src/components/sections/GrandEntrance.tsx"),
  "utf8",
);
assert(grand.includes("onComplete"), "GrandEntrance onComplete prop");
assert(
  grand.includes("entrance-integration-boundary"),
  "integration boundary sentinel",
);
assert(
  grand.includes("showTemporaryWelcome"),
  "temporary welcome switch for Phase 05",
);

// Registry petals
const registry = JSON.parse(
  readFileSync(resolve(root, "src/config/asset-registry-data.json"), "utf8"),
);
const assets = registry.assets || registry;
let petalReady = 0;
for (let i = 1; i <= 21; i++) {
  const id = `effects.petal${String(i).padStart(2, "0")}`;
  const a = assets[id];
  if (a?.optimizedPath && existsSync(resolve(root, "public" + a.optimizedPath))) {
    petalReady += 1;
  }
}
assert(petalReady === 21, `all 21 petal webps on disk (${petalReady})`);

const flame = assets["effects.transparentFlame"];
assert(
  flame?.optimizedPath &&
    existsSync(resolve(root, "public" + flame.optimizedPath)),
  "flame sprite on disk",
);

/* —— Phase 05 Divine Blessings invariants —— */
const blessingsCfg = readFileSync(
  resolve(root, "src/config/blessings.ts"),
  "utf8",
);
assert(blessingsCfg.includes('sectionId: "divine-blessings"'), "blessings section id");
assert(blessingsCfg.includes('dateSectionId: "wedding-date"'), "Phase 06 date boundary id");
assert(blessingsCfg.includes("showDateNavigation: true"), "date CTA enabled for Phase 06");
assert(blessingsCfg.includes("blessings.background"), "blessings background registry id");
assert(blessingsCfg.includes("blessings.ganesha"), "blessings ganesha registry id");

const bg = assets["blessings.background"];
assert(
  bg?.optimizedPath && existsSync(resolve(root, "public" + bg.optimizedPath)),
  "blessings background webp on disk",
);
const ganesha = assets["blessings.ganesha"];
assert(
  ganesha?.optimizedPath &&
    existsSync(resolve(root, "public" + ganesha.optimizedPath)),
  "blessings ganesha webp on disk",
);

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("showTemporaryWelcome={false}"), "temporary welcome disabled on root");
assert(invite.includes("DivineBlessings"), "root composes DivineBlessings");
assert(
  invite.includes("WeddingDateReveal") ||
    invite.includes("wedding-date") ||
    invite.includes("dateSectionId"),
  "Phase 06 date reveal wired",
);
assert(invite.includes("CinematicHandoff"), "cinematic handoff mounted");
assert(
  !invite.includes("scrollIntoView"),
  "entrance→blessings does not use visible scrollIntoView",
);
assert(invite.includes("onReplayEntrance"), "discreet replay wired to blessings");
assert(invite.includes("downstreamReady"), "downstream gated until handoff");
assert(invite.includes("sceneLocked"), "entrance scene lock during sequence");
assert(
  invite.includes("lockDocumentScroll") || invite.includes("overflow"),
  "scroll gated during entrance",
);

const cinematicSection = readFileSync(
  resolve(root, "src/components/sections/CinematicSection.tsx"),
  "utf8",
);
assert(
  cinematicSection.includes("allowOverflow"),
  "CinematicSection can disable overflow flatten for doors",
);

const handoff = readFileSync(
  resolve(root, "src/components/entrance/CinematicHandoff.tsx"),
  "utf8",
);
assert(handoff.includes("BlessingScene"), "handoff dissolves into BlessingScene");
assert(handoff.includes("cinematic-handoff"), "fixed viewport handoff class");

const entranceCopy = readFileSync(
  resolve(root, "src/components/entrance/EntranceTypography.tsx"),
  "utf8",
);
assert(entranceCopy.includes("A Sacred Invitation"), "Screen 01 sacred invitation");
assert(
  !entranceCopy.includes("You are invited"),
  "Screen 01 no oversized You are invited",
);
assert(
  !entranceCopy.includes("groom.firstName") &&
    !entranceCopy.includes("bride.firstName"),
  "Screen 01 no couple-name block",
);

const scene = readFileSync(
  resolve(root, "src/components/entrance/EntranceScene.tsx"),
  "utf8",
);
assert(
  !scene.includes("entrance.innerMandap"),
  "mandap not composited inside doorway aperture",
);
assert(scene.includes("entrance.emptyDoorway"), "corridor plate under doors");

const divine = readFileSync(
  resolve(root, "src/components/sections/DivineBlessings.tsx"),
  "utf8",
);
assert(divine.includes("GaneshaReveal"), "DivineBlessings mounts Ganesha");
assert(divine.includes("CoupleNameReveal"), "DivineBlessings mounts couple names");
assert(divine.includes("WeddingAnnouncement"), "DivineBlessings mounts announcement");

const coupleReveal = readFileSync(
  resolve(root, "src/components/blessings/CoupleNameReveal.tsx"),
  "utf8",
);
assert(
  coupleReveal.includes("weddingConfig.couple"),
  "couple names read from weddingConfig",
);
assert(!coupleReveal.includes("Goutham") || coupleReveal.includes("weddingConfig"), "names not hardcoded without config");

const blessingsEvents = readFileSync(
  resolve(root, "src/lib/blessings-events.ts"),
  "utf8",
);
assert(
  blessingsEvents.includes("wedding:blessings-ready") ||
    blessingsEvents.includes("blessings-ready"),
  "blessings lifecycle events present",
);

const blessingsLab = resolve(root, "src/app/dev/blessings-lab/page.tsx");
assert(existsSync(blessingsLab), "blessings lab route exists");
assert(
  readFileSync(blessingsLab, "utf8").includes("production"),
  "blessings lab blocked in production",
);

assert(
  existsSync(resolve(root, "src/components/sections/DivineBlessings.tsx")),
  "DivineBlessings section file",
);

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll entrance invariant tests passed.");
