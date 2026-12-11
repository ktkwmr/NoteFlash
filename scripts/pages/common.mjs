// Helpers shared by the guide pages. Values the app also uses (levels, time limits, ranks, score) are
// read from the app's config.mjs, not copied (WEBAPP_BASELINE.md §10-8), so the guide follows a change.
import { readFileSync } from "node:fs";
import { LEVELS, LEVEL_IDS, TIME_LIMIT, BASE_POINTS, POINTS_PER_TENTH, COMBO, RANK_S_TIME, RANK_A, RANK_B, QUESTIONS } from "../../public/noteflash/config.mjs";
import { escapeHtml, wideTable } from "./layout.mjs";

export { LEVELS, LEVEL_IDS, TIME_LIMIT, BASE_POINTS, POINTS_PER_TENTH, COMBO, RANK_S_TIME, RANK_A, RANK_B, QUESTIONS };

// A screenshot from scripts/render-guide-images.mjs, with its real size (no layout shift while it loads)
export function shot(lang, name, alt, caption = "") {
  const file = new URL(`../../public/noteflash/img/guide/${lang}-${name}.png`, import.meta.url);
  const png = readFileSync(file);
  const w = png.readUInt32BE(16) / 2, h = png.readUInt32BE(20) / 2; // taken at deviceScaleFactor 2
  return `<figure class="shot phone">
<img src="/noteflash/img/guide/${lang}-${name}.png" width="${w}" height="${h}" alt="${escapeHtml(alt)}" loading="lazy" />
${caption ? `<figcaption>${caption}</figcaption>` : ""}
</figure>`;
}

// Note names by language (the app's default naming for each language)
const NAMES = { en: "CDEFGAB".split(""), ja: ["ド", "レ", "ミ", "ファ", "ソ", "ラ", "シ"], ko: ["도", "레", "미", "파", "솔", "라", "시"] };
export const nameOf = (lang, letter) => NAMES[lang]["CDEFGAB".indexOf(letter)];

const T = {
  en: {
    lv: "Level", staff: "Staff", range: "Range", keys: "Key signature", acc: "Accidentals",
    treble: "Treble", bass: "Bass", either: "Treble or bass", grand: "Grand staff",
    none: "—", upTo: (n) => (n === 1 ? "1 ♯ or ♭" : `up to ${n} ♯ or ♭`), share: (p) => `${p}% of notes`,
    cap: "The levels of every mode. The same table is in the app (the line under the level buttons).",
  },
  ja: {
    lv: "レベル", staff: "譜表", range: "音域", keys: "調号", acc: "臨時記号",
    treble: "ト音記号", bass: "ヘ音記号", either: "ト音かヘ音", grand: "大譜表",
    none: "—", upTo: (n) => (n === 1 ? "♯・♭ 1個" : `${n}個まで`), share: (p) => `音符の ${p}%`,
    cap: "どのモードも同じレベル分けです。アプリでもレベルのボタンの下に説明が出ます。",
  },
  ko: {
    lv: "레벨", staff: "보표", range: "음역", keys: "조표", acc: "임시표",
    treble: "높은음자리표", bass: "낮은음자리표", either: "높은음 또는 낮은음", grand: "큰보표",
    none: "—", upTo: (n) => (n === 1 ? "♯·♭ 1개" : `${n}개까지`), share: (p) => `음표의 ${p}%`,
    cap: "모든 모드의 레벨 구성은 같습니다. 앱에서도 레벨 버튼 아래에 설명이 나옵니다.",
  },
};
const dash = (lang) => (lang === "en" ? "–" : "〜");

export function levelTable(lang) {
  const t = T[lang];
  const rows = LEVEL_IDS.map((id) => {
    const L = LEVELS[id];
    const staff = L.staves[0] === "grand" ? t.grand : L.staves.length > 1 ? t.either : t[L.staves[0]];
    const ranges = Object.values(L.range);
    const lo = ranges.map((r) => r[0]).sort((a, b) => a[1] - b[1] || "CDEFGAB".indexOf(a[0]) - "CDEFGAB".indexOf(b[0]))[0];
    const hi = ranges.map((r) => r[1]).sort((a, b) => b[1] - a[1] || "CDEFGAB".indexOf(b[0]) - "CDEFGAB".indexOf(a[0]))[0];
    const maxKey = Math.max(...L.keys.map(Math.abs));
    return `      <tr><th scope="row">Lv${id}</th><td>${staff}</td><td>${lo}${dash(lang)}${hi}</td><td>${maxKey ? t.upTo(maxKey) : t.none}</td><td>${L.accidental ? t.share(Math.round(L.accidental * 100)) : t.none}</td></tr>`;
  }).join("\n");
  return wideTable(lang, `  <table>
    <thead><tr><th scope="col">${t.lv}</th><th scope="col">${t.staff}</th><th scope="col">${t.range}</th><th scope="col">${t.keys}</th><th scope="col">${t.acc}</th></tr></thead>
    <tbody>
${rows}
    </tbody>
  </table>`) + `\n<p class="cap">${t.cap}</p>`;
}

// FAQ: a definition list (the same questions go into the FAQPage JSON-LD in build-pages.mjs)
export const faqList = (faq) => `<dl class="faq">
${faq.map((qa) => `  <dt id="${qa.id}">${qa.q}</dt>\n  <dd>${qa.a}</dd>`).join("\n")}
</dl>`;

// A short list of the other guides, for "Read next"
export const toc = (title, items) => `<nav class="toc" aria-label="${escapeHtml(title)}"><b>${title}</b><ol>
${items.map(([id, text]) => `  <li><a href="#${id}">${text}</a></li>`).join("\n")}
</ol></nav>`;
