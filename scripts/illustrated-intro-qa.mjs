#!/usr/bin/env node
import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve("docs/diagnostics/illustrated-intro-v1");

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.join(OUT, "frames"), { recursive: true });
await fs.mkdir(path.join(OUT, "video"), { recursive: true });

const results = {
  base: BASE,
  capturedAt: new Date().toISOString(),
  mode: null,
  frames: [],
  video: null,
  errors: [],
  finalPhase: null,
};

const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "no-preference",
  recordVideo: {
    dir: path.join(OUT, "video"),
    size: { width: 390, height: 844 },
  },
});
const page = await context.newPage();
page.on("pageerror", (e) => results.errors.push(String(e)));

await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForSelector('[data-entrance-mode="illustrated-sacred"]', {
  timeout: 30000,
});
await page.waitForTimeout(900);

results.mode = await page
  .locator("#entrance-integration-boundary")
  .getAttribute("data-entrance-mode");

await page.screenshot({
  path: path.join(OUT, "frames", "01-intro-idle.png"),
});
results.frames.push("01-intro-idle.png");
await page.waitForTimeout(1800);
await page.screenshot({
  path: path.join(OUT, "frames", "02-intro-ambient.png"),
});
results.frames.push("02-intro-ambient.png");

await page
  .locator('button[aria-label="Open the wedding invitation"]')
  .click({ force: true });

await page.waitForTimeout(900);
await page.screenshot({
  path: path.join(OUT, "frames", "03-opening.png"),
});
results.frames.push("03-opening.png");

await page.waitForTimeout(1800);
await page.screenshot({
  path: path.join(OUT, "frames", "04-sacred-arrival.png"),
});
results.frames.push("04-sacred-arrival.png");

results.finalPhase = await page
  .locator("#entrance-integration-boundary")
  .getAttribute("data-phase");

await context.close();
const vids = await fs.readdir(path.join(OUT, "video"));
const webm = vids.find((f) => f.endsWith(".webm"));
if (webm) {
  const dest = path.join(OUT, "video", "illustrated-intro-390.webm");
  await fs.copyFile(path.join(OUT, "video", webm), dest);
  results.video = "video/illustrated-intro-390.webm";
}

await fs.writeFile(
  path.join(OUT, "qa-results.json"),
  JSON.stringify(results, null, 2),
);
await browser.close();
console.log(JSON.stringify(results, null, 2));
