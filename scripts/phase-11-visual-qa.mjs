#!/usr/bin/env node
/**
 * Phase 11 targeted refinement — before/after + live door frames.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outRoot = path.join(root, "docs/diagnostics/phase-11-refinement");
const prior = path.join(root, "docs/diagnostics/final-visual-review");
const BASE = process.env.P11_BASE || "http://localhost:3000/";

const VIEWPORTS = {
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
    "after/430x932",
    "after/375x667",
    "after/320x568",
    "after/desktop-1440",
    "doors-live",
    "metrics",
  ]) {
    fs.mkdirSync(path.join(outRoot, d), { recursive: true });
  }
}

function copyBefore() {
  const map = {
    "doors-closed": "mobile-390/01-entrance-closed.png",
    "doors-50": "mobile-390/03-doors-50.png",
    "doors-live-mid": "mobile-390/05b-doors-live-mid.png",
    "doors-open": "mobile-390/05-doors-fully-open.png",
    "handoff-mid": "transitions/06-handoff-mid.png",
    "blessings": "mobile-390/07-divine-blessings.png",
    "family-groom": "mobile-390/11-family-groom.png",
    "family-bride": "mobile-390/12-family-bride.png",
    "sacred": "mobile-390/13-sacred-beginning.png",
    "venue": "mobile-390/18-venue.png",
  };
  for (const [name, rel] of Object.entries(map)) {
    const src = path.join(prior, rel);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(outRoot, "before", `${name}.png`));
    }
  }
}

async function settled(page, ms = 450) {
  await page.waitForTimeout(ms);
  try {
    await page.evaluate(() => document.fonts?.ready);
  } catch {}
}

async function shot(page, rel) {
  const file = path.join(outRoot, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, animations: "disabled", timeout: 15000 });
  log("shot", rel);
}

async function clickOpen(page) {
  const btn = page.getByRole("button", {
    name: /open the (wedding )?invitation/i,
  });
  if ((await btn.count()) > 0) {
    await btn.first().click({ timeout: 5000 });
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

async function captureViewport(browser, key, vp, { liveDoors = false } = {}) {
  const context = await browser.newContext({
    viewport: vp,
    deviceScaleFactor: key.startsWith("desktop") ? 1 : 2,
    reducedMotion: "no-preference",
    colorScheme: "light",
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: null });
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settled(page, 900);

  const folder = `after/${key}`;
  await shot(page, `${folder}/01-entrance-closed.png`);

  if (liveDoors && key === "390x844") {
    const opened = await clickOpen(page);
    if (opened) {
      // Sample live intermediate frames during door swing + camera
      const marks = [550, 950, 1400, 1900, 2500, 3200];
      let elapsed = 0;
      for (let i = 0; i < marks.length; i++) {
        await page.waitForTimeout(marks[i] - elapsed);
        elapsed = marks[i];
        await shot(page, `doors-live/live-frame-0${i + 1}.png`);
      }
      await waitBlessings(page, 10000);
      await settled(page, 600);
      await shot(page, `${folder}/07-divine-blessings.png`);
      await shot(page, `doors-live/handoff-settled.png`);
    }
  } else {
    await clickOpen(page);
    await waitBlessings(page, 14000);
    await settled(page, 700);
    await shot(page, `${folder}/07-divine-blessings.png`);
  }

  await unlock(page);
  await scrollToId(page, "family-introduction");
  await shot(page, `${folder}/11-family-groom.png`);
  await page.evaluate(() => window.scrollBy(0, Math.round(window.innerHeight * 0.72)));
  await settled(page, 300);
  await shot(page, `${folder}/12-family-bride.png`);

  await scrollToId(page, "sacred-beginning");
  await shot(page, `${folder}/13-sacred-beginning.png`);

  await scrollToId(page, "wedding-venue");
  await shot(page, `${folder}/18-venue.png`);

  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  });

  await context.close();
  return { key, overflow };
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
  } catch (e) {
    log("build failed", String(e).slice(0, 200));
  }

  const browser = await chromium.launch({ headless: true });
  const results = [];
  results.push(await captureViewport(browser, "390x844", VIEWPORTS["390x844"], { liveDoors: true }));
  for (const key of ["320x568", "375x667", "430x932", "desktop-1440"]) {
    results.push(await captureViewport(browser, key, VIEWPORTS[key]));
  }
  await browser.close();

  const summary = {
    checkpointBase: "a0ed8e7",
    phase: 11,
    capturedAt: new Date().toISOString(),
    lintOk,
    typecheckOk,
    buildOk,
    results,
  };
  fs.writeFileSync(
    path.join(outRoot, "metrics/summary.json"),
    JSON.stringify(summary, null, 2),
  );
  log("done", JSON.stringify({ lintOk, typecheckOk, buildOk, viewports: results.length }));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
