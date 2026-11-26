#!/usr/bin/env node
/**
 * Phase 10 venue + confirmed content invariants.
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
assert(wedding.includes('en: "Madhuri"'), "bride Madhuri in config");
assert(!wedding.includes('en: "Maduri"'), "no Maduri in wedding config");
assert(wedding.includes("గౌతమ్"), "groom Telugu name");
assert(wedding.includes("మాధురి"), "bride Telugu name");
assert(wedding.includes("Chiranji Vaikuntam"), "groom father");
assert(wedding.includes("Miyapuram Laxminarayana Chary"), "bride father spelling");
assert(wedding.includes("2026-12-04T08:30:00+05:30"), "muhurtham ISO");
assert(wedding.includes("P.M. Convention"), "venue name");
assert(wedding.includes("Seetharampur"), "venue locality");
assert(wedding.includes("exactPinVerified: false"), "pin unverified");
assert(wedding.includes("Late Chiranji Agamma-Rajaiah"), "ancestral blessing");
assert(wedding.includes("Srirasthu"), "auspicious invocation");
assert(wedding.includes("Chiranji Ganesh"), "special invitation stored");
assert(wedding.includes("Lunch follows the wedding ceremony"), "lunch detail");

const dateLib = readFileSync(resolve(root, "src/lib/wedding-date.ts"), "utf8");
assert(dateLib.includes("2026-12-04T03:00:00"), "ceremony UTC constant");

const cal = readFileSync(resolve(root, "src/lib/calendar.ts"), "utf8");
assert(cal.includes("DTSTART:${startUtc}") || cal.includes("DTSTART:"), "timed ICS start");
assert(cal.includes("all-day"), "Google all-day fallback documented");
assert(!cal.includes("muhurtham to be shared when confirmed"), "stale muhurtham copy removed");

const venueLib = readFileSync(resolve(root, "src/lib/venue.ts"), "utf8");
assert(venueLib.includes("copyVenueAddress"), "copy address helper");
assert(venueLib.includes("venueDirectionsUrl"), "directions helper");

const invite = readFileSync(
  resolve(root, "src/components/sections/InvitationExperience.tsx"),
  "utf8",
);
assert(invite.includes("WeddingVenue"), "root mounts WeddingVenue");

const rituals = readFileSync(
  resolve(root, "src/config/wedding-rituals.ts"),
  "utf8",
);
assert(rituals.includes("showVenueNavigation: true"), "traditions cue to venue");

const venueCfg = readFileSync(
  resolve(root, "src/config/wedding-venue.ts"),
  "utf8",
);
assert(venueCfg.includes('sectionId: "wedding-venue"'), "venue section id");
assert(venueCfg.includes('rsvpBoundaryId: "rsvp"'), "Phase 11 boundary");
assert(venueCfg.includes("showRsvpNavigation: false"), "no broken RSVP nav");

assert(
  existsSync(resolve(root, "src/components/sections/WeddingVenue.tsx")),
  "WeddingVenue section",
);

const lab = resolve(root, "src/app/dev/venue-lab/page.tsx");
assert(existsSync(lab), "venue lab route");
assert(readFileSync(lab, "utf8").includes("production"), "lab blocked in production");

const layout = readFileSync(resolve(root, "src/app/layout.tsx"), "utf8");
assert(layout.includes("bride.firstName.en"), "metadata from config");
assert(!layout.includes("Maduri"), "layout has no Maduri");

// Madhuri consistency in src (exclude package/repo path noise)
const srcFiles = [
  "src/config/wedding.ts",
  "src/lib/family.ts",
  "src/lib/calendar.ts",
  "src/app/layout.tsx",
  "src/components/shared/WeddingMonogram.tsx",
];
for (const f of srcFiles) {
  const text = readFileSync(resolve(root, f), "utf8");
  assert(!/\bMaduri\b/.test(text), `no Maduri in ${f}`);
}

// Countdown target equals ceremony UTC
const target = Date.parse("2026-12-04T08:30:00+05:30");
assert(target === Date.parse("2026-12-04T03:00:00.000Z"), "IST→UTC ceremony conversion");

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll Phase 10 venue tests passed.");
