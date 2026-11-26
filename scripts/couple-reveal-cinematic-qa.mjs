import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve(
  "docs/diagnostics/illustrated-v2/stage-b-motion-repair/couple-cinematic",
);

async function ensureDownstream(page) {
  for (let i = 0; i < 80; i++) {
    if (await page.locator("#royal-sacred-blessings").count()) return true;
    const btn = page
      .locator("button")
      .filter({ hasText: /open|enter|begin|continue/i })
      .first();
    if (await btn.count()) await btn.click({ force: true }).catch(() => {});
    const vp = page.viewportSize();
    await page
      .mouse.click(
        Math.floor((vp?.width || 390) / 2),
        Math.floor((vp?.height || 844) * 0.82),
      )
      .catch(() => {});
    await page.waitForTimeout(350);
  }
  return Boolean(await page.locator("#royal-sacred-blessings").count());
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.join(OUT, "video"), { recursive: true });

// Preserve prior settled frame as before if available
try {
  await fs.copyFile(
    path.resolve(
      "docs/diagnostics/illustrated-v2/stage-b-motion-repair/couple-final/couple-4s.png",
    ),
    path.join(OUT, "BEFORE-settled-390.png"),
  );
} catch {}

const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "no-preference",
  recordVideo: {
    dir: path.join(OUT, "video"),
    size: { width: 390, height: 844 },
  },
});
const page = await context.newPage();
await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 90000 });
if (!(await ensureDownstream(page))) {
  console.error("downstream blocked");
  await context.close();
  await browser.close();
  process.exit(1);
}

await page.addStyleTag({
  content: `
    .entrance-scene-spacer{display:none!important}
    .entrance-shell, .grand-entrance, .cinematic-handoff{
      display:none!important; visibility:hidden!important; opacity:0!important;
    }
  `,
});

await page.evaluate(() => {
  document
    .getElementById("royal-family-bride")
    ?.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(400);
await page.evaluate(() => {
  document
    .getElementById("royal-couple-reveal")
    ?.scrollIntoView({ block: "start" });
});

const times = [0, 1, 2, 3, 5];
const t0 = Date.now();
const boxes = [];
for (const t of times) {
  const wait = t * 1000 - (Date.now() - t0);
  if (wait > 0) await page.waitForTimeout(wait);
  await page.locator("#royal-couple-reveal").screenshot({
    path: path.join(OUT, `couple-${t}s.png`),
  });
  const box = await page.evaluate(() => {
    const section = document.querySelector("#royal-couple-reveal");
    const safe = section?.querySelector(".royal-couple-title-safe");
    const names = [...(section?.querySelectorAll(".royal-couple-name") || [])];
    const sr = section?.getBoundingClientRect();
    const safeR = safe?.getBoundingClientRect();
    return {
      titleBottomPct:
        safeR && sr
          ? +(((safeR.bottom - sr.top) / sr.height) * 100).toFixed(1)
          : null,
      nameOpacity: names.map((n) => getComputedStyle(n).opacity),
      nameText: names.map((n) => n.textContent?.trim()),
      fontSize: names[0] ? getComputedStyle(names[0]).fontSize : null,
    };
  });
  boxes.push({ t, ...box });
}

await page.waitForTimeout(800);
await context.close();

await fs.writeFile(
  path.join(OUT, "bbox-metrics.json"),
  JSON.stringify({ boxes, at: new Date().toISOString() }, null, 2),
);

try {
  const { default: sharp } = await import("sharp");
  const after = path.join(OUT, "couple-5s.png");
  await fs.copyFile(after, path.join(OUT, "AFTER-settled-390.png"));

  const diffs = [];
  for (let i = 0; i < times.length - 1; i++) {
    const a = await sharp(path.join(OUT, `couple-${times[i]}s.png`))
      .resize(195, 422, { fit: "cover" })
      .raw()
      .toBuffer({ resolveWithObject: true });
    const b = await sharp(path.join(OUT, `couple-${times[i + 1]}s.png`))
      .resize(195, 422, { fit: "cover" })
      .raw()
      .toBuffer({ resolveWithObject: true });
    let sum = 0;
    const n = Math.min(a.data.length, b.data.length);
    for (let p = 0; p < n; p++) sum += Math.abs(a.data[p] - b.data[p]);
    diffs.push({
      from: `${times[i]}s`,
      to: `${times[i + 1]}s`,
      meanAbs: +(sum / n).toFixed(3),
    });
  }

  const thumbs = await Promise.all(
    times.map((t) =>
      sharp(path.join(OUT, `couple-${t}s.png`))
        .resize(140, 304, { fit: "cover" })
        .png()
        .toBuffer(),
    ),
  );
  await sharp({
    create: {
      width: 5 * 140 + 24,
      height: 340,
      channels: 3,
      background: { r: 26, g: 16, b: 12 },
    },
  })
    .composite(
      thumbs.map((input, i) => ({
        input,
        left: 12 + i * 140,
        top: 18,
      })),
    )
    .png()
    .toFile(path.join(OUT, "COUPLE-MOTION-0-1-2-3-5S.png"));

  const beforePath = path.join(OUT, "BEFORE-settled-390.png");
  try {
    const b = await sharp(beforePath)
      .resize(195, 422, { fit: "cover" })
      .png()
      .toBuffer();
    const a = await sharp(after)
      .resize(195, 422, { fit: "cover" })
      .png()
      .toBuffer();
    await sharp({
      create: {
        width: 410,
        height: 450,
        channels: 3,
        background: { r: 26, g: 16, b: 12 },
      },
    })
      .composite([
        { input: b, left: 10, top: 20 },
        { input: a, left: 205, top: 20 },
      ])
      .png()
      .toFile(path.join(OUT, "BEFORE-VS-AFTER.png"));
  } catch {}

  await fs.writeFile(
    path.join(OUT, "motion-diff.json"),
    JSON.stringify({ diffs, at: new Date().toISOString() }, null, 2),
  );
} catch (e) {
  console.warn("sheets skipped", e.message);
}

await browser.close();
console.log("couple-cinematic QA →", OUT);
