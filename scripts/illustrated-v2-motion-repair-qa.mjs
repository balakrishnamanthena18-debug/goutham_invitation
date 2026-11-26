import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve("docs/diagnostics/illustrated-v2/stage-b-motion-repair");

const VIEWPORTS = [
  { name: "320x568", width: 320, height: 568 },
  { name: "375x667", width: 375, height: 667 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { width: 1440, height: 900, name: "1440x900" },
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

const MOTION_FOCUS = ["royal-couple-reveal", "royal-talambralu", "royal-homam", "royal-sacred-blessings"];

async function ensureDownstream(page) {
  for (let i = 0; i < 80; i++) {
    if (await page.locator("#royal-sacred-blessings").count()) return true;
    const btn = page
      .locator("button")
      .filter({ hasText: /open|enter|begin|continue/i })
      .first();
    if (await btn.count()) await btn.click({ force: true }).catch(() => {});
    await page.mouse.click(Math.floor(page.viewportSize().width / 2), Math.floor(page.viewportSize().height * 0.82)).catch(() => {});
    await page.waitForTimeout(350);
  }
  return Boolean(await page.locator("#royal-sacred-blessings").count());
}

async function captureCoupleTypography(browser) {
  const dir = path.join(OUT, "typography");
  await fs.mkdir(dir, { recursive: true });
  const results = [];
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      // Prefer reduced motion OFF for live type layout with fonts settled
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 90000 }).catch(async () => {
      await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
    });
    await page.waitForTimeout(600);
    const ready = await ensureDownstream(page);
    if (!ready) {
      results.push({ vp: vp.name, ready: false });
      await context.close();
      continue;
    }
    await page.addStyleTag({
      content: `.entrance-scene-spacer{display:none!important}`,
    });
    const el = page.locator("#royal-couple-reveal");
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(200);
    await el.screenshot({
      path: path.join(dir, `couple-reveal-${vp.name}.png`),
      animations: "disabled",
    });

    const metrics = await page.evaluate(() => {
      const section = document.querySelector("#royal-couple-reveal");
      const safe = section?.querySelector(".royal-couple-title-safe");
      const blessing = section?.querySelector(".royal-couple-blessing-safe");
      const names = [...(section?.querySelectorAll(".royal-couple-name") || [])];
      const sr = section?.getBoundingClientRect();
      const safeR = safe?.getBoundingClientRect();
      const blessR = blessing?.getBoundingClientRect();
      return {
        sectionH: sr?.height ?? null,
        safeBottomPct: safeR && sr ? +(((safeR.bottom - sr.top) / sr.height) * 100).toFixed(1) : null,
        blessingTopPct: blessR && sr ? +(((blessR.top - sr.top) / sr.height) * 100).toFixed(1) : null,
        nameTexts: names.map((n) => n.textContent?.trim()),
        safeMaxH: safe ? getComputedStyle(safe).maxHeight : null,
      };
    });
    results.push({ vp: vp.name, ready: true, metrics });
    await context.close();
  }
  await fs.writeFile(path.join(dir, "metrics.json"), JSON.stringify(results, null, 2));
  return results;
}

async function captureMotionTriptych(browser) {
  const dir = path.join(OUT, "motion-frames");
  await fs.mkdir(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  const ready = await ensureDownstream(page);
  if (!ready) {
    await context.close();
    return { ready: false };
  }
  await page.addStyleTag({ content: `.entrance-scene-spacer{display:none!important}` });

  for (const id of MOTION_FOCUS) {
    const el = page.locator(`#${id}`);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    await el.screenshot({ path: path.join(dir, `${id}-01-enter.png`) });
    await page.waitForTimeout(900);
    await el.screenshot({ path: path.join(dir, `${id}-02-mid.png`) });
    await page.waitForTimeout(1100);
    await el.screenshot({ path: path.join(dir, `${id}-03-settle.png`) });
  }
  await context.close();
  return { ready: true };
}

async function captureAllScenes(browser) {
  const dir = path.join(OUT, "390x844");
  await fs.mkdir(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  const ready = await ensureDownstream(page);
  if (!ready) {
    await context.close();
    return { ready: false };
  }
  await page.addStyleTag({ content: `.entrance-scene-spacer{display:none!important}` });
  for (const id of SCENES) {
    const el = page.locator(`#${id}`);
    if (!(await el.count())) continue;
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await el.screenshot({ path: path.join(dir, `${id}.png`) });
  }
  await context.close();
  return { ready: true };
}

async function recordJourney(browser) {
  const videoDir = path.join(OUT, "video");
  await fs.mkdir(videoDir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    recordVideo: { dir: videoDir, size: { width: 390, height: 844 } },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(900);
  const btn = page.locator("button").filter({ hasText: /open|enter|begin/i }).first();
  if (await btn.count()) await btn.click().catch(() => {});
  await page.mouse.click(195, 720).catch(() => {});
  await page.waitForTimeout(2800);
  const ready = await ensureDownstream(page);
  if (ready) {
    for (const id of SCENES) {
      const el = page.locator(`#${id}`);
      if (!(await el.count())) continue;
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
    }
  }
  await context.close();
  return ready;
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });

// Preserve before couple screenshot from prior Stage B if present
const beforeSrc = path.resolve(
  "docs/diagnostics/illustrated-v2/stage-b-qa/390x844/royal-couple-reveal.png",
);
try {
  await fs.mkdir(path.join(OUT, "typography"), { recursive: true });
  await fs.copyFile(beforeSrc, path.join(OUT, "typography", "couple-reveal-BEFORE-390x844.png"));
} catch {}

const typography = await captureCoupleTypography(browser);
const motion = await captureMotionTriptych(browser);
const scenes = await captureAllScenes(browser);
const recorded = await recordJourney(browser);
await browser.close();

try {
  const { default: sharp } = await import("sharp");
  const before = path.join(OUT, "typography", "couple-reveal-BEFORE-390x844.png");
  const after = path.join(OUT, "typography", "couple-reveal-390x844.png");
  const b = await sharp(before).resize(195, 422, { fit: "cover" }).png().toBuffer();
  const a = await sharp(after).resize(195, 422, { fit: "cover" }).png().toBuffer();
  await sharp({
    create: { width: 410, height: 460, channels: 3, background: { r: 26, g: 16, b: 12 } },
  })
    .composite([
      { input: b, left: 10, top: 28 },
      { input: a, left: 205, top: 28 },
    ])
    .png()
    .toFile(path.join(OUT, "typography", "COUPLE-BEFORE-VS-AFTER.png"));
} catch (e) {
  console.warn("before/after sheet skipped", e.message);
}

await fs.writeFile(
  path.join(OUT, "qa-results.json"),
  JSON.stringify({ base: BASE, typography, motion, scenes, recorded, at: new Date().toISOString() }, null, 2),
);
console.log(JSON.stringify({ typographyReady: typography.every((t) => t.ready), motion, scenes, recorded }, null, 2));
