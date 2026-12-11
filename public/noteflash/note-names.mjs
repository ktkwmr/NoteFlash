// Note names (Do Re Mi, C D E, 도레미, 1 2 3 …) for the keyboard labels.
//
// Copied from ktkwmr/NoteNamer public/notenamer/note-names.mjs at commit ef48158
// (SYSTEMS, SYSTEM_IDS, isMovable, defaultSystem, noteName and their helpers only; addNoteNames,
// which edits MusicXML, is left out). ktkwmr's own code (not from homr). Keep the names the same as
// Note Namer: a fix in one should be proposed for the other.
//
//  - Fixed systems (C D E, ドレミ, Do Re Mi, 도레미, До Ре Ми, German) name the pitch itself:
//    C is always Do. They need no context.
//  - Movable systems (movable Do, Chinese jianpu 1 2 3, Indian sargam Sa Re Ga) name the note by its
//    place in the key: the first note of the major key of the key signature is Do / 1 / Sa. They follow
//    the key signature (fifths); a note outside the key gets a sharp or flat.

// The naming systems, in the order they are offered.
//   fixed: names for C D E F G A B · movable: names for the degrees 1–7 of the key
//   German names its own sharps and flats (Fis, Es, B), see germanName
export const SYSTEMS = {
  katakana: { names: ["ド", "レ", "ミ", "ファ", "ソ", "ラ", "シ"] },
  letter: { names: ["C", "D", "E", "F", "G", "A", "B"] },
  solfege: { names: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"] },
  korean: { names: ["도", "레", "미", "파", "솔", "라", "시"] },
  german: { names: ["C", "D", "E", "F", "G", "A", "H"], german: true },
  cyrillic: { names: ["До", "Ре", "Ми", "Фа", "Соль", "Ля", "Си"] },
  "movable-katakana": { names: ["ド", "レ", "ミ", "ファ", "ソ", "ラ", "シ"], movable: true },
  "movable-solfege": { names: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Ti"], movable: true },
  jianpu: { names: ["1", "2", "3", "4", "5", "6", "7"], movable: true, signFirst: true },
  sargam: { names: ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"], movable: true },
};
export const SYSTEM_IDS = Object.keys(SYSTEMS);
export const isMovable = (system) => !!(SYSTEMS[system] && SYSTEMS[system].movable);

const STEPS = "CDEFGAB";
const ACCIDENTAL = { "-2": "𝄫", "-1": "♭", "0": "", "1": "♯", "2": "𝄪" };

// The default system for the page's language: Japanese → ドレミ (katakana, fixed Do), Korean → 도레미, otherwise C D E
export function defaultSystem(lang) {
  const l = String(lang || "").toLowerCase().split(/[-_]/)[0];
  return l === "ja" ? "katakana" : l === "ko" ? "korean" : "letter";
}

// German names: the sharp or flat is part of the name (Cis, Es), and B is H; B flat is B
const GERMAN_FLAT = { C: "Ces", D: "Des", E: "Es", F: "Fes", G: "Ges", A: "As", B: "B" };
const GERMAN_DOUBLE_FLAT = { C: "Ceses", D: "Deses", E: "Eses", F: "Feses", G: "Geses", A: "Asas", B: "Heses" };
function germanName(i, a) {
  const s = STEPS[i], base = SYSTEMS.german.names[i];
  if (a === 1) return base + "is";
  if (a === 2) return base + "isis";
  if (a === -1) return GERMAN_FLAT[s];
  if (a === -2) return GERMAN_DOUBLE_FLAT[s];
  return base;
}

// The alteration a key signature gives a step: fifths > 0 sharpens F C G D A E B in that order,
// fifths < 0 flattens B E A D G C F
const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6], FLAT_ORDER = [6, 2, 5, 1, 4, 0, 3];
function keyAlter(i, fifths) {
  const f = Math.max(-7, Math.min(7, Math.round(+fifths || 0)));
  if (f > 0) return SHARP_ORDER.slice(0, f).includes(i) ? 1 : 0;
  if (f < 0) return FLAT_ORDER.slice(0, -f).includes(i) ? -1 : 0;
  return 0;
}
// The step of the first note (Do) of the major key with this key signature: 0 = C, 4 = G, 3 = F …
const tonicStep = (fifths) => (((4 * Math.round(+fifths || 0)) % 7) + 7) % 7;

// "ファ♯", "B♭", "Fis", "♯4" … or "" for a pitch that cannot be named.
// fifths: the key signature in force (only the movable systems use it)
export function noteName(step, alter, system, fifths = 0) {
  const i = STEPS.indexOf(String(step || "").trim().toUpperCase());
  const sys = SYSTEMS[system] || SYSTEMS.letter;
  if (i < 0) return "";
  // Microtones (alter 0.5 …) are named after the nearest semitone
  const a = Math.max(-2, Math.min(2, Math.round(+alter || 0)));
  if (sys.german) return germanName(i, a);
  if (!sys.movable) return sys.names[i] + ACCIDENTAL[a];
  // Movable: the degree in the key, and the sharp or flat a note outside the key has
  const degree = (i - tonicStep(fifths) + 7) % 7;
  const off = Math.max(-2, Math.min(2, a - keyAlter(i, fifths)));
  return sys.signFirst ? ACCIDENTAL[off] + sys.names[degree] : sys.names[degree] + ACCIDENTAL[off];
}
