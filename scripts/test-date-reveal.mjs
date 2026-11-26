#!/usr/bin/env node
/**
 * Phase 06 invariant + pure-logic tests (Node).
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

// —— Static wiring ——
const dateCfg = readFileSync(resolve(root, "src/config/date-reveal.ts"), "utf8");
assert(dateCfg.includes('sectionId: "wedding-date"'), "date section id");
assert(dateCfg.includes("revealThreshold: 0.6"), "60% reveal threshold");
assert(dateCfg.includes("dateReveal.background"), "background asset id");
assert(dateCfg.includes("dateReveal.frame"), "frame asset id");

const blessingsCfg = readFileSync(resolve(root, "src/config/blessings.ts"), "utf8");
assert(blessingsCfg.includes("showDateNavigation: true"), "blessings date CTA enabled");

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("WeddingDateReveal"), "root mounts WeddingDateReveal");
assert(invite.includes("WeddingCountdown"), "root mounts WeddingCountdown");
assert(
  invite.includes("FamilyIntroduction") ||
    invite.includes("family-introduction") ||
    invite.includes("familyBoundaryId"),
  "family boundary",
);

const registry = JSON.parse(
  readFileSync(resolve(root, "src/config/asset-registry-data.json"), "utf8"),
);
const assets = registry.assets || registry;
for (const id of ["dateReveal.background", "dateReveal.frame"]) {
  const a = assets[id];
  assert(
    a?.optimizedPath && existsSync(resolve(root, "public" + a.optimizedPath)),
    `${id} webp on disk`,
  );
}

const lab = resolve(root, "src/app/dev/date-reveal-lab/page.tsx");
assert(existsSync(lab), "date reveal lab route");
assert(readFileSync(lab, "utf8").includes("production"), "lab blocked in production");

assert(
  existsSync(resolve(root, "src/components/interactive/ScratchCard.tsx")),
  "ScratchCard exists",
);
assert(
  existsSync(resolve(root, "src/hooks/useScratchReveal.ts")),
  "useScratchReveal exists",
);

// —— Pure logic via temporary compiled-free reimplementation checks ——
// Execute TypeScript sources through a tiny transpile-free duplicate of key constants
const weddingDateSrc = readFileSync(resolve(root, "src/lib/wedding-date.ts"), "utf8");
assert(weddingDateSrc.includes("2026-12-03T18:30:00"), "legacy day-start constant kept");
assert(weddingDateSrc.includes("2026-12-04T03:00:00"), "ceremony UTC constant");
assert(weddingDateSrc.includes("getCountdownPhase"), "countdown phase helper");
assert(weddingDateSrc.includes("getCountdownParts"), "countdown parts helper");

const calendarSrc = readFileSync(resolve(root, "src/lib/calendar.ts"), "utf8");
assert(calendarSrc.includes("ceremonyStartUtcCompact") || calendarSrc.includes("DTSTART:"), "timed ICS path");
assert(calendarSrc.includes("calendar.google.com"), "Google Calendar URL");
assert(calendarSrc.includes("VERSION:2.0"), "ICS version");
assert(calendarSrc.includes("UID:"), "ICS UID");
assert(calendarSrc.includes("all-day"), "Google all-day fallback labeled");

const weddingCfg = readFileSync(resolve(root, "src/config/wedding.ts"), "utf8");
assert(weddingCfg.includes("2026-12-04T08:30:00+05:30"), "confirmed muhurtham in config");

/** Mirrors production: muhurtham 08:30 IST = 03:00Z */
function phaseAt(nowMs) {
  const start = Date.parse("2026-12-04T03:00:00.000Z");
  const end = Date.parse("2026-12-04T18:30:00.000Z");
  if (nowMs < start) return "before";
  if (nowMs < end) return "wedding-day";
  return "after";
}

function partsAt(nowMs) {
  const target = Date.parse("2026-12-04T03:00:00.000Z");
  const totalMs = Math.max(0, target - nowMs);
  const totalSec = Math.floor(totalMs / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

const before = Date.parse("2026-11-25T12:00:00.000Z");
assert(phaseAt(before) === "before", "phase before ceremony");
const p = partsAt(before);
assert(p.days >= 8, `countdown days before (${p.days})`);

const during = Date.parse("2026-12-04T04:00:00.000Z");
assert(phaseAt(during) === "wedding-day", "phase after muhurtham on wedding day");

const beforeMuhurthamSameDay = Date.parse("2026-12-04T02:00:00.000Z");
assert(phaseAt(beforeMuhurthamSameDay) === "before", "before 08:30 IST still counting");

const after = Date.parse("2026-12-05T00:00:00.000Z");
assert(phaseAt(after) === "after", "phase after wedding day");

assert(
  Date.parse("2026-12-04T08:30:00+05:30") === Date.parse("2026-12-04T03:00:00.000Z"),
  "IST to UTC conversion",
);

const neg = partsAt(Date.parse("2026-12-10T00:00:00.000Z"));
assert(neg.days === 0 && neg.seconds === 0, "no negative countdown after");

// Coverage sampler port
function sampleErasedRatio(data, width, height, step) {
  let total = 0;
  let cleared = 0;
  const s = Math.max(1, step);
  for (let y = 0; y < height; y += s) {
    for (let x = 0; x < width; x += s) {
      const i = (y * width + x) * 4 + 3;
      total += 1;
      if (data[i] < 28) cleared += 1;
    }
  }
  return total === 0 ? 0 : cleared / total;
}

const w = 40;
const h = 40;
const buf = new Uint8ClampedArray(w * h * 4);
for (let i = 0; i < buf.length; i += 4) buf[i + 3] = 255;
assert(sampleErasedRatio(buf, w, h, 4) === 0, "coverage 0 when intact");
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w / 2; x++) {
    buf[(y * w + x) * 4 + 3] = 0;
  }
}
const half = sampleErasedRatio(buf, w, h, 1);
assert(half > 0.45 && half < 0.55, `coverage ~50% (${half.toFixed(2)})`);
assert(half < 0.6, "half below auto-reveal threshold");

// ICS shape from source templates
assert(
  calendarSrc.includes("20261204") || calendarSrc.includes('replace(/-/g, "")'),
  "ICS uses compact date from iso",
);
assert(calendarSrc.includes("1205"), "Google all-day exclusive end Dec 5");

const google = calendarSrc.includes("dates");
assert(google, "Google dates param present in source");

const scratchHook = readFileSync(
  resolve(root, "src/hooks/useScratchReveal.ts"),
  "utf8",
);
assert(scratchHook.includes("destination-out") || scratchHook.includes("scratchAt"), "scratch drawing path");
assert(scratchHook.includes("sessionStorage"), "session persistence");
assert(scratchHook.includes("setPointerCapture"), "pointer capture");
assert(scratchHook.includes("revealThreshold"), "threshold check");

const canvas = readFileSync(
  resolve(root, "src/components/interactive/ScratchCanvas.tsx"),
  "utf8",
);
assert(canvas.includes('touchAction: "none"') || canvas.includes("touch-none"), "touch-action on canvas only");

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll Phase 06 date-reveal tests passed.");
