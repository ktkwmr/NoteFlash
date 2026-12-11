// Game parameters: levels, modes, time limits, score and rank. Change the numbers here to tune the game.
// No DOM; used by generator.mjs, scoring.mjs, index.html, and the tests.

// Questions in one stage
export const QUESTIONS = 10;

// Modes: how many notes a question has (sounding together, on one staff)
export const MODES = ["single", "dyad", "triad"];
export const NOTE_COUNT = { single: 1, dyad: 2, triad: 3 };

// Time limit in seconds, by mode (not by level): [normal, hard]
export const TIME_LIMIT = {
  single: { normal: 6, hard: 3 },
  dyad: { normal: 9, hard: 5 },
  triad: { normal: 12, hard: 7 },
};

export const LEVEL_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Levels: 10 small steps (2026-12-11; 5 levels jumped too much at Lv3). One new thing per level:
// a wider range, ledger lines, the bass clef, both clefs, then key signatures, accidentals, the grand staff.
// Sharps and flats come mostly from key signatures (decided 2026-12-10), few from accidentals.
//  staves:   "treble" / "bass" (one is chosen for each question) or "grand" (a grand staff; each question
//            uses one of its two staves)
//  range:    lowest and highest written note on each staff (letter + octave, before sharps and flats)
//  keys:     key signatures to choose from, as fifths (sharps > 0, flats < 0)
//  accidental: the share of notes that get an accidental (♯ / ♭ on a note the key leaves natural,
//            ♮ on a note the key sharpens or flattens)
//  whiteOnly: only C D E F G A B (no key signature, no accidentals)
export const LEVELS = {
  1: { staves: ["treble"], range: { treble: ["C4", "G4"] }, keys: [0], accidental: 0, whiteOnly: true },
  2: { staves: ["treble"], range: { treble: ["C4", "C5"] }, keys: [0], accidental: 0, whiteOnly: true },
  3: { staves: ["treble"], range: { treble: ["C4", "G5"] }, keys: [0], accidental: 0, whiteOnly: true },
  4: { staves: ["treble"], range: { treble: ["A3", "C6"] }, keys: [0], accidental: 0, whiteOnly: true },
  5: { staves: ["bass"], range: { bass: ["F2", "C4"] }, keys: [0], accidental: 0, whiteOnly: true },
  6: { staves: ["treble", "bass"], range: { treble: ["A3", "C6"], bass: ["E2", "E4"] }, keys: [0], accidental: 0, whiteOnly: true },
  7: { staves: ["treble", "bass"], range: { treble: ["A3", "C6"], bass: ["E2", "E4"] }, keys: [-1, 0, 1], accidental: 0 },
  8: { staves: ["treble", "bass"], range: { treble: ["A3", "C6"], bass: ["E2", "E4"] }, keys: [-3, -2, -1, 0, 1, 2, 3], accidental: 0 },
  9: { staves: ["treble", "bass"], range: { treble: ["A3", "C6"], bass: ["E2", "E4"] }, keys: [-4, -3, -2, -1, 0, 1, 2, 3, 4], accidental: 0.15 },
  10: { staves: ["grand"], range: { treble: ["A3", "C6"], bass: ["E2", "E4"] }, keys: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], accidental: 0.25 },
};

// Chords (dyad / triad): all notes within an octave (one hand), every pitch class different.
export const CHORD_SPAN = 12; // semitones from the lowest to the highest note
// Share of triads that are major or minor triads (root position or an inversion); the rest are random
export const TRIAD_SHARE = 0.5;

// A question is not the same as either of the last two (staff, key signature and notes)
export const NO_REPEAT = 2;

// Score: (BASE + one point per 0.1 s left) × combo multiplier
export const BASE_POINTS = 100;
export const POINTS_PER_TENTH = 1;
// Combo multipliers: from the 3rd correct answer in a row ×1.5, from the 6th ×2
export const COMBO = [
  { from: 6, mult: 2 },
  { from: 3, mult: 1.5 },
];

// Ranks. S: all correct and an average answer time of at most 40% of the limit
export const RANK_S_TIME = 0.4;
export const RANK_A = 8; // correct answers for A or better
export const RANK_B = 6;
export const CLEAR_RANKS = ["S", "A"]; // a stage is cleared with these

// Pauses (ms) before the next question
export const NEXT_AFTER_CORRECT = 350;
export const NEXT_AFTER_WRONG = 800;

// The daily challenge: same 10 questions for everyone on a date (UTC), per mode
export const DAILY_LEVEL = 6; // both clefs, white keys (the middle of the 10 levels)
// (the level is also written in the title.dailyNote text of index.html: change both)

// Weak-note practice: notes with at least this many answers count; how much misses and slowness weigh
export const WEAK_MIN_SEEN = 1;
export const WEAK_MISS_WEIGHT = 6;
export const WEAK_SLOW_WEIGHT = 3;
