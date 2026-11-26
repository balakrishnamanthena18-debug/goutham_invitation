#!/usr/bin/env node
/**
 * Grand living temple entrance QA — frames + full interaction recording.
 * Run with: node scripts/grand-entrance-qa.mjs
 * Requires: npm run dev on QA_BASE (default http://127.0.0.1:3000)
 */
import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve("docs/diagnostics/grand-entrance-v1");

async function waitForEntrance(page) {
  await page.waitForSelector("#grand-entrance", { timeout: 60000 });
  await page.waitForSelector('[data-living-entrance="true"]', {
    timeout: 30000,
  });
  // Ensure client hydration completed (production-safe).
  await page.waitForFunction(() => {
    const btn = document.querySelector(
      'button[aria-label="Open the wedding invitation"]',
    );
    return Boolean(btn) && !btn.disabled;
  }, { timeout: 30000 });
  await page.waitForTimeout(800);
}

async function openInvitation(page) {
  const btn = page.locator(
    'button[aria-label="Open the wedding invitation"]',
  );
  await btn.waitFor({ state: "visible", timeout: 15000 });
  await btn.click({ force: true });
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.join(OUT, "frames"), { recursive: true });
await fs.mkdir(path.join(OUT, "doors"), { recursive: true });
await fs.mkdir(path.join(OUT, "video"), { recursive: true });
await fs.mkdir(path.join(OUT, "viewports"), { recursive: true });

const viewports = [
  { w: 320, h: 568, name: "320x568" },
  { w: 375, h: 667, name: "375x667" },
  { w: 390, h: 844, name: "390x844" },
  { w: 430, h: 932, name: "430x932" },
  { w: 768, h: 1024, name: "768x1024" },
  { w: 1440, h: 900, name: "1440x900" },
];

const results = {
  base: BASE,
  capturedAt: new Date().toISOString(),
  livingLayers: null,
  frames: [],
  doors: [],
  viewports: [],
  video: null,
  errors: [],
};

// —— Primary cinematic capture @ 390×844 ——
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
  await waitForEntrance(page);

  results.livingLayers = await page.evaluate(() => {
    const root = document.querySelector('[data-living-entrance="true"]');
    if (!root) return null;
    return {
      overlayCount: root.querySelectorAll(".living-overlay").length,
      hasMuggu: Boolean(root.querySelector(".living-muggu")),
      hasLightBreath: Boolean(root.querySelector(".living-light-breath")),
      classes: [...root.classList],
    };
  });

  // 1) Initial closed
  await page.screenshot({
    path: path.join(OUT, "frames", "01-closed-initial.png"),
    fullPage: false,
  });
  results.frames.push("01-closed-initial.png");

  // 2) After ~2s idle life
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: path.join(OUT, "frames", "02-closed-after-2s.png"),
    fullPage: false,
  });
  results.frames.push("02-closed-after-2s.png");

  // 3) Button focus / interaction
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

  await openInvitation(page);

  // Door intermediate frames while sequence runs (~4.6s doors+hold)
  const doorMarks = [
    { t: 700, name: "04-doors-25" },
    { t: 1400, name: "05-doors-50" },
    { t: 2100, name: "06-doors-75" },
    { t: 2800, name: "07-doors-open" },
    { t: 3800, name: "08-camera-enter" },
    { t: 4800, name: "09-threshold" },
    { t: 6200, name: "10-ganesha-handoff" },
  ];
  const t0 = Date.now();
  for (const mark of doorMarks) {
    const wait = mark.t - (Date.now() - t0);
    if (wait > 0) await page.waitForTimeout(wait);
    const file = `${mark.name}.png`;
    await page.screenshot({
      path: path.join(OUT, "doors", file),
      fullPage: false,
    });
    results.doors.push(file);
    // Also mirror key stages into frames/
    if (
      [
        "04-doors-25",
        "05-doors-50",
        "07-doors-open",
        "08-camera-enter",
        "10-ganesha-handoff",
      ].includes(mark.name)
    ) {
      await page.screenshot({
        path: path.join(OUT, "frames", `${file}`),
        fullPage: false,
      });
      results.frames.push(file);
    }
  }

  // Hold for handoff settle + Ganesha
  await page.waitForTimeout(1800);
  await page.screenshot({
    path: path.join(OUT, "frames", "11-sacred-ganesha.png"),
    fullPage: false,
  });
  results.frames.push("11-sacred-ganesha.png");

  const phase = await page
    .locator("#entrance-integration-boundary")
    .getAttribute("data-phase")
    .catch(() => null);
  results.finalPhase = phase;

  await context.close();
  const vids = await fs.readdir(path.join(OUT, "video"));
  const webm = vids.find((f) => f.endsWith(".webm"));
  if (webm) {
    const dest = path.join(OUT, "video", "full-entrance-390.webm");
    await fs.rename(path.join(OUT, "video", webm), dest).catch(async () => {
      await fs.copyFile(path.join(OUT, "video", webm), dest);
    });
    results.video = "video/full-entrance-390.webm";
  }
}

// —— Viewport closed-door contact shots ——
for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await waitForEntrance(page);
  await page.waitForTimeout(900);
  const file = `closed-${vp.name}.png`;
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
