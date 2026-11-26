import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.QA_BASE || "http://127.0.0.1:3000";
const OUT = path.resolve(
  "docs/diagnostics/illustrated-v2/stage-b-motion-repair/couple-final",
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
      .mouse.click(Math.floor((vp?.width || 390) / 2), Math.floor((vp?.height || 844) * 0.82))
      .catch(() => {});
    await page.waitForTimeout(350);
  }
  return Boolean(await page.locator("#royal-sacred-blessings").count());
}

const browser = await chromium.launch();
await fs.mkdir(OUT, { recursive: true });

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
const ready = await ensureDownstream(page);
if (!ready) {
  console.error("downstream blocked");
  await context.close();
  await browser.close();
  process.exit(1);
}

await page.addStyleTag({
  content: `
    .entrance-scene-spacer{display:none!important}
    .entrance-shell, .grand-entrance, [data-grand-entrance], .cinematic-handoff{
      display:none!important; visibility:hidden!important; opacity:0!important; pointer-events:none!important;
    }
  `,
});

// Park on previous scene so Couple inView can retrigger
await page.evaluate(() => {
  document.getElementById("royal-family-bride")?.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(400);

// Snap Couple flush to viewport top — start the cinematic clock
await page.evaluate(() => {
  document.getElementById("royal-couple-reveal")?.scrollIntoView({ block: "start" });
});

const times = [0, 1, 2, 3, 4];
const t0 = Date.now();
for (const t of times) {
  const wait = t * 1000 - (Date.now() - t0);
  if (wait > 0) await page.waitForTimeout(wait);
  await page.locator("#royal-couple-reveal").screenshot({
    path: path.join(OUT, `couple-${t}s.png`),
  });
}

// Hold for continuous preview tail
await page.waitForTimeout(1200);
await context.close();

try {
  const { default: sharp } = await import("sharp");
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
        .resize(156, 338, { fit: "cover" })
        .png()
        .toBuffer(),
    ),
  );
  await sharp({
    create: {
      width: 5 * 156 + 24,
      height: 370,
      channels: 3,
      background: { r: 26, g: 16, b: 12 },
    },
  })
    .composite(
      thumbs.map((input, i) => ({
        input,
        left: 12 + i * 156,
        top: 20,
      })),
    )
    .png()
    .toFile(path.join(OUT, "COUPLE-MOTION-0-TO-4S.png"));

  await fs.writeFile(
    path.join(OUT, "motion-diff.json"),
    JSON.stringify({ diffs, at: new Date().toISOString() }, null, 2),
  );
} catch (e) {
  console.warn("diff sheet skipped", e.message);
}

await browser.close();
console.log("couple-final QA written to", OUT);
