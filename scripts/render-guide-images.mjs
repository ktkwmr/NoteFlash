#!/usr/bin/env node
// Screenshots of the app for the guide (WEBAPP_BASELINE.md §10-4): stage select, a question, the result,
// and the records, at phone width, in English, Japanese, and Korean.
// Output: public/noteflash/img/guide/<lang>-<name>.png. Run again after the app's look changes.
//   NODE_PATH=$(npm root -g) node scripts/render-guide-images.mjs
// Math.random is pinned in the page, so the questions (and the pictures) are the same on every run.
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { generateStage, mulberry32 } from "../public/noteflash/generator.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = fileURLToPath(new URL("../public/", import.meta.url));
const OUT = join(ROOT, "noteflash/img/guide");
const TYPES = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".md": "text/markdown", ".png": "image/png" };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  try {
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("not found"); }
}).listen(0);
const BASE = `http://localhost:${server.address().port}`;
const SEED_RANDOM = 0.5, SEED = (SEED_RANDOM * 2 ** 32) >>> 0;
const PATHS = { en: "/noteflash/", ja: "/noteflash/ja/", ko: "/noteflash/ko/" };
const LOCALES = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();

async function press(page, pcs) {
  for (const pc of pcs) await page.locator(`.key[data-midi="${60 + pc}"]`).dispatchEvent("pointerdown", { pointerId: 1 + pc, button: 0, isPrimary: true });
}
// A screenshot of the app panel, at most `max` CSS pixels tall
async function shot(page, lang, name, max = 760) {
  await page.waitForTimeout(250);
  const box = await page.locator("#app").boundingBox();
  const y = Math.max(0, box.y);
  await page.screenshot({ path: join(OUT, `${lang}-${name}.png`), clip: { x: box.x, y, width: box.width, height: Math.min(box.height, max) } });
  console.log(`Wrote public/noteflash/img/guide/${lang}-${name}.png`);
}

for (const lang of Object.keys(PATHS)) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: "block", locale: LOCALES[lang] });
  await ctx.route("https://static.cloudflareinsights.com/**", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  const page = await ctx.newPage();
  await page.addInitScript((v) => { Math.random = () => v; }, SEED_RANDOM);
  await page.goto(BASE + PATHS[lang]);
  await page.waitForSelector("#startBtn");
  await page.click("#startBtn");
  await page.locator(".cell").first().click();
  // Lv1 with two misses: rank A, Lv2 opens, and the records have something to show
  const qs = generateStage(1, "single", mulberry32(SEED));
  await page.waitForSelector("#ready", { state: "hidden" });
  for (let i = 0; i < qs.length; i++) {
    await page.waitForFunction((n) => document.getElementById("hudQ").textContent.startsWith(n + "/"), i + 1);
    await page.waitForTimeout(60);
    if (i === 2) {
      // Freeze the time bar for the picture
      await page.evaluate(() => { window.__raf = window.requestAnimationFrame; window.requestAnimationFrame = () => 0; });
      await page.waitForTimeout(500);
      await shot(page, lang, "play");
      await page.evaluate(() => { window.requestAnimationFrame = window.__raf; });
    }
    const right = qs[i].notes.map((n) => n.pc);
    await press(page, i === 4 || i === 7 ? right.map((pc) => (pc + 2) % 12) : right);
  }
  await page.waitForSelector("#scrResult:not([hidden])", { timeout: 15000 });
  await page.waitForTimeout(900);
  await shot(page, lang, "result", 620);
  await page.click("#toStagesBtn");
  await shot(page, lang, "stages", 560);
  await page.locator("[data-back]:visible").click();
  await page.click("#recordsBtn");
  await shot(page, lang, "records", 700);
  await ctx.close();
}
await browser.close();
server.close();
