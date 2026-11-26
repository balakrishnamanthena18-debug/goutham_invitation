import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve("docs/diagnostics/illustrated-v2/stage-b-qa");
const VIEWPORTS = [
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "1440x900", width: 1440, height: 900 },
];

const SCENES = [
  "royal-sacred-blessings",
  "royal-family-hosts",
  "royal-family-bride",
  "royal-couple-reveal",
  "royal-jeelakarra",
  "royal-mangalyadharana",
  "royal-talambralu",
  "royal-homam",
  "royal-saptapadi",
  "royal-date-muhurtham",
  "royal-finale-venue",
];

async function ensureDownstream(page) {
  for (let i = 0; i < 70; i++) {
    if (await page.locator("#royal-sacred-blessings").count()) return true;
    const btn = page
      .locator("button")
      .filter({ hasText: /open|enter|begin|continue/i })
      .first();
    if (await btn.count()) await btn.click({ force: true }).catch(() => {});
    await page.mouse.click(195, 700).catch(() => {});
    await page.waitForTimeout(400);
  }
  return Boolean(await page.locator("#royal-sacred-blessings").count());
}

async function captureViewport(browser, vp) {
  const dir = path.join(OUT, vp.name);
  await fs.mkdir(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  const ready = await ensureDownstream(page);
  if (!ready) {
    await page.screenshot({
      path: path.join(dir, "00-entrance-blocked.png"),
      fullPage: false,
    });
    await context.close();
    return { vp: vp.name, ready: false };
  }

  await page.addStyleTag({
    content: `
      .entrance-scene-spacer{display:none!important}
      [data-scene-locked="true"] .grand-entrance, .grand-entrance[data-locked]{pointer-events:none}
    `,
  });

  const timings = [];
  for (const id of SCENES) {
    const el = page.locator(`#${id}`);
    if (!(await el.count())) continue;
    const t0 = Date.now();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(280);
    await el.screenshot({
      path: path.join(dir, `${id}.png`),
      animations: "disabled",
    });
    timings.push({ id, ms: Date.now() - t0 });
  }

  if (vp.name === "390x844") {
    await page.screenshot({
      path: path.join(dir, "full-page.png"),
      fullPage: true,
      animations: "disabled",
    });
  }

  await context.close();
  return { vp: vp.name, ready: true, timings };
}

async function recordScroll(browser) {
  const videoDir = path.join(OUT, "video");
  await fs.mkdir(videoDir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    recordVideo: { dir: videoDir, size: { width: 390, height: 844 } },
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(800);
  const btn = page.locator("button").filter({ hasText: /open|enter|begin/i }).first();
  if (await btn.count()) await btn.click().catch(() => {});
  await page.mouse.click(195, 720).catch(() => {});
  await page.waitForTimeout(2200);
  const ready = await ensureDownstream(page);
  if (ready) {
    for (const id of SCENES) {
      const el = page.locator(`#${id}`);
      if (!(await el.count())) continue;
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(650);
    }
  }
  await context.close();
  return ready;
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });
const results = [];
for (const vp of VIEWPORTS) {
  results.push(await captureViewport(browser, vp));
}
const recorded = await recordScroll(browser);
await browser.close();

try {
  const { default: sharp } = await import("sharp");
  const dir = path.join(OUT, "390x844");
  const files = [];
  for (const id of SCENES) {
    const p = path.join(dir, `${id}.png`);
    try {
      await fs.access(p);
      files.push(p);
    } catch {}
  }
  if (files.length) {
    const thumbs = await Promise.all(
      files.map((f) => sharp(f).resize(180, 390, { fit: "cover" }).png().toBuffer()),
    );
    const cols = 4;
    const rows = Math.ceil(thumbs.length / cols);
    const sheet = sharp({
      create: {
        width: cols * 180 + 24,
        height: rows * 390 + 48,
        channels: 3,
        background: { r: 26, g: 16, b: 12 },
      },
    });
    const composites = thumbs.map((input, i) => ({
      input,
      left: 12 + (i % cols) * 180,
      top: 36 + Math.floor(i / cols) * 390,
    }));
    await sheet
      .composite(composites)
      .png()
      .toFile(path.join(OUT, "CONTACT-SHEET-STAGE-B-390.png"));
  }
} catch (e) {
  console.warn("contact sheet skipped", e.message);
}

await fs.writeFile(
  path.join(OUT, "qa-results.json"),
  JSON.stringify({ base: BASE, results, recorded, at: new Date().toISOString() }, null, 2),
);
console.log(JSON.stringify({ results, recorded }, null, 2));
