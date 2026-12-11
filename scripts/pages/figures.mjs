// Staff figures for the guide pages: several notes in a row on one staff (or a grand staff), each with a
// label under it. Drawn with the same Bravura outlines as the app (public/noteflash/glyphs.mjs), as an
// inline SVG string, so the figures are part of the page (no image files) and always match the app.
//
// staffFigure({ clef, fifths, notes, title, wide })
//   clef:   "treble" | "bass" | "grand"
//   fifths: key signature (sharps > 0, flats < 0)
//   notes:  [{ at: "C4", acc: "sharp" | "flat" | "natural", label: "C", hi: true, staff: "treble" | "bass", col: 0 }]
//           (col: the column; notes with the same col are a chord. The default is one column per note)
//           (staff: only on a grand staff; the default is treble when at ≥ C4)
//   title:  accessible name of the figure (also shown as the caption by fig())

import { GLYPHS } from "../../public/noteflash/glyphs.mjs";
import { parseD } from "../../public/noteflash/generator.mjs";
import { escapeHtml } from "./layout.mjs";

const SP = 10;
const K = SP / 250;
const HEAD_W = GLYPHS.noteheadWhole.w * K;
const BOTTOM = { treble: 4 * 7 + 2, bass: 2 * 7 + 4 }; // E4, G2
const SHARP_POS = [38, 35, 39, 36, 33, 37, 34];
const FLAT_POS = [34, 37, 33, 36, 32, 35, 31];
const ACC = { sharp: "accidentalSharp", flat: "accidentalFlat", natural: "accidentalNatural" };
const HI = "#d9480f"; // the app's "wrong / attention" orange
const STEP = 36; // distance between notes
const r = (v) => Math.round(v * 100) / 100;

function glyph(name, x, y, extra = "", sx = K, sy = K) {
  return `<path d="${GLYPHS[name].d}" transform="translate(${r(x)} ${r(y)}) scale(${sx} ${-sy})"${extra}/>`;
}

export function staffFigure({ clef = "treble", fifths = 0, notes = [], title = "" }) {
  const grand = clef === "grand";
  const TOP = 44, GAP = 64;
  const staves = grand ? { treble: TOP, bass: TOP + 4 * SP + GAP } : { [clef]: TOP };
  const yOf = (staff, d) => staves[staff] + 4 * SP - (d - BOTTOM[staff]) * (SP / 2);
  const left = grand ? 16 : 6;
  const keyW = Math.abs(fifths) * ((fifths > 0 ? GLYPHS.accidentalSharp.w : GLYPHS.accidentalFlat.w) * K + 2);
  const x0 = left + 5 + GLYPHS.gClef.w * K + 6 + keyW + 22;
  const cols = notes.map((n, i) => (n.col ?? i));
  const width = Math.max(x0 + (Math.max(-1, ...cols) + 1) * STEP + 4, 120);
  const lowest = grand ? "bass" : clef;
  // Labels go under the staff, or under the lowest note when it hangs below
  const placed = notes.map((n) => {
    const d = parseD(n.at);
    return { ...n, d, staff: grand ? n.staff || (d >= parseD("C4") ? "treble" : "bass") : clef };
  });
  const lowY = Math.max(staves[lowest] + 4 * SP, ...placed.filter((n) => n.staff === lowest).map((n) => yOf(n.staff, n.d) + 5));
  const labelY = lowY + 22;
  const height = labelY + 8;
  const parts = [];
  for (const [staff, top] of Object.entries(staves)) {
    for (let i = 0; i < 5; i++) parts.push(`<line x1="${left}" x2="${width - 2}" y1="${top + i * SP}" y2="${top + i * SP}" stroke="currentColor" stroke-width="1.3"/>`);
    const cx = left + 5;
    parts.push(staff === "treble" ? glyph("gClef", cx, top + 3 * SP) : glyph("fClef", cx, top + SP));
    let x = cx + GLYPHS.gClef.w * K + 6;
    const pos = fifths > 0 ? SHARP_POS : FLAT_POS, g = fifths > 0 ? "accidentalSharp" : "accidentalFlat";
    for (let i = 0; i < Math.abs(fifths); i++) {
      parts.push(glyph(g, x, yOf(staff, pos[i] - (staff === "bass" ? 14 : 0))));
      x += GLYPHS[g].w * K + 2;
    }
  }
  if (grand) {
    const top = staves.treble, bottom = staves.bass + 4 * SP;
    parts.push(`<line x1="${left}" x2="${left}" y1="${top}" y2="${bottom}" stroke="currentColor" stroke-width="1.3"/>`);
    parts.push(glyph("brace", 3, bottom, "", (bottom - top) / 1000 * 0.9, (bottom - top) / 1000));
  }
  placed.forEach((n, i) => {
    const { d, staff } = n;
    const x = x0 + cols[i] * STEP;
    const y = yOf(staff, d);
    const bottomD = BOTTOM[staff], topD = bottomD + 8;
    for (let l = bottomD - 2; l >= d; l -= 2) parts.push(`<line x1="${r(x - 5)}" x2="${r(x + HEAD_W + 5)}" y1="${yOf(staff, l)}" y2="${yOf(staff, l)}" stroke="currentColor" stroke-width="1.6"/>`);
    for (let l = topD + 2; l <= d; l += 2) parts.push(`<line x1="${r(x - 5)}" x2="${r(x + HEAD_W + 5)}" y1="${yOf(staff, l)}" y2="${yOf(staff, l)}" stroke="currentColor" stroke-width="1.6"/>`);
    const fill = n.hi ? ` fill="${HI}"` : "";
    if (n.acc) parts.push(glyph(ACC[n.acc], x - 3 - GLYPHS[ACC[n.acc]].w * K, y, fill));
    parts.push(glyph("noteheadWhole", x, y, fill));
    if (n.label) {
      const w = n.hi ? ' font-weight="700" fill="' + HI + '"' : "";
      parts.push(`<text x="${r(x + HEAD_W / 2)}" y="${labelY}" text-anchor="middle" font-size="12"${w}>${escapeHtml(n.label)}</text>`);
    }
  });
  const t = title ? `<title>${escapeHtml(title)}</title>` : "";
  return `<svg class="staff-fig" viewBox="0 0 ${r(width)} ${r(height)}" width="${r(width * 1.4)}" role="img" xmlns="http://www.w3.org/2000/svg">${t}<g fill="currentColor" stroke="none" font-family="inherit">${parts.join("")}</g></svg>`;
}

// A figure with a caption
export const fig = (opts, caption = opts.title) =>
  `<figure class="staff">
${staffFigure(opts)}
<figcaption>${caption}</figcaption>
</figure>`;
