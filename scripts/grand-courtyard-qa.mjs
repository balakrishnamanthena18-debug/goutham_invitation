#!/usr/bin/env node
/**
 * Grand Temple Courtyard entrance QA.
 * Prefer production: npm run build && npm start
 * Run: QA_BASE=http://127.0.0.1:3000 node scripts/grand-courtyard-qa.mjs
 */
import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve("docs/diagnostics/grand-courtyard-entrance");

async function waitReady(page) {
  await page.waitForSelector("#grand-entrance", { timeout: 60000 });
  await page.waitForSelector('[data-entrance-mode="temple-courtyard"]', {
    timeout: 30000,
  });
  await page.waitForSelector('[data-courtyard-living="true"]', {
    timeout: 30000,
  });
  await page.waitForTimeout(900);
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.join(OUT, "frames"), { recursive: true });
await fs.mkdir(path.join(OUT, "journey"), { recursive: true });
await fs.mkdir(path.join(OUT, "viewports"), { recursive: true });
await fs.mkdir(path.join(OUT, "video"), { recursive: true });

const results = {
  base: BASE,
  capturedAt: new Date().toISOString(),
  living: null,
  frames: [],
  journey: [],
  viewports: [],
  video: null,
  errors: [],
  finalPhase: null,
  courtyardPhase: null,
};

{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
    recordVideo: {
      dir: path.join(OUT, "video"),
      size: { width: 390, height: 844 },
    },
  });
  const page = await context.newPage();
  page.on("pageerror", (err) => results.errors.push(String(err)));

  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await waitReady(page);

  results.living = await page.evaluate(() => ({
    living: !!document.querySelector('[data-courtyard-living="true"]'),
    overlays: document.querySelectorAll(".courtyard-overlay").length,
    petals: document.querySelectorAll(".courtyard-petal").length,
    muggu: !!document.querySelector(".courtyard-muggu"),
    mode: document
      .querySelector("#entrance-integration-boundary")
      ?.getAttribute("data-entrance-mode"),
  }));

  await page.screenshot({
    path: path.join(OUT, "frames", "01-initial.png"),
    fullPage: false,
  });
  results.frames.push("01-initial.png");

  await page.waitForTimeout(2000);
  await page.screenshot({
    path: path.join(OUT, "frames", "02-ambient-2s.png"),
    fullPage: false,
  });
  results.frames.push("02-ambient-2s.png");

  await page
    .locator('button[aria-label="Open the wedding invitation"]')
    .hover()
    .catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(OUT, "frames", "03-button-ready.png"),
    fullPage: false,
  });
  results.frames.push("03-button-ready.png");

  await page
    .locator('button[aria-label="Open the wedding invitation"]')
    .click({ force: true });

  const marks = [
    { t: 700, name: "04-journey-25" },
    { t: 1600, name: "05-journey-50" },
    { t: 2600, name: "06-journey-75" },
    { t: 3400, name: "07-mandap-approach" },
    { t: 4300, name: "08-illustrated-transition" },
    { t: 5600, name: "09-sacred-ganesha" },
  ];
  const t0 = Date.now();
  for (const mark of marks) {
    const wait = mark.t - (Date.now() - t0);
    if (wait > 0) await page.waitForTimeout(wait);
    const file = `${mark.name}.png`;
    await page.screenshot({
      path: path.join(OUT, "journey", file),
      fullPage: false,
    });
    results.journey.push(file);
    await page.screenshot({
      path: path.join(OUT, "frames", file),
      fullPage: false,
    });
    results.frames.push(file);
  }

  await page.waitForTimeout(1200);
  results.finalPhase = await page
    .locator("#entrance-integration-boundary")
    .getAttribute("data-phase");
  results.courtyardPhase = await page
    .locator("#entrance-integration-boundary")
    .getAttribute("data-courtyard-phase");

  await context.close();
  const vids = await fs.readdir(path.join(OUT, "video"));
  const webm = vids.find((f) => f.endsWith(".webm"));
  if (webm) {
    const dest = path.join(OUT, "video", "full-courtyard-entrance-390.webm");
    try {
      await fs.rename(path.join(OUT, "video", webm), dest);
    } catch {
      await fs.copyFile(path.join(OUT, "video", webm), dest);
    }
    results.video = "video/full-courtyard-entrance-390.webm";
  }
}

for (const vp of [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
]) {
  const context = await browser.newContext({
    viewport: { width: vp[0], height: vp[1] },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await waitReady(page);
  await page.waitForTimeout(700);
  const file = `closed-${vp[0]}x${vp[1]}.png`;
  await page.screenshot({
    path: path.join(OUT, "viewports", file),
    fullPage: false,
  });
  results.viewports.push(file);
  await context.close();
}

await fs.writeFile(
  path.join(OUT, "qa-results.json"),
  JSON.stringify(results, null, 2),
);
await browser.close();
console.log(JSON.stringify(results, null, 2));
