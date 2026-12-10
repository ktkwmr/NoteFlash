// Question generation: makes each question on the spot from the conditions of the level (config.mjs),
// with a seeded random number generator so a seed always gives the same questions (the daily challenge).
// No DOM.
//
// A note: { step: "C".."B", octave, alter: -1 | 0 | 1 (the sounding pitch, key signature applied),
//           acc: null | "sharp" | "flat" | "natural" (the accidental written before it),
//           d: diatonic index (octave * 7 + step; the staff position), midi, pc (pitch class 0–11) }
// A question: { staff: "treble" | "bass", grand: bool, fifths, notes: [low → high], id }

import { LEVELS, NOTE_COUNT, CHORD_SPAN, TRIAD_SHARE, NO_REPEAT, QUESTIONS, WEAK_MIN_SEEN, WEAK_MISS_WEIGHT, WEAK_SLOW_WEIGHT, DAILY_LEVEL } from "./config.mjs";

export const STEPS = "CDEFGAB";
const SEMI = [0, 2, 4, 5, 7, 9, 11];

// ---------- Random numbers ----------
// mulberry32: a small, fast generator with a 32-bit state
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// A 32-bit seed from a string (FNV-1a)
export function seedFrom(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
const randInt = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1)); // lo..hi inclusive
const pick = (rng, list) => list[Math.floor(rng() * list.length)];

// ---------- Notes ----------
// "C4" → diatonic index
export function parseD(name) {
  const m = /^([A-G])(-?\d)$/.exec(name);
  if (!m) throw new Error("bad note " + name);
  return +m[2] * 7 + STEPS.indexOf(m[1]);
}
// The alteration a key signature gives a step (0 = C … 6 = B): sharps F C G D A E B, flats B E A D G C F
const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6], FLAT_ORDER = [6, 2, 5, 1, 4, 0, 3];
export function keyAlter(stepIndex, fifths) {
  if (fifths > 0) return SHARP_ORDER.slice(0, fifths).includes(stepIndex) ? 1 : 0;
  if (fifths < 0) return FLAT_ORDER.slice(0, -fifths).includes(stepIndex) ? -1 : 0;
  return 0;
}
// Never asked: E♯ B♯ F♭ C♭ (and no double sharps or flats: alter is always -1, 0 or 1)
export function excluded(stepIndex, alter) {
  const s = STEPS[stepIndex];
  return (alter === 1 && (s === "E" || s === "B")) || (alter === -1 && (s === "F" || s === "C"));
}
export function makeNote(d, alter, fifths) {
  const i = ((d % 7) + 7) % 7, octave = Math.floor(d / 7);
  const ka = keyAlter(i, fifths);
  const acc = alter === ka ? null : alter === 1 ? "sharp" : alter === -1 ? "flat" : "natural";
  const midi = (octave + 1) * 12 + SEMI[i] + alter;
  return { step: STEPS[i], octave, alter, acc, d, midi, pc: ((midi % 12) + 12) % 12 };
}
export const noteLabel = (n) => n.step + (n.alter === 1 ? "♯" : n.alter === -1 ? "♭" : "") + n.octave;

// The alteration for a note at d: the key signature's, or (with the level's accidental share) a written ♯ / ♭ / ♮
function chooseAlter(d, fifths, lv, rng) {
  const i = ((d % 7) + 7) % 7, ka = keyAlter(i, fifths);
  if (lv.whiteOnly || !(lv.accidental > 0) || rng() >= lv.accidental) return ka;
  const options = ka === 0 ? [1, -1].filter((a) => !excluded(i, a)) : [0];
  return options.length ? pick(rng, options) : ka;
}

export function questionId(q) {
  return [q.staff, q.grand ? "g" : "", q.fifths, q.notes.map((n) => n.d + ":" + n.alter).join(",")].join("|");
}
function finish(staff, grand, fifths, notes) {
  notes.sort((a, b) => a.d - b.d);
  const q = { staff, grand, fifths, notes };
  q.id = questionId(q);
  return q;
}
// Pitch classes all different, and within the chord span
function chordOk(notes) {
  const pcs = new Set(notes.map((n) => n.pc));
  if (pcs.size !== notes.length) return false;
  const midis = notes.map((n) => n.midi);
  return Math.max(...midis) - Math.min(...midis) <= CHORD_SPAN;
}

// One question for a level and mode. recent: ids of the last questions, not to be repeated.
export function generateQuestion(level, mode, rng, recent = []) {
  const lv = LEVELS[level];
  if (!lv) throw new Error("unknown level " + level);
  const count = NOTE_COUNT[mode];
  if (!count) throw new Error("unknown mode " + mode);
  for (let tries = 0; tries < 400; tries++) {
    const kind = pick(rng, lv.staves);
    const grand = kind === "grand";
    const staff = grand ? pick(rng, ["treble", "bass"]) : kind;
    const [lo, hi] = lv.range[staff].map(parseD);
    const fifths = pick(rng, lv.keys);
    let notes = null;
    if (count === 1) {
      const d = randInt(rng, lo, hi);
      notes = [makeNote(d, chooseAlter(d, fifths, lv, rng), fifths)];
    } else if (count === 3 && rng() < TRIAD_SHARE) {
      notes = triad(lo, hi, fifths, lv, rng);
    } else {
      // Random: different letters (so different staff positions) within a seventh
      const d0 = randInt(rng, lo, hi - (count - 1));
      const room = Math.min(6, hi - d0);
      if (room < count - 1) continue;
      const offs = [];
      while (offs.length < count - 1) { const o = randInt(rng, 1, room); if (!offs.includes(o)) offs.push(o); }
      notes = [0, ...offs].map((o) => makeNote(d0 + o, chooseAlter(d0 + o, fifths, lv, rng), fifths));
    }
    if (!notes || notes.some((n) => excluded(STEPS.indexOf(n.step), n.alter))) continue;
    if (count > 1 && !chordOk(notes)) continue;
    const q = finish(staff, grand, fifths, notes);
    if (recent.slice(-NO_REPEAT).includes(q.id)) continue;
    return q;
  }
  throw new Error(`could not make a question for level ${level}, ${mode}`);
}

// A major or minor triad in root position or an inversion, built on the key's own notes. With accidentals
// in the level, the third is sometimes raised or lowered (major ↔ minor) with an accidental.
function triad(lo, hi, fifths, lv, rng) {
  const root = randInt(rng, lo, hi - 4);
  const ds = [root, root + 2, root + 4];
  const alters = ds.map((d) => keyAlter(((d % 7) + 7) % 7, fifths));
  let notes = ds.map((d, k) => makeNote(d, alters[k], fifths));
  if (notes[2].midi - notes[0].midi !== 7) return null; // diminished or augmented: not asked
  if (!lv.whiteOnly && lv.accidental > 0 && rng() < lv.accidental) {
    const third = notes[1].midi - notes[0].midi; // 4 major, 3 minor
    const a = alters[1] + (third === 4 ? -1 : 1);
    if (a < -1 || a > 1 || excluded(((ds[1] % 7) + 7) % 7, a)) return null;
    notes[1] = makeNote(ds[1], a, fifths);
  }
  // Inversion: move the lowest note(s) up an octave
  const inv = randInt(rng, 0, 2);
  for (let k = 0; k < inv; k++) {
    const n = notes.shift();
    notes.push(makeNote(n.d + 7, n.alter, fifths));
  }
  if (notes.some((n) => n.d < lo || n.d > hi)) return null;
  return notes;
}

// The 10 questions of a stage
export function generateStage(level, mode, rng, n = QUESTIONS) {
  const out = [], recent = [];
  for (let i = 0; i < n; i++) {
    const q = generateQuestion(level, mode, rng, recent);
    out.push(q); recent.push(q.id);
  }
  return out;
}

// The daily challenge: the date (UTC, "YYYY-MM-DD") and the mode make the seed
export const utcDate = (date = new Date()) => date.toISOString().slice(0, 10);
export function dailySeed(dateStr, mode) { return seedFrom("noteflash-daily|" + dateStr + "|" + mode); }
export function generateDaily(dateStr, mode) {
  return generateStage(DAILY_LEVEL, mode, mulberry32(dailySeed(dateStr, mode)));
}

// ---------- Weak notes ----------
// Statistics are kept per note: staff × staff position × alteration ("treble:30:0").
export const statKey = (staff, n) => staff + ":" + n.d + ":" + n.alter;
export function parseStatKey(key) {
  const [staff, d, alter] = key.split(":");
  return { staff, d: +d, alter: +alter };
}
// Weight of a note in weak-note practice: misses and slowness make it come more often.
// s: { seen, miss, time: seconds in all, ratio: the sum of time / time limit (1 for a time-out) }
export function weakWeight(s) {
  if (!s || !(s.seen >= WEAK_MIN_SEEN)) return 0;
  const miss = Math.min(1, s.miss / s.seen);
  const slow = Math.min(1, (s.ratio || 0) / s.seen);
  return 1 + WEAK_MISS_WEIGHT * miss + WEAK_SLOW_WEIGHT * slow;
}
// Single-note questions drawn by weight. stats: { key: { seen, miss, time, ratio } }. Returns [] with no statistics.
export function generateWeak(stats, rng, n = QUESTIONS) {
  const pool = Object.entries(stats || {})
    .map(([k, s]) => ({ k, w: weakWeight(s) }))
    .filter((x) => x.w > 0 && /^(treble|bass):-?\d+:-?[01]$/.test(x.k));
  if (!pool.length) return [];
  const total = pool.reduce((a, x) => a + x.w, 0);
  const out = [], recent = [];
  for (let i = 0; i < n; i++) {
    let q = null;
    for (let tries = 0; tries < 30; tries++) {
      let r = rng() * total, chosen = pool[pool.length - 1];
      for (const x of pool) { r -= x.w; if (r < 0) { chosen = x; break; } }
      const { staff, d, alter } = parseStatKey(chosen.k);
      q = finish(staff, false, 0, [makeNote(d, alter, 0)]);
      if (pool.length <= NO_REPEAT || !recent.slice(-NO_REPEAT).includes(q.id)) break;
    }
    out.push(q); recent.push(q.id);
  }
  return out;
}

// ---------- Answers ----------
// Answers are by pitch class (the keyboard has about two octaves; enharmonics such as C♯ = D♭ are one key)
export function isCorrect(question, pcs) {
  const want = new Set(question.notes.map((n) => n.pc));
  const got = new Set(pcs.map((p) => ((p % 12) + 12) % 12));
  if (got.size !== want.size) return false;
  for (const p of got) if (!want.has(p)) return false;
  return true;
}
