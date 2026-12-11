#!/usr/bin/env node
// Generates the Japanese and Korean pages (public/noteflash/ja/index.html, ko/index.html)
// from public/noteflash/index.html, so only index.html is edited by hand.
//
// - <head>: lang, title, description, canonical, Open Graph, and JSON-LD are
//   replaced with the versions below. <base href="/noteflash/">
//   is added so relative URLs (icons, manifest, sw.js, THIRD_PARTY_LICENSES.md)
//   still point to the files in public/noteflash/.
// - <body>: the text of data-i18n / data-i18n-html / data-i18n-attr elements
//   is replaced with the strings of that language from the I18N object in index.html,
//   so search engines see the page's own language without running JavaScript.
// - <html data-page-lang="ja"> (or "ko") makes the app show that language regardless of the
//   browser language (?lang=en still switches to English).
//
// Every replacement must match exactly once; otherwise the script fails, so a
// change in index.html that breaks it is noticed instead of silently ignored.
// Every language in I18N must have the same keys as I18N.en.
//
// Usage: node scripts/build-ja.mjs [--check]
//   --check  do not write; exit 1 if a generated page is out of date.
// Runs automatically before `wrangler deploy` / `wrangler dev` (build.command in wrangler.jsonc).

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SRC = fileURLToPath(new URL("../public/noteflash/index.html", import.meta.url));
const CHECK = process.argv.includes("--check");

const BASE_URL = "https://ktkwmr.com/noteflash/";
const OG_LOCALE = { en: "en_US", ja: "ja_JP", ko: "ko_KR" };

// The text for search results and social media shares, for each generated page
const PAGES = {
  ja: {
    TITLE: "譜読み練習ゲーム｜五線譜の音符をピアノの鍵盤で答える – NoteFlash",
    DESCRIPTION: "五線譜に出た音符（和音も）を、時間切れの前にピアノの鍵盤で答える無料の譜読み練習ゲーム。ト音記号・ヘ音記号・大譜表、調号や♯・♭、少しずつ難しくなる 10 のレベルと HARD モード、苦手な音の記録、デイリーチャレンジ。スマホでも PC でも、登録不要で遊べます。",
    OG_DESCRIPTION: "五線譜の音符を見て、時間内にピアノの鍵盤で答える譜読みゲーム。10 レベル・和音・HARD モード・デイリーチャレンジ。無料・登録不要。",
    OG_IMAGE_ALT: "NoteFlash：ピアノの鍵盤の上に五線譜の音符と残り時間のバー",
    LD_DESCRIPTION: "五線譜に出た音符・和音を、時間内にピアノの鍵盤で答える譜読み練習ゲーム。10 のレベル、HARD モード、苦手な音の記録、デイリーチャレンジ付き。",
  },
  ko: {
    TITLE: "악보 읽기 연습 게임｜오선의 음표를 피아노 건반으로 맞히기 – NoteFlash",
    DESCRIPTION: "오선에 나온 음표(화음도)를 시간이 다 되기 전에 피아노 건반으로 답하는 무료 악보 읽기 연습 게임. 높은음자리표·낮은음자리표·큰보표, 조표와 ♯·♭, 조금씩 어려워지는 10단계와 HARD 모드, 약한 음 기록, 데일리 챌린지. 휴대폰과 PC에서, 회원 가입 없이 즐길 수 있습니다.",
    OG_DESCRIPTION: "오선의 음표를 보고 제한 시간 안에 피아노 건반으로 답하는 악보 읽기 게임. 10단계·화음·HARD 모드·데일리 챌린지. 무료, 가입 없음.",
    OG_IMAGE_ALT: "NoteFlash: 피아노 건반 위에 오선의 음표와 남은 시간 막대",
    LD_DESCRIPTION: "오선에 나온 음표·화음을 제한 시간 안에 피아노 건반으로 답하는 악보 읽기 연습 게임. 10단계, HARD 모드, 약한 음 기록, 데일리 챌린지 포함.",
  },
};

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Windows checkouts may have CRLF line endings (Git's core.autocrlf); the patterns below expect LF
const toLf = (s) => s.replace(/\r\n/g, "\n");
const src = toLf(await readFile(SRC, "utf8"));
const headEnd = src.indexOf("</head>");
if (headEnd < 0) throw new Error("</head> not found in index.html");

// Read the I18N object literal from the app script
const m = src.match(/const I18N = (\{[\s\S]*?\n {6}\});/);
if (!m) throw new Error("I18N object not found in index.html");
const I18N = vm.runInNewContext("(" + m[1] + ")");
const enKeys = Object.keys(I18N.en);
for (const l of Object.keys(I18N)) {
  const keys = Object.keys(I18N[l]);
  const missing = enKeys.filter((k) => !keys.includes(k));
  const extra = keys.filter((k) => !enKeys.includes(k));
  if (missing.length || extra.length) throw new Error(`I18N.${l}: missing ${JSON.stringify(missing)}, not in I18N.en ${JSON.stringify(extra)}`);
}
for (const l of Object.keys(PAGES)) if (!I18N[l]) throw new Error(`I18N.${l} is missing`);

function build(lang, P) {
  const url = BASE_URL + lang + "/";
  // <head> only: the scripts in <body> also contain tags like <title>
  let head = src.slice(0, headEnd);
  function replaceOnce(pattern, replacement, label) {
    const count = (head.match(new RegExp(pattern.source, "g")) || []).length;
    if (count !== 1) throw new Error(`${label}: expected 1 match in the <head> of index.html, found ${count}`);
    head = head.replace(pattern, replacement);
  }

  // ---------- <head> ----------
  replaceOnce(/<html lang="en">/, `<html lang="${lang}" data-page-lang="${lang}">`, "html lang");
  replaceOnce(/(<meta charset="UTF-8" \/>\n)/, '$1  <base href="/noteflash/" />\n', "base");
  replaceOnce(/<title>[^<]*<\/title>/, `<title>${escapeText(P.TITLE)}</title>`, "title");
  replaceOnce(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(P.DESCRIPTION)}$2`, "description");
  replaceOnce(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, "canonical");
  replaceOnce(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(P.TITLE)}$2`, "og:title");
  replaceOnce(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(P.OG_DESCRIPTION)}$2`, "og:description");
  // og:locale and its alternates: this page's locale first, then the others
  const others = Object.keys(OG_LOCALE).filter((l) => l !== lang);
  replaceOnce(
    /<meta property="og:locale" content="[^"]*" \/>\n(?: {2}<meta property="og:locale:alternate" content="[^"]*" \/>\n)+/,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />\n` +
      others.map((l) => `  <meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />\n`).join(""),
    "og:locale"
  );
  replaceOnce(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, "og:url");
  replaceOnce(/(<meta property="og:image:alt" content=")[^"]*(")/, `$1${escapeAttr(P.OG_IMAGE_ALT)}$2`, "og:image:alt");
  replaceOnce(/("url": ")https:\/\/ktkwmr\.com\/noteflash\/(")/, `$1${url}$2`, "JSON-LD url");
  replaceOnce(/("description": ")[^"]*(")/, `$1${P.LD_DESCRIPTION}$2`, "JSON-LD description");
  replaceOnce(/"inLanguage": "en"/, `"inLanguage": "${lang}"`, "JSON-LD inLanguage");

  let html = head + src.slice(headEnd);

  // ---------- <body> ----------
  const str = (key) => {
    if (!(key in I18N[lang])) throw new Error(`I18N.${lang} has no key "${key}"`);
    return I18N[lang][key];
  };

  // Only the app markup is translated (not the script, which also contains these attribute names)
  const bodyStart = html.indexOf("<body>");
  const scriptStart = html.indexOf("<script>", bodyStart);
  let body = html.slice(bodyStart, scriptStart);
  const expected = (body.match(/\sdata-i18n(?:-html|-attr)?="/g) || []).length;
  let done = 0;

  // data-i18n: plain text content
  body = body.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (all, open, tag, key, text, close) => {
    done++;
    return open + escapeText(str(key)) + close;
  });
  // data-i18n-html: fixed HTML content (ends at the first closing tag of the same name)
  body = body.replace(/(<(\w+)\b[^>]*\sdata-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, tag, key, inner, close) => {
    done++;
    return open + str(key) + close;
  });
  // data-i18n-attr: attribute values ("attr:key;attr:key")
  body = body.replace(/<\w+\b[^>]*\sdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, spec) => {
    done++;
    for (const pair of spec.split(";")) {
      const [attr, key] = pair.split(":");
      const re = new RegExp(`(\\s${attr}=")[^"]*(")`);
      if (!re.test(tag)) throw new Error(`data-i18n-attr: ${attr}="…" not found in ${tag}`);
      tag = tag.replace(re, `$1${escapeAttr(str(key))}$2`);
    }
    return tag;
  });
  if (done !== expected) throw new Error(`Translated ${done} of ${expected} data-i18n elements; check the markup in index.html`);
  html = html.slice(0, bodyStart) + body + html.slice(scriptStart);

  return html.replace(/^<!DOCTYPE html>\n/, "<!DOCTYPE html>\n<!-- Generated from ../index.html by scripts/build-ja.mjs. Do not edit. -->\n");
}

// ---------- write ----------
let stale = 0;
for (const [lang, P] of Object.entries(PAGES)) {
  const out = fileURLToPath(new URL(`../public/noteflash/${lang}/index.html`, import.meta.url));
  const html = build(lang, P);
  let current = null;
  try { current = toLf(await readFile(out, "utf8")); } catch {}
  if (current === html) {
    console.log(`${lang}/index.html is up to date.`);
  } else if (CHECK) {
    console.error(`${lang}/index.html is out of date. Run: node scripts/build-ja.mjs`);
    stale++;
  } else {
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    console.log("Wrote " + out);
  }
}
if (stale) process.exit(1);
