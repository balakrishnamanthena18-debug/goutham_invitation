#!/usr/bin/env node
/**
 * Creative-reset visual prototypes ONLY (asset-grounded).
 * Does not touch production scenes.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const pngDir = path.join(root, "docs/diagnostics/creative-reset/_asset-png");
const out = path.join(root, "docs/diagnostics/creative-reset/prototypes-v2");

function dataUri(name) {
  const buf = fs.readFileSync(path.join(pngDir, `${name}.png`));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

const A = {
  blessingsBg: dataUri("blessingsBg"),
  ganesha: dataUri("ganesha"),
  familyBg: dataUri("familyBg"),
  familyBorder: dataUri("familyBorder"),
  coupleBg: dataUri("coupleBg"),
  ritualTray: dataUri("ritualTray"),
  ritualBowl: dataUri("ritualBowl"),
  dateBg: dataUri("dateBg"),
  dateFrame: dataUri("dateFrame"),
  finaleBg: dataUri("finaleBg"),
  deepam: dataUri("deepam"),
  toran: dataUri("toran"),
  burgundy: dataUri("burgundy"),
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Noto+Serif+Telugu:wght@500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 390px; height: 844px; overflow: hidden; background: #12090c; }
  .scene { position: relative; width: 390px; height: 844px; overflow: hidden; }
  .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center center; }
  .bg.topish { object-position: center 22%; }
  .bg.tray { object-position: center 32%; }
  .bg.fade-back { opacity: 0.5; filter: blur(1.5px) saturate(1.05); }
  .bg.fade-front {
    opacity: 0.95; object-position: center 30%;
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 16%, #000 82%, transparent 100%);
    mask-image: linear-gradient(180deg, transparent 0%, #000 16%, #000 82%, transparent 100%);
  }
  .veil { position: absolute; inset: 0; pointer-events: none; }
  .veil-soft { background:
    radial-gradient(ellipse 78% 60% at 50% 40%, transparent 35%, rgb(12 6 4 / 0.22) 100%),
    linear-gradient(180deg, rgb(12 6 4 / 0.2) 0%, transparent 24%, transparent 60%, rgb(12 6 4 / 0.45) 100%); }
  .veil-deep { background:
    radial-gradient(ellipse 70% 52% at 50% 38%, transparent 22%, rgb(12 6 4 / 0.34) 100%),
    linear-gradient(180deg, rgb(12 6 4 / 0.28) 0%, transparent 28%, transparent 52%, rgb(12 6 4 / 0.58) 100%); }
  .veil-bottom { background: linear-gradient(180deg, transparent 42%, rgb(12 6 4 / 0.5) 78%, rgb(12 6 4 / 0.72) 100%); }
  .veil-family { background:
    radial-gradient(ellipse 85% 72% at 50% 46%, rgb(255 240 210 / 0.18), transparent 72%),
    linear-gradient(180deg, rgb(30 16 12 / 0.2) 0%, transparent 22%, transparent 68%, rgb(30 16 12 / 0.42) 100%); }
  .warm { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light;
    background: radial-gradient(ellipse 42% 36% at 50% 34%, rgb(255 210 140 / 0.48), transparent 72%); }
  .ganesha { position: absolute; left: 50%; top: 4%; width: 54%; transform: translateX(-50%);
    mix-blend-mode: screen; filter: drop-shadow(0 12px 30px rgb(10 4 2 / 0.35)); }
  .toran { position: absolute; left: 50%; top: 4%; width: 78%; transform: translateX(-50%); opacity: 0.88;
    filter: drop-shadow(0 4px 12px rgb(10 4 2 / 0.28)); }
  .border { position: absolute; inset: 1.5% 1%; width: 98%; height: 97%; object-fit: fill; opacity: 0.62; pointer-events: none; }
  .date-frame { position: absolute; inset: 7% 3%; width: 94%; height: 86%; object-fit: fill; opacity: 0.38; mix-blend-mode: multiply; pointer-events: none; }
  .deepam-l, .deepam-r { position: absolute; bottom: 13%; width: 17%; filter: drop-shadow(0 6px 14px rgb(10 4 2 / 0.45)); }
  .deepam-l { left: 3%; } .deepam-r { right: 3%; transform: scaleX(-1); }
  .copy { position: absolute; left: 0; right: 0; z-index: 6; text-align: center; padding: 0 1.25rem; }
  .te { font-family: "Noto Serif Telugu", serif; }
  .en { font-family: "Cormorant Garamond", serif; }
  .blessings { top: 58%; }
  .blessings .invoke { font-size: 1.35rem; font-weight: 700; color: #fff1d8; text-shadow: 0 2px 12px rgb(10 4 2 / 0.75); }
  .blessings .shloka { margin-top: 0.55rem; font-size: 1.05rem; font-weight: 600; line-height: 1.35; color: #f0d9a8; text-shadow: 0 2px 10px rgb(10 4 2 / 0.65); }
  .blessings .ancestral { margin-top: 1.2rem; font-size: 0.9rem; font-weight: 600; line-height: 1.45; color: #ebd4aa; text-shadow: 0 2px 10px rgb(10 4 2 / 0.65); }
  .family { top: 10%; color: #4a1c22; }
  .family .ausp { font-size: 0.78rem; color: #7a4a1e; margin-bottom: 0.5rem; text-shadow: 0 0 8px rgb(255 242 214 / 0.55); }
  .family .hosts { font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase; color: #6b3a1e; }
  .family .host-names { margin-top: 0.3rem; font-size: 1.05rem; font-weight: 700; color: #591c26; text-shadow: 0 0 10px rgb(255 242 214 / 0.55); }
  .family .rule { width: 3.4rem; height: 1px; margin: 0.7rem auto; background: linear-gradient(90deg, transparent, #b08a3c, transparent); }
  .family .honor { font-size: 0.75rem; letter-spacing: 0.05em; color: #7a4a1e; }
  .family .name { font-family: "Great Vibes", cursive; font-size: 2rem; color: #591c26; margin-left: 0.15rem; text-shadow: 0 0 10px rgb(255 242 214 / 0.5); }
  .family .line-te { font-size: 0.92rem; color: #5c1e24; margin-top: 0.08rem; }
  .family .meta { margin-top: 0.3rem; font-size: 0.86rem; line-height: 1.35; color: #2f1c14; text-shadow: 0 0 8px rgb(255 242 214 / 0.45); }
  .family .place { font-style: italic; color: #6b4a1e; }
  .family .meta-te { margin-top: 0.22rem; font-size: 0.76rem; line-height: 1.4; color: #3d261c; }
  .couple { top: 32%; }
  .couple .shubha { font-size: 1.05rem; color: #f6e4b8; text-shadow: 0 2px 12px rgb(10 4 2 / 0.6); }
  .couple-names { margin-top: 0.45rem; font-family: "Great Vibes", cursive; font-size: 3.4rem; line-height: 0.95; color: #fff6e4;
    text-shadow: 0 3px 20px rgb(10 4 2 / 0.7), 0 0 30px rgb(255 190 100 / 0.22); }
  .couple .names-te { margin-top: 0.8rem; font-size: 1.15rem; color: #f0d9a8; text-shadow: 0 2px 10px rgb(10 4 2 / 0.55); }
  .transition { top: 56%; }
  .transition .ghost { font-family: "Great Vibes", cursive; font-size: 1.5rem; color: rgb(255 244 220 / 0.32); margin-bottom: 1rem; }
  .transition .r-te { font-size: 1.35rem; font-weight: 700; color: #fff1d4; text-shadow: 0 2px 14px rgb(10 4 2 / 0.7); }
  .transition .r-en { margin-top: 0.3rem; font-size: 1.05rem; letter-spacing: 0.14em; text-transform: uppercase; color: #e8c98a; text-shadow: 0 2px 8px rgb(10 4 2 / 0.55); }
  .ritual { bottom: 7%; }
  .ritual .r-te { font-size: 1.5rem; font-weight: 700; color: #fff4dc; text-shadow: 0 2px 14px rgb(8 3 2 / 0.8); }
  .ritual .r-en { margin-top: 0.25rem; font-size: 1.25rem; letter-spacing: 0.14em; text-transform: uppercase; color: #f0d7a0; text-shadow: 0 2px 10px rgb(8 3 2 / 0.7); }
  .ritual .note { margin-top: 0.45rem; font-size: 0.95rem; font-style: italic; color: #ebd4aa; text-shadow: 0 1px 6px rgb(8 3 2 / 0.6); }
  .date { top: 20%; }
  .date .label-te { font-size: 1.05rem; color: #5c1e24; text-shadow: 0 0 12px rgb(255 242 214 / 0.7); }
  .date .weekday { margin-top: 0.85rem; font-size: 0.92rem; letter-spacing: 0.28em; text-transform: uppercase; color: #7a4a1e; }
  .date .date-hero { margin-top: 0.2rem; font-size: 2.1rem; font-weight: 700; color: #591c26; text-shadow: 0 0 14px rgb(255 242 214 / 0.65); }
  .date .rule { width: 4rem; height: 1px; margin: 0.85rem auto; background: linear-gradient(90deg, transparent, #b08a3c, transparent); }
  .date .time-label { font-size: 0.82rem; letter-spacing: 0.2em; text-transform: uppercase; color: #7a4a1e; }
  .date .time-hero { margin-top: 0.12rem; font-size: 2rem; font-weight: 700; color: #591c26; text-shadow: 0 0 12px rgb(255 242 214 / 0.55); }
  .date .lagnam { margin-top: 0.85rem; font-size: 1.12rem; font-weight: 600; color: #3d261c; }
  .date .lagnam-te { margin-top: 0.28rem; font-size: 0.9rem; color: #5c1e24; }
  .finale { top: 40%; }
  .finale .couple-small { font-family: "Great Vibes", cursive; font-size: 1.8rem; color: #fff4dc; text-shadow: 0 2px 12px rgb(8 3 2 / 0.6); }
  .finale .venue-te { margin-top: 1.05rem; font-size: 1rem; color: #f0d7a0; text-shadow: 0 2px 8px rgb(8 3 2 / 0.55); }
  .finale .venue-name { margin-top: 0.2rem; font-size: 1.85rem; font-weight: 700; color: #fff8ea; text-shadow: 0 2px 14px rgb(8 3 2 / 0.65); }
  .finale .venue-addr { margin-top: 0.5rem; font-size: 1.05rem; line-height: 1.4; color: #f0dfb8; text-shadow: 0 2px 8px rgb(8 3 2 / 0.55); }
  .actions { margin-top: 1.4rem; display: flex; flex-direction: column; gap: 0.5rem; align-items: center; }
  .action { font-size: 0.76rem; letter-spacing: 0.18em; text-transform: uppercase; color: #e8c98a;
    border-bottom: 1px solid rgb(232 201 138 / 0.55); padding-bottom: 0.12rem; text-shadow: 0 1px 6px rgb(8 3 2 / 0.45); }
`;

const frames = [
  {
    id: "02-sacred-blessings",
    html: `
      <div class="scene">
        <img class="bg" src="${A.blessingsBg}" alt="" />
        <div class="veil veil-soft"></div>
        <div class="warm"></div>
        <img class="ganesha" src="${A.ganesha}" alt="" />
        <div class="copy blessings">
          <p class="te invoke">శ్రీ గణేశాయ నమః</p>
          <p class="en shloka">Vakratunda Mahakaya<br/>Suryakoti Samaprabha</p>
          <p class="te ancestral">కీ.శే. చిరంజి ఆగమ్మ–రాజయ్య గార్ల<br/>దివ్యాశీస్సులతో...</p>
        </div>
      </div>`,
  },
  {
    id: "03-family-invitation",
    html: `
      <div class="scene">
        <img class="bg" src="${A.familyBg}" alt="" />
        <div class="veil veil-family"></div>
        <img class="border" src="${A.familyBorder}" alt="" />
        <div class="copy family">
          <p class="te ausp">శ్రీరస్తు · శుభమస్తు · కళ్యాణమస్తు</p>
          <p class="en hosts">With the blessings of our families</p>
          <p class="en host-names">Smt. &amp; Sri Chiranji Vijaya–Vaikuntam</p>
          <div class="rule"></div>
          <p class="en"><span class="honor">Chi.</span> <span class="name">Goutham</span></p>
          <p class="te line-te">చి॥ గౌతమ్</p>
          <p class="en meta">Eldest son of Smt. &amp; Sri Chiranji Vijaya–Vaikuntam</p>
          <p class="te meta-te">శ్రీమతి, శ్రీ చిరంజి విజయ–వైకుంఠం గార్ల ప్రథమ పుత్రుడు</p>
          <div class="rule"></div>
          <p class="en"><span class="honor">Chi. La. Sou.</span> <span class="name">Madhuri</span></p>
          <p class="te line-te">చి॥ల॥సౌ॥ మాధురి</p>
          <p class="en meta">Youngest daughter of Smt. &amp; Sri Miyapuram Anjali–Laxminarayana Chary</p>
          <p class="en meta place">Karimnagar</p>
          <p class="te meta-te">శ్రీమతి, శ్రీ మియాపురం అంజలి–లక్ష్మీనారాయణ చారి గార్ల కనిష్ఠ పుత్రిక</p>
        </div>
      </div>`,
  },
  {
    id: "04-couple-reveal",
    html: `
      <div class="scene">
        <img class="bg" src="${A.coupleBg}" alt="" />
        <div class="veil veil-deep"></div>
        <div class="warm"></div>
        <img class="toran" src="${A.toran}" alt="" />
        <div class="copy couple">
          <p class="te shubha">శుభ వివాహం</p>
          <h1 class="couple-names">Goutham<br/>&amp;<br/>Madhuri</h1>
          <p class="te names-te">గౌతమ్ · మాధురి</p>
        </div>
      </div>`,
  },
  {
    id: "04b-transition-to-rituals",
    html: `
      <div class="scene">
        <img class="bg fade-back" src="${A.coupleBg}" alt="" />
        <img class="bg fade-front tray" src="${A.ritualTray}" alt="" />
        <div class="veil veil-soft"></div>
        <div class="copy transition">
          <p class="en ghost">Goutham &amp; Madhuri</p>
          <p class="te r-te">జీలకర్ర బెల్లం</p>
          <p class="en r-en">Jeelakarra Bellam</p>
        </div>
      </div>`,
  },
  {
    id: "05-rituals-mangalyadharana",
    html: `
      <div class="scene">
        <img class="bg tray" src="${A.ritualTray}" alt="" />
        <div class="veil veil-bottom"></div>
        <img class="deepam-l" src="${A.deepam}" alt="" />
        <img class="deepam-r" src="${A.deepam}" alt="" />
        <div class="copy ritual">
          <p class="te r-te">మాంగల్యధారణ</p>
          <p class="en r-en">Mangalyadharana</p>
          <p class="en note">The sacred tying of the Mangalasutram</p>
        </div>
      </div>`,
  },
  {
    id: "05b-rituals-talambralu",
    html: `
      <div class="scene">
        <img class="bg topish" src="${A.ritualBowl}" alt="" />
        <div class="veil veil-bottom"></div>
        <div class="copy ritual">
          <p class="te r-te">తలంబ్రాలు</p>
          <p class="en r-en">Talambralu</p>
          <p class="en note">The joyous shower of rice and blessings</p>
        </div>
      </div>`,
  },
  {
    id: "06-date-muhurtham",
    html: `
      <div class="scene">
        <img class="bg" src="${A.dateBg}" alt="" />
        <div class="veil veil-soft"></div>
        <div class="warm"></div>
        <img class="date-frame" src="${A.dateFrame}" alt="" />
        <div class="copy date">
          <p class="te label-te">శుభ ముహూర్తం</p>
          <p class="en weekday">Friday</p>
          <p class="en date-hero">4 December 2026</p>
          <div class="rule"></div>
          <p class="en time-label">Sumuhurtham</p>
          <p class="en time-hero">8:30 AM</p>
          <p class="en lagnam">Vrushabha Lagnam</p>
          <p class="te lagnam-te">వృషభ లగ్నం · హస్తా నక్షత్రం</p>
        </div>
      </div>`,
  },
  {
    id: "07-finale-venue",
    html: `
      <div class="scene">
        <img class="bg" src="${A.finaleBg}" alt="" />
        <div class="veil veil-deep"></div>
        <div class="copy finale">
          <p class="en couple-small">Goutham &amp; Madhuri</p>
          <p class="te venue-te">కళ్యాణవేదిక</p>
          <p class="en venue-name">P.M. Convention</p>
          <p class="en venue-addr">Near D-Mart<br/>Seetharampur, Karimnagar</p>
          <div class="actions">
            <span class="action">Get Directions</span>
            <span class="action">Add to Calendar</span>
          </div>
        </div>
      </div>`,
  },
];

function pageHtml(body) {
  return `<!doctype html><html><head><meta charset="utf-8"/><style>${css}</style></head><body>${body}</body></html>`;
}

async function main() {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });

  const saved = [];
  for (const frame of frames) {
    await page.setContent(pageHtml(frame.html), { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(900);
    // Ensure at least one bg image decoded
    await page.waitForFunction(() => {
      const imgs = [...document.images];
      return imgs.length > 0 && imgs.every((i) => i.complete && i.naturalWidth > 0);
    }, { timeout: 15000 });
    const dest = path.join(out, `${frame.id}.png`);
    await page.screenshot({ path: dest, animations: "disabled" });
    saved.push(dest);
    console.log("wrote", frame.id);
  }
  await browser.close();

  const thumbs = await Promise.all(
    saved.map((f) => sharp(f).resize({ width: 195, height: 422, fit: "cover" }).png().toBuffer()),
  );
  const cols = 4;
  const rows = Math.ceil(thumbs.length / cols);
  await sharp({
    create: { width: 195 * cols, height: 422 * rows, channels: 3, background: "#140c0a" },
  })
    .composite(thumbs.map((input, i) => ({ input, left: (i % cols) * 195, top: Math.floor(i / cols) * 422 })))
    .png()
    .toFile(path.join(root, "docs/diagnostics/creative-reset/contact-sheet-390.png"));

  const strip = await Promise.all(
    saved.map((f) => sharp(f).resize({ width: 130, height: 281, fit: "cover" }).png().toBuffer()),
  );
  await sharp({
    create: { width: 130 * strip.length, height: 281, channels: 3, background: "#140c0a" },
  })
    .composite(strip.map((input, i) => ({ input, left: i * 130, top: 0 })))
    .png()
    .toFile(path.join(root, "docs/diagnostics/creative-reset/contact-sheet-strip-390.png"));

  // Canonical vertical mobile storyboard at exact 390 width
  const stack = await Promise.all(
    saved.map((f) => sharp(f).resize({ width: 390, height: 844, fit: "cover" }).png().toBuffer()),
  );
  await sharp({
    create: { width: 390, height: 844 * stack.length, channels: 3, background: "#140c0a" },
  })
    .composite(stack.map((input, i) => ({ input, left: 0, top: i * 844 })))
    .png()
    .toFile(path.join(root, "docs/diagnostics/creative-reset/contact-sheet-390x844-stack.png"));

  console.log("done", saved.length, "frames");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
