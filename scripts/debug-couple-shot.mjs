import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:3000/", {
  waitUntil: "domcontentloaded",
  timeout: 90000,
});
for (let i = 0; i < 80; i++) {
  if (await page.locator("#royal-sacred-blessings").count()) break;
  const btn = page
    .locator("button")
    .filter({ hasText: /open|enter|begin|continue/i })
    .first();
  if (await btn.count()) await btn.click({ force: true }).catch(() => {});
  await page.mouse.click(195, 700).catch(() => {});
  await page.waitForTimeout(350);
}
await page.addStyleTag({
  content: `
    .entrance-scene-spacer{display:none!important}
    .entrance-shell, .grand-entrance, .cinematic-handoff {
      display:none!important; visibility:hidden!important; opacity:0!important;
    }
  `,
});
await page.evaluate(() => {
  document
    .getElementById("royal-family-bride")
    ?.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(300);
await page.evaluate(() => {
  document
    .getElementById("royal-couple-reveal")
    ?.scrollIntoView({ block: "start" });
});
await page.waitForTimeout(150);
const info = await page.evaluate(() => {
  const sec = document.querySelector("#royal-couple-reveal");
  const img = sec?.querySelector(".royal-scene__image");
  const r = sec?.getBoundingClientRect();
  const fixed = [...document.querySelectorAll("*")]
    .filter((el) => {
      const cs = getComputedStyle(el);
      const br = el.getBoundingClientRect();
      return cs.position === "fixed" && br.height > 200 && cs.display !== "none";
    })
    .map((el) => ({
      class: String(el.className).slice(0, 100),
      z: getComputedStyle(el).zIndex,
      opacity: getComputedStyle(el).opacity,
    }));
  return {
    src: img?.getAttribute("src"),
    complete: img?.complete,
    naturalWidth: img?.naturalWidth,
    top: r?.top,
    height: r?.height,
    fixed,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.locator("#royal-couple-reveal").screenshot({
  path: "docs/diagnostics/illustrated-v2/stage-b-motion-repair/couple-final/debug-couple.png",
});
await browser.close();
