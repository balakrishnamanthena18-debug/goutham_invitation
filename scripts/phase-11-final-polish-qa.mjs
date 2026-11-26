#!/usr/bin/env node
/**
 * Phase 11 final polish — before/after + door intermediates + contact sheet.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outRoot = path.join(root, "docs/diagnostics/phase-11-final-polish");
const priorAfter = path.join(root, "docs/diagnostics/phase-11-refinement/after/390x844");
const priorDoors = path.join(root, "docs/diagnostics/phase-11-refinement/doors-live");
const BASE = process.env.P11_BASE || "http://localhost:3011/";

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
    "after/320x568",
    "after/375x667",
    "after/430x932",
    "after/desktop-1440",
    "doors",
    "metrics",
  ]) {
    fs.mkdirSync(path.join(outRoot, d), { recursive: true });
  }
}

function copyBefore() {
  const map = {
    "01-entrance-closed": path.join(priorAfter, "01-entrance-closed.png"),
    "07-divine-blessings": path.join(priorAfter, "07-divine-blessings.png"),
    "11-family-groom": path.join(priorAfter, "11-family-groom.png"),
    "13-sacred-beginning": path.join(priorAfter, "13-sacred-beginning.png"),
    "18-venue": path.join(priorAfter, "18-venue.png"),
    "doors-live-mid": path.join(priorDoors, "live-frame-02.png"),
  };
  for (const [name, src] of Object.entries(map)) {
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(outRoot, "before", `${name}.png`));
    }
  }
}

async function settled(page, ms = 400) {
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
  return file;
}

async function forceDoors(page, fraction) {
  const left = 88 * fraction;
  const right = -88 * fraction;
  await page.evaluate(
    ({ left, right, fraction }) => {
      const leaves = document.querySelectorAll(".entrance-door-leaf");
      const apply = (el, deg) => {
        if (!el) return;
        el.style.transform = `perspective(1400px) rotateY(${deg}deg)`;
      };
      apply(leaves[0], left);
      apply(leaves[1], right);
      const region = document.querySelector(
        '[aria-label*="Wedding invitation entrance" i]',
      );
      if (region && fraction > 0.05) {
        region.querySelectorAll("h1, p, button").forEach((n) => {
          if (n.getAttribute("aria-label")?.includes("Skip")) return;
          n.style.opacity = String(Math.max(0, 1 - fraction * 1.2));
        });
      }
    },
    { left, right, fraction },
  );
  await page.waitForTimeout(100);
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

async function capturePrimary(browser) {
  const vp = VIEWPORTS["390x844"];
  const context = await browser.newContext({
    viewport: vp,
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settled(page, 900);

  await shot(page, "after/390x844/01-entrance-closed.png");
  await shot(page, "doors/01-closed.png");

  await forceDoors(page, 0.25);
  await shot(page, "doors/02-doors-25.png");
  await forceDoors(page, 0.5);
  await shot(page, "doors/03-doors-50.png");
  await forceDoors(page, 0.75);
  await shot(page, "doors/04-doors-75.png");

  // Reload for clean live sequence
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settled(page, 800);
  await clickOpen(page);
  const marks = [500, 900, 1400, 1900, 2600];
  let elapsed = 0;
  for (let i = 0; i < marks.length; i++) {
    await page.waitForTimeout(marks[i] - elapsed);
    elapsed = marks[i];
    await shot(page, `doors/live-0${i + 1}.png`);
  }
  await waitBlessings(page, 10000);
  await settled(page, 700);
  await shot(page, "after/390x844/05-doors-open-settled.png");
  await shot(page, "after/390x844/07-divine-blessings.png");

  await unlock(page);
  await scrollToId(page, "family-introduction");
  await shot(page, "after/390x844/11-family-groom.png");
  await page.evaluate(() => window.scrollBy(0, Math.round(window.innerHeight * 0.7)));
  await settled(page, 280);
  await shot(page, "after/390x844/12-family-bride.png");
  await scrollToId(page, "sacred-beginning");
  await shot(page, "after/390x844/13-sacred-beginning.png");
  await scrollToId(page, "wedding-venue");
  await shot(page, "after/390x844/18-venue.png");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth + 1,
  );
  await context.close();
  return { overflow };
}

async function captureViewport(browser, key) {
  const vp = VIEWPORTS[key];
  const context = await browser.newContext({
    viewport: vp,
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
  await shot(page, `after/${key}/07-divine-blessings.png`);
  await unlock(page);
  await scrollToId(page, "family-introduction");
  await shot(page, `after/${key}/11-family.png`);
  await scrollToId(page, "sacred-beginning");
  await shot(page, `after/${key}/13-sacred.png`);
  await scrollToId(page, "wedding-venue");
  await shot(page, `after/${key}/18-venue.png`);
  await context.close();
}

async function contactSheet() {
  const files = [
    "after/390x844/01-entrance-closed.png",
    "doors/03-doors-50.png",
    "doors/live-02.png",
    "after/390x844/07-divine-blessings.png",
    "after/390x844/11-family-groom.png",
    "after/390x844/13-sacred-beginning.png",
    "after/390x844/18-venue.png",
  ].map((f) => path.join(outRoot, f));
  const existing = files.filter((f) => fs.existsSync(f));
  if (existing.length < 2) return;
  const thumbs = await Promise.all(
    existing.map(async (f) => {
      const buf = await sharp(f).resize({ width: 280, height: 500, fit: "cover" }).png().toBuffer();
      return buf;
    }),
  );
  const cols = existing.length;
  const w = 280 * cols;
  const h = 500;
  const composites = thumbs.map((input, i) => ({
    input,
    left: i * 280,
    top: 0,
  }));
  await sharp({
    create: { width: w, height: h, channels: 3, background: "#1a100c" },
  })
    .composite(composites)
    .png()
    .toFile(path.join(outRoot, "contact-sheet-390.png"));
  log("contact-sheet written");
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
  const primary = await capturePrimary(browser);
  for (const key of ["320x568", "375x667", "430x932", "desktop-1440"]) {
    await captureViewport(browser, key);
  }
  await browser.close();
  await contactSheet();

  const summary = {
    phase: "11-final-polish",
    preservedCheckpoints: ["a0ed8e7", "f540eb8", "53cc956"],
    capturedAt: new Date().toISOString(),
    lintOk,
    typecheckOk,
    buildOk,
    overflow390: primary.overflow,
  };
  fs.writeFileSync(
    path.join(outRoot, "metrics/summary.json"),
    JSON.stringify(summary, null, 2),
  );
  log("done", summary);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
