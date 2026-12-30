#!/usr/bin/env node
// End-to-end check with Playwright (WEBAPP_BASELINE.md §12-9, 12-11): serves public/ on a local port,
// plays Lv1 (all right → S, Lv2 opens), plays a stage with misses, a chord stage,
// the records and settings screens, in English and on the Japanese and Korean pages, at phone and
// computer widths. Fails on any console error or CSP violation (the CSP of public/_headers is applied).
// Math.random is pinned in the page, so the questions are known here (same generator, same seed).
//   node scripts/test/e2e.mjs [--shots <dir>]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { generateStage, missPractice, mulberry32 } from "../../public/noteflash/generator.mjs";
import { TIME_LIMIT } from "../../public/noteflash/config.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = fileURLToPath(new URL("../../public/", import.meta.url));
const shotsAt = process.argv.indexOf("--shots");
const SHOTS = shotsAt > 0 ? process.argv[shotsAt + 1] : null;
const csp = (await readFile(join(ROOT, "_headers"), "utf8")).match(/Content-Security-Policy: (.*)/)[1];
const TYPES = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".md": "text/markdown", ".png": "image/png" };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  try {
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream", "content-security-policy": csp });
    res.end(body);
  } catch { res.writeHead(404); res.end("not found"); }
}).listen(0);
const BASE = `http://localhost:${server.address().port}`;
const SEED_RANDOM = 0.5, SEED = (SEED_RANDOM * 2 ** 32) >>> 0;

const browser = await chromium.launch();
let failures = 0;
const ok = (cond, msg) => { if (!cond) { failures++; console.error("FAIL:", msg); } else console.log("ok:", msg); };

async function newPage(viewport, path = "/noteflash/") {
  const ctx = await browser.newContext({ viewport, serviceWorkers: "block", locale: "en-US" });
  // /more-apps.js (the third related link) belongs to the domain root (ktkwmr/ktkwmr.com), not to this app: an empty stand-in
  await ctx.route("**/more-apps.js", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  await ctx.route("https://static.cloudflareinsights.com/**", (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript((v) => { Math.random = () => v; }, SEED_RANDOM);
  // Record the frequency of each key sound (the triangle wave of audio.mjs playKey)
  await page.addInitScript(() => {
    window.__keyHz = [];
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...a) { if (this.type === "triangle") window.__keyHz.push(this.frequency.value); return start.apply(this, a); };
  });
  await page.goto(BASE + path);
  await page.waitForSelector(path.match(/\/noteflash\/(ja\/|ko\/)?$/) ? "#startBtn" : "h1");
  return { page, ctx, errors };
}
// Press the key of each pitch class (keys on screen start at C4 = 60)
async function pressPcs(page, pcs) {
  for (const pc of pcs) await page.locator(`#keyboard .key[data-midi="${60 + pc}"]`).dispatchEvent("pointerdown", { pointerId: 1 + pc, button: 0, isPrimary: true });
}
async function playStage(page, questions, answers) {
  await page.waitForSelector("#ready", { state: "hidden" });
  for (let i = 0; i < questions.length; i++) {
    await page.waitForFunction((n) => document.getElementById("hudQ").textContent.startsWith(n + "/"), i + 1);
    await page.waitForTimeout(60);
    await pressPcs(page, answers(questions[i], i));
    if (i === 0) ok((await page.locator("#keyboard .key.white").count()) === 7, `${page.viewportSize().width}×${page.viewportSize().height}: one octave of keys (C4–B4)`);
    if (i === 0 && SHOTS) await page.screenshot({ path: `${SHOTS}/play-${page.viewportSize().width}.png` });
  }
  await page.waitForSelector("#scrResult:not([hidden])", { timeout: 15000 });
}
const right = (q) => q.notes.map((n) => n.pc);
const wrong = (q) => q.notes.map((n) => (n.pc + 1) % 12);

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }, { width: 844, height: 390 }]) {
  const { page, ctx, errors } = await newPage(viewport);
  const w = viewport.width;
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/title-${w}.png` });
  // See the notes on the keys from the title: treble, back to the title
  await page.click("#scaleTitleBtn");
  ok(await page.isVisible("#scrScale") && (await page.locator("#scaleStaff .sn").count()) === 17, `${w}: scale screen from the title`);
  await page.locator("[data-back]:visible").click();
  ok(await page.isVisible("#scrTitle"), `${w}: back to the title`);
  // Stage select: only Lv1 open
  await page.click("#startBtn");
  ok((await page.locator(".cell.locked").count()) === 9, `${w}: 9 locked levels at first`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/stages-${w}.png` });
  // Lv1, all right and fast → S, Lv2 opens
  await page.locator(".cell").first().click();
  const lv1 = generateStage(1, "single", mulberry32(SEED));
  await page.evaluate(() => { window.__keyHz = []; });
  await playStage(page, lv1, right);
  // A right key sounds at the height written on the staff, whatever octave the key is in
  const hz = (m) => Math.round(440 * 2 ** ((m - 69) / 12));
  const heard = (await page.evaluate(() => window.__keyHz)).slice(0, 10).map(Math.round); // (the result fanfare follows)
  ok(heard.length === 10 && heard.every((f, i) => f === hz(lv1[i].notes[0].midi)), `${w}: right keys sound at the written height (${heard.join(",")})`);
  ok((await page.textContent("#resRank")).trim() === "S", `${w}: Lv1 all right → S`);
  ok((await page.textContent("#resCorrect")).trim() === "10/10", `${w}: 10/10`);
  ok(+(await page.textContent("#resScore")) > 1000, `${w}: score with combo bonus`);
  ok(await page.isVisible("#nextBtn"), `${w}: next level button`);
  ok(await page.evaluate(() => { const b = document.getElementById("nextBtn"); return b.classList.contains("primary") && !b.previousElementSibling; }), `${w}: next level is the first, main button`);
  await page.waitForTimeout(800);
  ok(!(await page.isVisible("#shareDlg")), `${w}: no new-record dialog on the first try`);
  ok(!/\d/.test(await page.locator(".review li b").first().textContent()), `${w}: answers without an octave number`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/result-${w}.png`, fullPage: true });
  // See the notes on the keys: every note of the game on the staff, linked to the keyboard both ways
  await page.click("#scaleBtn");
  ok(await page.isVisible("#scrScale"), `${w}: scale screen opens from the result`);
  ok((await page.locator("#scaleStaff .sn").count()) === 17, `${w}: treble A3–C6, 17 notes`);
  await page.locator('#scaleStaff .sn[data-i="2"] .hit').click(); // C4
  ok(await page.evaluate(() => document.querySelector('#scaleKb .key[data-midi="60"]').classList.contains("sel")), `${w}: a note lights its key`);
  ok(await page.evaluate(() => document.querySelector('#scaleStaff .sn[data-i="2"]').classList.contains("hl")), `${w}: and itself`);
  // Treble: a key shows its note in the keyboard's octave (C → the lower C, C4)
  await page.evaluate(() => { const b = document.getElementById("scaleStaff"); b.scrollLeft = b.scrollWidth; });
  await page.locator('#scaleKb .key[data-midi="60"]').dispatchEvent("pointerdown", { pointerId: 9, button: 0, isPrimary: true });
  ok(await page.evaluate(() => { const b = document.querySelector('#scaleStaff .sn[data-i="2"]').getBoundingClientRect(), r = document.getElementById("scaleStaff").getBoundingClientRect(); return b.left >= r.left - 1 && b.right <= r.right + 1; }), `${w}: the C key shows C4 on the treble staff`);
  await page.selectOption("#scaleKey", "1"); // G major
  await page.locator('#scaleKb .key[data-midi="66"]').dispatchEvent("pointerdown", { pointerId: 1, button: 0, isPrimary: true });
  ok((await page.locator("#scaleStaff .sn.hl").count()) === 2 && !(await page.locator("#scaleStaff .acc").count()), `${w}: F♯ key in G lights the F notes, no accidental`);
  await page.locator('#scaleKb .key[data-midi="65"]').dispatchEvent("pointerdown", { pointerId: 2, button: 0, isPrimary: true });
  ok((await page.locator("#scaleStaff .sn.hl").count()) === 2 && (await page.locator("#scaleStaff .acc").count()) === 2, `${w}: F key in G shows a natural`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/scale-${w}.png` });
  await page.click('#scaleClef .tab[data-staff="bass"]');
  ok((await page.locator("#scaleStaff .sn").count()) === 15, `${w}: bass E2–E4, 15 notes`);
  // A key shows its lit note nearest to the clef's own line (bass: F3, the second line from the top)
  await page.selectOption("#scaleKey", "0");
  await page.locator('#scaleKb .key[data-midi="65"]').dispatchEvent("pointerdown", { pointerId: 3, button: 0, isPrimary: true });
  const seen = (i) => page.evaluate((i) => { const b = document.querySelector('#scaleStaff .sn[data-i="' + i + '"]').getBoundingClientRect(), r = document.getElementById("scaleStaff").getBoundingClientRect(); return b.left >= r.left - 1 && b.right <= r.right + 1; }, i);
  ok(await seen(8), `${w}: the F key shows F3 on the bass staff`);
  const narrow = await page.evaluate(() => { const b = document.getElementById("scaleStaff"); return b.scrollWidth > b.clientWidth + 1; });
  ok((await page.isVisible("#scaleBar")) === narrow, `${w}: a scroll bar when the notes scroll (${narrow})`);
  if (narrow) {
    const bar = await page.locator("#scaleBar").boundingBox();
    await page.mouse.click(bar.x + bar.width - 2, bar.y + bar.height / 2);
    ok(await page.evaluate(() => { const b = document.getElementById("scaleStaff"); return b.scrollLeft >= b.scrollWidth - b.clientWidth - 2; }), `${w}: tapping the end of the bar scrolls to the end`);
  }
  await page.locator("[data-back]:visible").click();
  ok(await page.isVisible("#scrResult"), `${w}: back to the result`);
  // Lv2 all wrong → C, no next
  await page.click("#nextBtn");
  await playStage(page, generateStage(2, "single", mulberry32(SEED)), wrong);
  ok((await page.textContent("#resRank")).trim() === "C", `${w}: Lv2 all wrong → C`);
  ok(!(await page.isVisible("#nextBtn")), `${w}: no next level after C`);
  ok((await page.locator(".review li.miss").count()) === 10, `${w}: 10 misses in the review`);
  // Practice the missed notes: no time limit, the missed questions in random order, the same pool next time
  const lv2 = generateStage(2, "single", mulberry32(SEED));
  const seenBefore = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("noteflash-state")).notes).reduce((a, s) => a + s.seen, 0));
  ok(await page.isVisible("#missBtn"), `${w}: practice button after misses`);
  await page.click("#missBtn");
  await page.waitForSelector("#ready", { state: "hidden" });
  ok(!(await page.isVisible("#timebar")) || (await page.evaluate(() => getComputedStyle(document.getElementById("timebar")).visibility)) === "hidden", `${w}: no time bar in practice`);
  const hudQ = await page.textContent("#hudQ");
  await page.waitForTimeout(Math.ceil(TIME_LIMIT.single.normal * 1000) + 500);
  ok((await page.textContent("#hudQ")) === hudQ && (await page.isHidden("#verdict")), `${w}: no time-up in practice`);
  const practice = missPractice(lv2.filter((q, i, a) => a.findIndex((x) => x.id === q.id) === i), mulberry32(SEED));
  await playStage(page, practice, right);
  ok(await page.evaluate(() => document.getElementById("scrResult").classList.contains("practice")) && !(await page.isVisible("#resRank")), `${w}: practice result without rank or score`);
  ok((await page.textContent("#resCorrect")).trim() === "10/10", `${w}: practice 10/10`);
  ok(await page.isVisible("#missBtn"), `${w}: the missed notes stay for the next practice`);
  const seenAfter = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("noteflash-state")).notes).reduce((a, s) => a + s.seen, 0));
  ok(seenAfter === seenBefore, `${w}: practice does not change the note records`);
  if (w !== 1280) { await ctx.close(); ok(!errors.length, `${w}: no console errors ${errors.join(" | ")}`); continue; }
  // Lv1 again with a lower saved best: rank S and a new record → the congratulation dialog with sharing
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem("noteflash-state")); d.records["single-n-1"].score = 100; localStorage.setItem("noteflash-state", JSON.stringify(d)); });
  await page.reload(); await page.waitForSelector("#startBtn");
  await page.click("#startBtn");
  await page.locator(".cell").first().click();
  await playStage(page, generateStage(1, "single", mulberry32(SEED)), right);
  await page.waitForSelector("#shareDlg[open]", { timeout: 3000 }).catch(() => {});
  ok(await page.isVisible("#shareDlg"), `${w}: new-record dialog on a later S`);
  ok((await page.textContent("#shareTitle")).includes("Congratulations!"), `${w}: Congratulations!`);
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => { const c = document.getElementById("confetti"); const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }), `${w}: confetti`);
  ok((await page.textContent("#shareBody")).includes("up from 100"), `${w}: dialog shows the old best`);
  ok((await page.locator("#shareDlg .dlg-actions button").count()) === 1 && (await page.isVisible("#shareClose")), `${w}: only Share, with × to close`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/share-${w}.png` });
  await page.click("#shareBtn");
  await page.waitForFunction(() => document.getElementById("shareMsg").textContent || !document.getElementById("shareDlg").open);
  ok(true, `${w}: share button answers (${await page.textContent("#shareMsg")})`);
  if (await page.isVisible("#shareDlg")) await page.click("#shareClose");
  ok(!(await page.isVisible("#shareDlg")), `${w}: dialog closes`);
  // Records: accuracy, not miss rate
  await page.click("#toHomeBtn");
  await page.click("#recordsBtn");
  ok((await page.textContent("#heatGrid")).includes("Accuracy"), `${w}: heat map of accuracy`);
  await page.locator('#heatGrid rect.k[data-midi="60"][data-staff="treble"]').first().click();
  ok(/right \(\d+% accuracy\)/.test(await page.textContent("#heatInfo")), `${w}: accuracy in the key info`);
  await page.locator("[data-back]:visible").click();
  // Triad stage with labels
  await page.click("#settingsScrBtn");
  await page.click("#resetBtn");
  ok(await page.evaluate(() => document.getElementById("resetBtn").classList.contains("armed")), `${w}: reset button turns red after one press`);
  await page.waitForTimeout(4300);
  ok(!(await page.evaluate(() => document.getElementById("resetBtn").classList.contains("armed"))), `${w}: and back after 4 s`);
  await page.selectOption("#labelSel", "movable-solfege");
  await page.check("#colorChk");
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/settings-${w}.png`, fullPage: true });
  await page.locator("[data-back]:visible").click();
  await page.click("#startBtn");
  await page.locator(".tab", { hasText: "3 notes" }).click();
  await page.locator(".cell").first().click();
  const tri = generateStage(1, "triad", mulberry32(SEED));
  await playStage(page, tri, (q, i) => (i < 8 ? right(q) : wrong(q)));
  ok((await page.textContent("#resCorrect")).trim() === "8/10", `${w}: triads 8/10`);
  ok((await page.textContent("#resRank")).trim() === "A", `${w}: 8 right → A`);
  await page.click("#toHomeBtn");
  // Records
  await page.click("#recordsBtn");
  ok((await page.locator("#heatGrid svg").count()) === 4, `${w}: 4 heat maps`);
  await page.locator('#heatGrid rect.k[data-midi="64"][data-staff="treble"]').first().click();
  ok((await page.textContent("#heatInfo")).includes("answers") || (await page.textContent("#heatInfo")).includes("not asked"), `${w}: heat map info`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/records-${w}.png`, fullPage: true });
  // Weak practice runs, without a time limit; × asks, then quits
  await page.click("#weakBtn");
  await page.waitForSelector("#scrPlay:not([hidden])");
  await page.waitForSelector("#ready", { state: "hidden" });
  ok((await page.evaluate(() => getComputedStyle(document.getElementById("timebar")).visibility)) === "hidden", `${w}: weak practice has no time bar`);
  await page.click("#quitBtn"); await page.click("#quitYes");
  ok(await page.isVisible("#scrRecords"), `${w}: quit weak practice`);
  // In a stage, × asks and stops the clock while it asks
  await page.locator("[data-back]:visible").click();
  await page.click("#startBtn");
  await page.locator(".tab", { hasText: "1 note" }).click();
  await page.locator(".cell").first().click();
  await page.waitForSelector("#ready", { state: "hidden" });
  await page.click("#quitBtn");
  ok(await page.isVisible("#quitDlg"), `${w}: × asks before quitting`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/quit-${w}.png` });
  const bar = () => page.evaluate(() => document.getElementById("timefill").style.transform);
  const b1 = await bar(); await page.waitForTimeout(400);
  ok(b1 === (await bar()), `${w}: the clock stops while asking`);
  await page.click("#quitNo");
  ok(!(await page.isVisible("#quitDlg")) && (await page.isVisible("#scrPlay")), `${w}: keep playing`);
  await page.waitForTimeout(200);
  ok(b1 !== (await bar()), `${w}: the clock runs again`);
  await page.click("#quitBtn"); await page.click("#quitYes");
  ok(await page.isVisible("#scrStages"), `${w}: quit a stage`);
  // Records survive a reload
  await page.reload(); await page.waitForSelector("#startBtn");
  await page.click("#startBtn");
  ok((await page.locator(".cell.locked").count()) === 8, `${w}: Lv2 stays open after reload`);
  await ctx.close();
  ok(!errors.length, `${w}: no console errors ${errors.join(" | ")}`);
}

// Sound off: the title says the game works without sound; at volume 0 no audio is started at all
{
  const { page, ctx, errors } = await newPage({ width: 390, height: 844 });
  await page.addInitScript(() => {
    window.__ctxMade = 0;
    const AC = window.AudioContext;
    window.AudioContext = function (...a) { window.__ctxMade++; return new AC(...a); };
  });
  await page.reload(); await page.waitForSelector("#startBtn");
  ok(await page.isVisible(".silent-ok"), "silent: the title says it works with the sound off");
  await page.click("#settingsScrBtn");
  await page.$eval("#volRange", (r) => { r.value = "0"; r.dispatchEvent(new Event("input")); r.dispatchEvent(new Event("change")); });
  ok((await page.textContent("#scrSettings")).includes("no sound at all"), "silent: the volume note");
  await page.locator("[data-back]:visible").click();
  await page.click("#startBtn");
  await page.locator(".cell").first().click();
  await playStage(page, generateStage(1, "single", mulberry32(SEED)), right);
  ok((await page.evaluate(() => window.__ctxMade)) === 0 && !(await page.evaluate(() => window.__keyHz.length)), "silent: volume 0 starts no audio");
  ok((await page.textContent("#resRank")).trim() === "S", "silent: plays the same");
  await ctx.close();
  ok(!errors.length, `silent: no console errors ${errors.join(" | ")}`);
}

// Japanese and Korean pages (generated, with <base href>), if built
for (const l of ["ja", "ko"]) {
  try { await readFile(join(ROOT, "noteflash", l, "index.html")); } catch { console.log(`skip ${l}: not built`); continue; }
  const { page, ctx, errors } = await newPage({ width: 390, height: 844 }, `/noteflash/${l}/`);
  ok((await page.getAttribute("html", "lang")) === l, `${l}: lang`);
  await page.click("#startBtn");
  await page.locator(".cell").first().click();
  await playStage(page, generateStage(1, "single", mulberry32(SEED)), right);
  ok((await page.textContent("#resRank")).trim() === "S", `${l}: plays`);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/result-${l}.png` });
  await ctx.close();
  ok(!errors.length, `${l}: no console errors ${errors.join(" | ")}`);
}
// Guide pages and articles (scripts/pages/*.mjs): load, images present, no sideways scroll on a phone
for (const l of ["", "ja/", "ko/"]) {
  for (const slug of ["guide", "faq", "read-faster", "bass-clef", "key-signatures"]) {
    const { page, ctx, errors } = await newPage({ width: 390, height: 844 }, `/noteflash/${l}${slug}/`);
    await page.$$eval("img", (imgs) => Promise.all(imgs.map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); })));
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    ok(!broken.length && !wide && (await page.locator("h1").count()) === 1, `${l}${slug}: loads ${broken.join(" ")}${wide ? " (scrolls sideways)" : ""}`);
    await ctx.close();
    ok(!errors.length, `${l}${slug}: no console errors ${errors.join(" | ")}`);
  }
}
await browser.close();
server.close();
if (failures) { console.error(failures + " failure(s)"); process.exit(1); }
console.log("all ok");
