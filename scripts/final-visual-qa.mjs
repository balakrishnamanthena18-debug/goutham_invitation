#!/usr/bin/env node
/**
 * Final visual QA — production homepage only. No redesign.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outRoot = path.join(root, "docs/diagnostics/final-visual-review");
const BASE = "http://localhost:3000/";

const VIEWPORTS = {
  "mobile-390": { width: 390, height: 844 },
  "mobile-430": { width: 430, height: 932 },
  "desktop-1440": { width: 1440, height: 900 },
};

function log(...a) {
  console.log(new Date().toISOString().slice(11, 19), ...a);
}

function ensureDirs() {
  for (const d of [
    "mobile-390",
    "mobile-430",
    "desktop-1440",
    "transitions",
    "reduced-motion",
    "metrics",
  ]) {
    fs.mkdirSync(path.join(outRoot, d), { recursive: true });
  }
}

async function settled(page, ms = 500) {
  await page.waitForTimeout(ms);
  try {
    await page.evaluate(() => document.fonts?.ready);
  } catch {}
}

async function shot(page, dir, name) {
  const file = path.join(outRoot, dir, `${name}.png`);
  await page.screenshot({ path: file, animations: "disabled", timeout: 15000 });
  log("shot", dir + "/" + name);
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
      // Fade entrance typography so doors are visible
      document.querySelectorAll("button, h1, p").forEach((el) => {
        const root = el.closest("section");
        if (!root || root.id) return;
      });
      const region = document.querySelector(
        '[aria-label*="Wedding invitation entrance" i]',
      );
      if (region && fraction > 0.1) {
        region.querySelectorAll("h1, p, button").forEach((n) => {
          n.style.opacity = String(Math.max(0, 1 - fraction * 1.15));
        });
      }
    },
    { left, right, fraction },
  );
  await page.waitForTimeout(80);
}

async function clickOpen(page) {
  try {
    const btn = page.getByRole("button", {
      name: /open the (wedding )?invitation/i,
    });
    if ((await btn.count()) > 0) {
      await btn.first().click({ timeout: 5000 });
      return true;
    }
  } catch (e) {
    log("open click failed", String(e).slice(0, 120));
  }
  return false;
}

async function waitBlessings(page, ms = 10000) {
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

async function unlockScroll(page) {
  await page.evaluate(() => {
    document.documentElement.style.overflow = "auto";
    document.body.style.overflow = "auto";
    document.documentElement.classList.remove("entrance-scroll-lock");
    document.body.classList.remove("entrance-scroll-lock");
  });
}

async function scrollId(page, id) {
  await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  }, id);
  await settled(page, 400);
}

async function collectMetrics(page, sectionId) {
  return page.evaluate((sectionId) => {
    const contrastRatio = (fg, bg) => {
      const lum = (c) => {
        const s = c.map((v) => {
          v /= 255;
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
      };
      return (
        (Math.max(lum(fg), lum(bg)) + 0.05) /
        (Math.min(lum(fg), lum(bg)) + 0.05)
      );
    };
    const parseRgb = (str) => {
      const m = String(str || "").match(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/,
      );
      if (!m) return null;
      return {
        rgb: [Number(m[1]), Number(m[2]), Number(m[3])],
        a: m[4] === undefined ? 1 : Number(m[4]),
        raw: str,
      };
    };

    const section = document.getElementById(sectionId);
    if (!section) return { sectionId, found: false };
    const cs = getComputedStyle(section);
    const rect = section.getBoundingClientRect();
    const stage =
      section.querySelector('[class*="stage-frame"]') || section;
    const stageRect = stage.getBoundingClientRect();

    const texts = [...section.querySelectorAll("h1,h2,h3,p,button,a")]
      .filter((el) => (el.textContent || "").trim().length > 1)
      .slice(0, 10)
      .map((el) => {
        const s = getComputedStyle(el);
        const color = parseRgb(s.color);
        let bgEl = el;
        let bg = parseRgb(s.backgroundColor);
        while (bgEl && (!bg || bg.a < 0.25)) {
          bgEl = bgEl.parentElement;
          if (!bgEl) break;
          bg = parseRgb(getComputedStyle(bgEl).backgroundColor);
        }
        const fallback = parseRgb(cs.backgroundColor) || {
          rgb: [247, 235, 213],
          a: 1,
          raw: "fallback-ivory",
        };
        const effective = bg && bg.a >= 0.25 ? bg : fallback;
        let chain = 1;
        let n = el;
        while (n && n !== document.documentElement) {
          chain *= Number(getComputedStyle(n).opacity) || 1;
          n = n.parentElement;
        }
        return {
          text: (el.textContent || "").trim().slice(0, 50),
          color: color?.raw,
          background: effective.raw,
          fontSize: s.fontSize,
          opacity: Number(s.opacity),
          effectiveOpacity: Number(chain.toFixed(3)),
          contrast: color
            ? Number(contrastRatio(color.rgb, effective.rgb).toFixed(2))
            : null,
        };
      });

    const overlays = [
      ...section.querySelectorAll(
        '[class*="readability"],[class*="wash"],[class*="ambiance"]',
      ),
    ].map((el) => ({
      cls: String(el.className).slice(0, 60),
      opacity: Number(getComputedStyle(el).opacity),
    }));

    return {
      sectionId,
      found: true,
      section: {
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        opacity: Number(cs.opacity),
        backgroundColor: cs.backgroundColor,
        color: cs.color,
      },
      stage: {
        w: Math.round(stageRect.width),
        h: Math.round(stageRect.height),
      },
      overflowX:
        document.documentElement.scrollWidth > window.innerWidth + 1,
      texts,
      overlays,
    };
  }, sectionId);
}

async function captureFolder(browser, folder, viewport, reduce) {
  log("START", folder, reduce ? "RM" : "motion");
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: folder.startsWith("desktop") ? 1 : 2,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  await page.emulateMedia({
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const prefix = reduce ? "rm-" : "";
  const metrics = { folder, reduce, chapters: {} };

  await page.addInitScript(() => {
    try {
      localStorage.removeItem("gm-wedding-date-revealed-v1");
    } catch {}
  });

  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settled(page, 700);
  await shot(page, folder, `${prefix}01-entrance-closed`);

  // Gated check
  metrics.downstreamBeforeOpen = await page.evaluate(() => ({
    blessings: Boolean(document.getElementById("divine-blessings")),
    bodyOverflow: getComputedStyle(document.body).overflow,
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
  }));

  const poses =
    folder === "mobile-390" && !reduce
      ? [
          [0.25, "02-doors-25"],
          [0.5, "03-doors-50"],
          [0.75, "04-doors-75"],
          [1, "05-doors-fully-open"],
        ]
      : [
          [0.5, "03-doors-50"],
          [1, "05-doors-fully-open"],
        ];

  for (const [frac, name] of poses) {
    await forceDoors(page, frac);
    await shot(page, folder, `${prefix}${name}`);
  }

  // Live open
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settled(page, 500);
  metrics.openClicked = await clickOpen(page);
  await page.waitForTimeout(reduce ? 300 : 1100);
  await shot(page, folder, `${prefix}05b-doors-live-mid`);
  await page.waitForTimeout(reduce ? 400 : 2000);
  const handoffDir =
    folder === "mobile-390" && !reduce ? "transitions" : folder;
  await shot(page, handoffDir, `${prefix}06-handoff-mid`);

  let ready = await waitBlessings(page, reduce ? 3500 : 9000);
  metrics.blessingsReady = ready;
  metrics.scrollYAfterHandoff = await page.evaluate(() => window.scrollY);
  if (!ready) {
    log("blessings not ready — unlocking scroll for remaining captures");
    await unlockScroll(page);
    // One more wait in case late
    ready = await waitBlessings(page, 3000);
  }

  if (ready) {
    await scrollId(page, "divine-blessings");
    await settled(page, 600);
  }
  await shot(page, folder, `${prefix}07-divine-blessings`);
  if (ready) {
    metrics.chapters.blessings = await collectMetrics(page, "divine-blessings");
  }

  // If still gated, we cannot capture downstream on this page — reload after forcing open wait
  if (!ready) {
    log("attempting second open cycle");
    await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
    await settled(page, 400);
    await clickOpen(page);
    ready = await waitBlessings(page, reduce ? 4000 : 12000);
    metrics.blessingsReadySecondTry = ready;
    if (!ready) await unlockScroll(page);
  }

  // Content chapters (only if DOM exists)
  const has = async (id) =>
    page.evaluate((i) => Boolean(document.getElementById(i)), id);

  if (await has("wedding-date")) {
    await scrollId(page, "wedding-date");
    await settled(page, 500);
    await shot(page, folder, `${prefix}08-scratch-before`);
    try {
      const reveal = page.getByRole("button", { name: /reveal date/i });
      if ((await reveal.count()) > 0) {
        await reveal.first().click({ timeout: 4000 });
        await settled(page, 700);
      }
    } catch (e) {
      log("reveal click", String(e).slice(0, 80));
    }
    await shot(page, folder, `${prefix}09-scratch-after`);
  }

  if (await has("wedding-countdown")) {
    await scrollId(page, "wedding-countdown");
    await settled(page, 450);
    await shot(page, folder, `${prefix}10-countdown`);
    metrics.chapters.countdown = await collectMetrics(
      page,
      "wedding-countdown",
    );
  }

  if (await has("family-introduction")) {
    await scrollId(page, "family-introduction");
    await settled(page, 500);
    await shot(page, folder, `${prefix}11-family-groom`);
    await page.evaluate(() => {
      document
        .getElementById("bride-name")
        ?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await settled(page, 400);
    await shot(page, folder, `${prefix}12-family-bride`);
    metrics.chapters.family = await collectMetrics(
      page,
      "family-introduction",
    );
  }

  if (await has("sacred-beginning")) {
    await scrollId(page, "sacred-beginning");
    await settled(page, 500);
    await shot(page, folder, `${prefix}13-sacred-beginning`);
    metrics.chapters.sacred = await collectMetrics(page, "sacred-beginning");
  }

  for (const [id, name] of [
    ["ritual-jeelakarra-bellam", "14-jeelakarra-bellam"],
    ["ritual-mangalya-dharana", "15-mangalya-dharana"],
    ["ritual-talambralu", "16-talambralu"],
    ["ritual-saptapadi", "17-saptapadi"],
  ]) {
    if (await has(id)) {
      await page.evaluate((rid) => {
        document
          .getElementById(rid)
          ?.scrollIntoView({ behavior: "instant", block: "start" });
      }, id);
      await settled(page, 400);
      await shot(page, folder, `${prefix}${name}`);
    }
  }
  if (await has("wedding-traditions")) {
    metrics.chapters.rituals = await collectMetrics(
      page,
      "wedding-traditions",
    );
  }

  if (await has("wedding-venue")) {
    await scrollId(page, "wedding-venue");
    await settled(page, 500);
    await shot(page, folder, `${prefix}18-venue`);
    await page.evaluate(() => {
      document
        .querySelector(".venue-action-btn, .venue-actions-secondary")
        ?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await settled(page, 300);
    await shot(page, folder, `${prefix}19-venue-actions`);
    metrics.chapters.venue = await collectMetrics(page, "wedding-venue");
  }

  // Boundaries (primary mobile only)
  if (folder === "mobile-390" && !reduce && ready) {
    for (const [a, name] of [
      ["divine-blessings", "boundary-blessings-date"],
      ["wedding-countdown", "boundary-countdown-family"],
      ["family-introduction", "boundary-family-sacred"],
      ["sacred-beginning", "boundary-sacred-rituals"],
      ["wedding-traditions", "boundary-rituals-venue"],
    ]) {
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        window.scrollTo(0, window.scrollY + r.bottom - window.innerHeight * 0.4);
      }, a);
      await settled(page, 300);
      await shot(page, "transitions", name);
    }
  }

  metrics.overflowX = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  metrics.nativeScrollWorks = await page.evaluate(() => {
    const before = window.scrollY;
    window.scrollBy(0, 200);
    const mid = window.scrollY;
    window.scrollBy(0, -200);
    return mid !== before || before > 0;
  });

  fs.writeFileSync(
    path.join(outRoot, "metrics", `${folder}${reduce ? "-rm" : ""}.json`),
    JSON.stringify(metrics, null, 2),
  );
  await context.close();
  log("DONE", folder);
  return metrics;
}

async function contactSheet() {
  const dir = path.join(outRoot, "mobile-390");
  const order = [
    "01-entrance-closed.png",
    "03-doors-50.png",
    "05-doors-fully-open.png",
    "07-divine-blessings.png",
    "08-scratch-before.png",
    "09-scratch-after.png",
    "10-countdown.png",
    "11-family-groom.png",
    "12-family-bride.png",
    "13-sacred-beginning.png",
    "14-jeelakarra-bellam.png",
    "15-mangalya-dharana.png",
    "16-talambralu.png",
    "17-saptapadi.png",
    "18-venue.png",
  ];
  const files = order
    .map((f) => path.join(dir, f))
    .filter((f) => fs.existsSync(f));
  if (!files.length) return null;
  const cellW = 195;
  const cellH = 422;
  const cols = 5;
  const rows = Math.ceil(files.length / cols);
  const composites = [];
  for (let i = 0; i < files.length; i++) {
    composites.push({
      input: await sharp(files[i])
        .resize(cellW, cellH, { fit: "cover" })
        .png()
        .toBuffer(),
      left: (i % cols) * cellW,
      top: Math.floor(i / cols) * cellH,
    });
  }
  const out = path.join(outRoot, "contact-sheet-mobile-390.png");
  await sharp({
    create: {
      width: cols * cellW,
      height: rows * cellH,
      channels: 3,
      background: { r: 37, g: 21, b: 16 },
    },
  })
    .composite(composites)
    .png()
    .toFile(out);
  return out;
}

async function main() {
  ensureDirs();
  const browser = await chromium.launch({ headless: true });
  const all = {};

  for (const [folder, vp] of Object.entries(VIEWPORTS)) {
    all[folder] = await captureFolder(browser, folder, vp, false);
  }
  all.rm390 = await captureFolder(
    browser,
    "reduced-motion",
    VIEWPORTS["mobile-390"],
    true,
  );

  await browser.close();
  const contact = await contactSheet();
  log("contact", contact);

  let lintOk = false;
  let typeOk = false;
  let lintOut = "";
  let typeOut = "";
  try {
    lintOut = execSync("npm run lint", { cwd: root, encoding: "utf8" });
    lintOk = true;
  } catch (e) {
    lintOut = String(e.stdout || e.message);
  }
  try {
    typeOut = execSync("npm run typecheck", { cwd: root, encoding: "utf8" });
    typeOk = true;
  } catch (e) {
    typeOut = String(e.stdout || e.message);
  }

  fs.writeFileSync(
    path.join(outRoot, "metrics", "summary.json"),
    JSON.stringify(
      {
        checkpoint: "a0ed8e7",
        capturedAt: new Date().toISOString(),
        lintOk,
        typecheckOk: typeOk,
        note: "Cursor Problems panel Tailwind suggestCanonicalClasses ≠ npm run lint",
        contactSheet: contact,
        all,
      },
      null,
      2,
    ),
  );
  fs.writeFileSync(
    path.join(outRoot, "metrics", "lint-typecheck.txt"),
    `lint:${lintOk}\n${lintOut}\n\ntypecheck:${typeOk}\n${typeOut}\n`,
  );
  log("ALL COMPLETE");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
