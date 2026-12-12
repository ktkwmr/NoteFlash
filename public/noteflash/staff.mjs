// Draws a question as SVG: the staff (or grand staff with a brace), clef, key signature, whole-note
// heads, ledger lines, and accidentals. The symbols are Bravura's outlines (glyphs.mjs). No DOM: returns
// an SVG string, so it also runs in node.
//
// Units: a staff space is 10. The viewBox is the same for every question of a kind (single staff /
// grand staff), so the staff keeps its size and place from one question to the next, and the highest
// and lowest notes of every level (C6 with ledger lines, E2) fit.

import { GLYPHS } from "./glyphs.mjs";

const SP = 10; // staff space
const K = SP / 250; // font units → staff units
const HEAD_W = GLYPHS.noteheadWhole.w * K;
// Diatonic index of the bottom line: treble E4, bass G2
const BOTTOM = { treble: 4 * 7 + 2, bass: 2 * 7 + 4 };
// Key signature positions (diatonic index) on the treble staff; the bass staff is two octaves (14) lower
const SHARP_POS = [38, 35, 39, 36, 33, 37, 34]; // F5 C5 G5 D5 A4 E5 B4
const FLAT_POS = [34, 37, 33, 36, 32, 35, 31]; // B4 E5 A4 D5 G4 C5 F4
const ACC_GLYPH = { sharp: "accidentalSharp", flat: "accidentalFlat", natural: "accidentalNatural" };

const TOP_MARGIN = 40, BOTTOM_MARGIN = 34, GRAND_GAP = 50, WIDTH = 220;
const NOTE_X = 150; // left edge of the main notehead column

// Colours for the colour hint, by letter (C D E F G A B). The same hues as the keyboard's light fills.
export const STEP_COLORS = {
  C: "#d6453d", D: "#e07b1a", E: "#b58f00", F: "#2f9e44", G: "#1c7ed6", A: "#5f3dc4", B: "#c2255c",
};

function glyph(name, x, y, sx = K, sy = K, extra = "") {
  return `<path d="${GLYPHS[name].d}" transform="translate(${r(x)} ${r(y)}) scale(${sx} ${-sy})"${extra}/>`;
}
const r = (v) => Math.round(v * 100) / 100;

// Where things go: the staves (top y of each staff) for this kind of question
export function layout(q) {
  if (!q.grand) return { height: TOP_MARGIN + 4 * SP + BOTTOM_MARGIN, staves: { [q.staff]: TOP_MARGIN } };
  const bassTop = TOP_MARGIN + 4 * SP + GRAND_GAP;
  return { height: bassTop + 4 * SP + BOTTOM_MARGIN, staves: { treble: TOP_MARGIN, bass: bassTop } };
}
// y of a diatonic index on a staff whose top line is at `top`
const yOf = (staff, top, d) => top + 4 * SP - (d - BOTTOM[staff]) * (SP / 2);

// Noteheads of a chord: a note a second above an unshifted note goes to the right of the stem side
export function headColumns(notes) {
  const shift = [];
  notes.forEach((n, i) => { shift[i] = i > 0 && n.d - notes[i - 1].d === 1 && !shift[i - 1]; });
  return shift;
}
// Accidental columns, from the top note down: a new column when an accidental would be closer than
// a sixth (6 staff steps) to one already in the column
export function accidentalColumns(notes) {
  const cols = [], out = new Array(notes.length).fill(-1);
  for (let i = notes.length - 1; i >= 0; i--) {
    if (!notes[i].acc) continue;
    let c = 0;
    while (cols[c] && cols[c].some((d) => Math.abs(d - notes[i].d) < 6)) c++;
    (cols[c] = cols[c] || []).push(notes[i].d);
    out[i] = c;
  }
  return out;
}

// options: { colors: colour the noteheads by letter, title: accessible name }
export function renderStaff(q, options = {}) {
  const L = layout(q);
  const staffLeft = q.grand ? 16 : 6, staffRight = WIDTH - 6;
  const parts = [];
  // Staff lines, clefs, key signatures
  for (const [staff, top] of Object.entries(L.staves)) {
    for (let i = 0; i < 5; i++) parts.push(`<line x1="${staffLeft}" x2="${staffRight}" y1="${top + i * SP}" y2="${top + i * SP}" stroke="currentColor" stroke-width="1.3"/>`);
    const clefX = staffLeft + 5;
    if (staff === "treble") parts.push(glyph("gClef", clefX, top + 3 * SP));
    else parts.push(glyph("fClef", clefX, top + SP));
    let x = clefX + GLYPHS.gClef.w * K + 6;
    const f = q.fifths || 0;
    const pos = f > 0 ? SHARP_POS : FLAT_POS;
    for (let i = 0; i < Math.abs(f); i++) {
      const d = pos[i] - (staff === "bass" ? 14 : 0);
      const name = f > 0 ? "accidentalSharp" : "accidentalFlat";
      parts.push(glyph(name, x, yOf(staff, top, d)));
      x += GLYPHS[name].w * K + 2;
    }
  }
  // System line and brace for the grand staff
  if (q.grand) {
    const top = L.staves.treble, bottom = L.staves.bass + 4 * SP;
    parts.push(`<line x1="${staffLeft}" x2="${staffLeft}" y1="${top}" y2="${bottom}" stroke="currentColor" stroke-width="1.3"/>`);
    parts.push(glyph("brace", 3, bottom, (bottom - top) / 1000 * 0.9, (bottom - top) / 1000));
  }
  // Notes
  const top = L.staves[q.staff];
  const notes = q.notes;
  const shift = headColumns(notes), accCol = accidentalColumns(notes);
  const xs = notes.map((n, i) => NOTE_X + (shift[i] ? HEAD_W - 1.2 : 0));
  // Ledger lines: below the bottom line and above the top line, one per line position the notes reach
  const bottomD = BOTTOM[q.staff], topD = bottomD + 8;
  const ledgerAt = (d) => {
    const ns = notes.map((n, i) => ({ n, x: xs[i] })).filter(({ n }) => (d < bottomD ? n.d <= d : n.d >= d));
    if (!ns.length) return;
    const x1 = Math.min(...ns.map((o) => o.x)) - 4, x2 = Math.max(...ns.map((o) => o.x)) + HEAD_W + 4;
    parts.push(`<line x1="${r(x1)}" x2="${r(x2)}" y1="${yOf(q.staff, top, d)}" y2="${yOf(q.staff, top, d)}" stroke="currentColor" stroke-width="1.6"/>`);
  };
  const minD = Math.min(...notes.map((n) => n.d)), maxD = Math.max(...notes.map((n) => n.d));
  for (let d = bottomD - 2; d >= minD; d -= 2) ledgerAt(d);
  for (let d = topD + 2; d <= maxD; d += 2) ledgerAt(d);
  // Accidentals, columns to the left of the noteheads
  const leftHead = Math.min(...xs);
  notes.forEach((n, i) => {
    if (!n.acc) return;
    const g = ACC_GLYPH[n.acc];
    const x = leftHead - 3 - (accCol[i] + 1) * 12 + (12 - GLYPHS[g].w * K) / 2;
    parts.push(glyph(g, x, yOf(q.staff, top, n.d)));
  });
  notes.forEach((n, i) => {
    const fill = options.colors ? ` fill="${STEP_COLORS[n.step]}"` : "";
    parts.push(glyph("noteheadWhole", xs[i], yOf(q.staff, top, n.d), K, K, fill + ' class="nh"'));
  });
  const title = options.title ? `<title>${String(options.title).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>` : "";
  return `<svg class="staff-svg" viewBox="0 0 ${WIDTH} ${L.height}" role="img" xmlns="http://www.w3.org/2000/svg">${title}<g fill="currentColor" stroke="none">${parts.join("")}</g></svg>`;
}

// The scale view: one staff with its clef and key signature, and the given notes in a row, low → high.
// Two SVGs of the same height: the head (clef and key signature) stays put, the notes scroll sideways
// beside it on a narrow screen. notes: [{ d, step }]. options: { hl: Set of note indexes to highlight,
// acc: { index: "sharp" | "flat" | "natural" } accidentals to show beside them, colors: colour by
// letter, title }. Each note is a <g class="sn" data-i="…"> with a transparent rectangle the full
// height of the staff, so a tap anywhere in its column hits it.
export const SCALE_GAP = 26; // from one note to the next (room for an accidental in between)
const staffLines = (x1, x2, top) => Array.from({ length: 5 }, (_, i) => `<line x1="${r(x1)}" x2="${r(x2)}" y1="${top + i * SP}" y2="${top + i * SP}" stroke="currentColor" stroke-width="1.3"/>`).join("");
export function renderScale(staff, fifths, notes, options = {}) {
  const top = TOP_MARGIN, height = TOP_MARGIN + 4 * SP + BOTTOM_MARGIN;
  const hl = options.hl || new Set(), accs = options.acc || {};
  const svg = (cls, w, body, title = "") => `<svg class="${cls}" viewBox="0 0 ${r(w)} ${height}" width="${r(w)}" height="${height}"${title ? ' role="img"' : ' aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${title}<g fill="currentColor" stroke="none">${body}</g></svg>`;
  // Head: clef and key signature
  const head = [];
  const clefX = 11;
  if (staff === "treble") head.push(glyph("gClef", clefX, top + 3 * SP));
  else head.push(glyph("fClef", clefX, top + SP));
  let x = clefX + GLYPHS.gClef.w * K + 6;
  const f = fifths || 0, pos = f > 0 ? SHARP_POS : FLAT_POS;
  for (let i = 0; i < Math.abs(f); i++) {
    const name = f > 0 ? "accidentalSharp" : "accidentalFlat";
    head.push(glyph(name, x, yOf(staff, top, pos[i] - (staff === "bass" ? 14 : 0))));
    x += GLYPHS[name].w * K + 2;
  }
  const headW = Math.max(x + 4, 44);
  // Notes
  const firstX = 18, width = firstX + (notes.length - 1) * SCALE_GAP + HEAD_W + 12;
  const parts = [staffLines(0, width - 6, top)];
  const bottomD = BOTTOM[staff], topD = bottomD + 8;
  const ledger = (nx, d) => `<line x1="${r(nx - 4)}" x2="${r(nx + HEAD_W + 4)}" y1="${yOf(staff, top, d)}" y2="${yOf(staff, top, d)}" stroke="currentColor" stroke-width="1.6"/>`;
  notes.forEach((n, i) => {
    const nx = firstX + i * SCALE_GAP, y = yOf(staff, top, n.d);
    const g = [`<rect class="hit" x="${r(nx - SCALE_GAP / 2 + HEAD_W / 2)}" y="0" width="${SCALE_GAP}" height="${height}" fill="transparent"/>`];
    for (let d = bottomD - 2; d >= n.d; d -= 2) g.push(ledger(nx, d));
    for (let d = topD + 2; d <= n.d; d += 2) g.push(ledger(nx, d));
    const acc = accs[i];
    if (acc) { const gl = ACC_GLYPH[acc]; g.push(glyph(gl, nx - 3 - GLYPHS[gl].w * K, y, K, K, ' class="acc"')); }
    const fill = options.colors && !hl.has(i) ? ` fill="${STEP_COLORS[n.step]}"` : "";
    g.push(glyph("noteheadWhole", nx, y, K, K, fill + ' class="nh"'));
    parts.push(`<g class="sn${hl.has(i) ? " hl" : ""}" data-i="${i}">${g.join("")}</g>`);
  });
  const title = options.title ? `<title>${String(options.title).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>` : "";
  return {
    head: svg("scale-head", headW, `<line x1="6" x2="6" y1="${top}" y2="${top + 4 * SP}" stroke="currentColor" stroke-width="1.3"/>` + staffLines(6, headW, top) + head.join("")),
    notes: svg("scale-notes", width, parts.join(""), title),
  };
}
