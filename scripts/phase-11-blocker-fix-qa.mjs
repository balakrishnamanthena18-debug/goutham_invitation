#!/usr/bin/env node
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const out = path.join(root, "docs/diagnostics/phase-11-blocker-fix");
const prior = path.join(root, "docs/diagnostics/phase-11-final-polish");
const BASE = process.env.P11_BASE || "http://localhost:3011/";

const VPS = {
  "320x568": { width: 320, height: 568 },
  "375x667": { width: 375, height: 667 },
  "390x844": { width: 390, height: 844 },
  "430x932": { width: 430, height: 932 },
  "desktop-1440": { width: 1440, height: 900 },
};

function log(...a) {
  console.log(new Date().toISOString().slice(11, 19), ...a);
}

function ensure() {
  for (const d of [
    "before",
    "after/390x844",
    "after/320x568",
    "after/375x667",
    "after/430x932",
    "after/desktop-1440",
    "doors",
    "metrics",
  ]) {
    fs.mkdirSync(path.join(out, d), { recursive: true });
  }
}

function copyBefore() {
  const map = {
    "doors-live-04": "doors/live-04.png",
    "doors-live-05": "doors/live-05.png",
    "sacred": "after/390x844/13-sacred-beginning.png",
    "blessings": "after/390x844/07-divine-blessings.png",
    "family": "after/390x844/11-family-groom.png",
    "venue": "after/390x844/18-venue.png",
  };
  for (const [name, rel] of Object.entries(map)) {
    const src = path.join(prior, rel);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, "before", `${name}.png`));
  }
}

async function settled(page, ms = 400) {
  await page.waitForTimeout(ms);
  try {
    await page.evaluate(() => document.fonts?.ready);
  } catch {}
}

async function shot(page, rel) {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, animations: "disabled", timeout: 15000 });
  log("shot", rel);
}

async function clickOpen(page) {
  const btn = page.getByRole("button", { name: /open the (wedding )?invitation/i });
  if ((await btn.count()) > 0) {
    await btn.first().click({ timeout: 8000, force: true });
    return true;
  }
  return false;
}

async function waitBlessings(page, ms = 12000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const ok = await page.evaluate(() => {
      const el = document.getElementById("divine-blessings");
      return Boolean(el && el.getBoundingClientRect().height > 20);
    });
    if (ok) return true;
    await page.waitForTimeout(200);
  }
  return false;
}

async function unlock(page) {
  await page.evaluate(() => {
    document.documentElement.style.overflow = "auto";
    document.body.style.overflow = "auto";
  });
}

async function scrollToId(page, id) {
  await page.evaluate((sid) => {
    document.getElementById(sid)?.scrollIntoView({ block: "start" });
  }, id);
  await settled(page, 350);
}

async function capturePrimary(browser) {
  const context = await browser.newContext({
    viewport: VPS["390x844"],
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settled(page, 900);

  await shot(page, "doors/01-closed.png");
  await shot(page, "after/390x844/01-entrance-closed.png");

  await clickOpen(page);
  /* Capture during live swing/dolly before blessings settle (~0–3.6s) */
  const marks = [600, 1100, 1600, 2100, 2700, 3400];
  let elapsed = 0;
  for (let i = 0; i < marks.length; i++) {
    await page.waitForTimeout(marks[i] - elapsed);
    elapsed = marks[i];
    await shot(page, `doors/live-0${i + 1}.png`);
  }
  await waitBlessings(page, 10000);
  await settled(page, 700);
  await shot(page, "doors/06-handoff-settled.png");
  await shot(page, "after/390x844/07-divine-blessings.png");

  await unlock(page);
  await scrollToId(page, "sacred-beginning");
  await shot(page, "after/390x844/13-sacred-beginning.png");
  await scrollToId(page, "family-introduction");
  await shot(page, "after/390x844/11-family-groom.png");
  await scrollToId(page, "wedding-venue");
  await shot(page, "after/390x844/18-venue.png");

  await context.close();
}

async function captureVp(browser, key) {
  const context = await browser.newContext({
    viewport: VPS[key],
    deviceScaleFactor: key.startsWith("desktop") ? 1 : 2,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settled(page, 700);
  await shot(page, `after/${key}/01-entrance-closed.png`);
  await clickOpen(page);
  await waitBlessings(page, 14000);
  await settled(page, 600);
  await shot(page, `after/${key}/07-blessings.png`);
  await unlock(page);
  await scrollToId(page, "sacred-beginning");
  await shot(page, `after/${key}/13-sacred.png`);
  await scrollToId(page, "family-introduction");
  await shot(page, `after/${key}/11-family.png`);
  await scrollToId(page, "wedding-venue");
  await shot(page, `after/${key}/18-venue.png`);
  await context.close();
}

async function contactSheet() {
  const files = [
    "doors/01-closed.png",
    "doors/live-02.png",
    "doors/live-04.png",
    "doors/live-05.png",
    "after/390x844/07-divine-blessings.png",
    "after/390x844/13-sacred-beginning.png",
    "after/390x844/11-family-groom.png",
    "after/390x844/18-venue.png",
  ]
    .map((f) => path.join(out, f))
    .filter(fs.existsSync);
  const thumbs = await Promise.all(
    files.map((f) => sharp(f).resize({ width: 240, height: 460, fit: "cover" }).png().toBuffer()),
  );
  await sharp({
    create: {
      width: 240 * thumbs.length,
      height: 460,
      channels: 3,
      background: "#1a100c",
    },
  })
    .composite(thumbs.map((input, i) => ({ input, left: i * 240, top: 0 })))
    .png()
    .toFile(path.join(out, "contact-sheet-390.png"));
  log("contact-sheet");
}

async function main() {
  ensure();
  copyBefore();
  let lintOk = false;
  let typecheckOk = false;
  let buildOk = false;
  try {
    execSync("npm run lint", { cwd: root, stdio: "pipe" });
    lintOk = true;
  } catch {}
  try {
    execSync("npm run typecheck", { cwd: root, stdio: "pipe" });
    typecheckOk = true;
  } catch {}
  try {
    execSync("npm run build", { cwd: root, stdio: "pipe" });
    buildOk = true;
  } catch {}

  const browser = await chromium.launch({ headless: true });
  await capturePrimary(browser);
  for (const key of ["320x568", "375x667", "430x932", "desktop-1440"]) {
    await captureVp(browser, key);
  }
  await browser.close();
  await contactSheet();

  const summary = {
    phase: "11-blocker-fix",
    preserved: ["a0ed8e7", "f540eb8", "53cc956", "d7a391e"],
    frozen: ["family", "venue"],
    capturedAt: new Date().toISOString(),
    lintOk,
    typecheckOk,
    buildOk,
  };
  fs.writeFileSync(path.join(out, "metrics/summary.json"), JSON.stringify(summary, null, 2));
  log("done", summary);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
