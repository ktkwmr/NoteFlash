import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS, MODES, NOTE_COUNT, CHORD_SPAN, NO_REPEAT } from "../public/noteflash/config.mjs";
import { generateQuestion, generateStage, generateDaily, generateWeak, mulberry32, parseD, excluded, keyAlter, isCorrect, makeNote, STEPS, statKey } from "../public/noteflash/generator.mjs";

const N = 400;
function each(fn) {
  for (const level of Object.keys(LEVELS).map(Number))
    for (const mode of MODES) {
      const rng = mulberry32(level * 100 + mode.length);
      const recent = [];
      for (let i = 0; i < N; i++) {
        const q = generateQuestion(level, mode, rng, recent);
        recent.push(q.id);
        fn(q, level, mode, recent);
      }
    }
}

test("notes stay in the level's range, on its staves, with its key signatures", () => {
  each((q, level) => {
    const lv = LEVELS[level];
    const [lo, hi] = lv.range[q.staff].map(parseD);
    for (const n of q.notes) assert.ok(n.d >= lo && n.d <= hi, `Lv${level} ${q.staff} d=${n.d}`);
    assert.ok(lv.keys.includes(q.fifths));
    if (lv.staves.includes("grand")) assert.equal(q.grand, true);
    else { assert.equal(q.grand, false); assert.ok(lv.staves.includes(q.staff)); }
  });
});

test("no E♯ B♯ F♭ C♭, no double accidentals; accidentals match the key", () => {
  each((q) => {
    for (const n of q.notes) {
      const i = STEPS.indexOf(n.step);
      assert.ok(!excluded(i, n.alter), `${n.step}${n.alter}`);
      assert.ok([-1, 0, 1].includes(n.alter));
      const ka = keyAlter(i, q.fifths);
      if (n.acc === null) assert.equal(n.alter, ka);
      else assert.equal(n.acc, n.alter === 1 ? "sharp" : n.alter === -1 ? "flat" : "natural");
    }
  });
});

test("Lv1–2 use only white keys; Lv3 has key signatures but no accidentals", () => {
  each((q, level) => {
    if (level <= 2) for (const n of q.notes) { assert.equal(n.alter, 0); assert.equal(n.acc, null); assert.equal(q.fifths, 0); }
    if (level === 3) for (const n of q.notes) assert.equal(n.acc, null);
  });
});

test("Lv1 single notes cover C4–G4 only", () => {
  const rng = mulberry32(1), seen = new Set();
  for (let i = 0; i < 300; i++) seen.add(generateQuestion(1, "single", rng).notes[0].midi);
  assert.deepEqual([...seen].sort((a, b) => a - b), [60, 62, 64, 65, 67]);
});

test("accidentals appear in Lv4–5 at roughly the configured share", () => {
  for (const level of [4, 5]) {
    const rng = mulberry32(7);
    let notes = 0, acc = 0;
    for (let i = 0; i < 3000; i++) for (const n of generateQuestion(level, "single", rng).notes) { notes++; if (n.acc) acc++; }
    const share = acc / notes;
    assert.ok(Math.abs(share - LEVELS[level].accidental) < 0.05, `Lv${level}: ${share}`);
  }
});

test("chords: right number of notes, different pitch classes and letters, within an octave", () => {
  each((q, level, mode) => {
    assert.equal(q.notes.length, NOTE_COUNT[mode]);
    if (q.notes.length > 1) {
      assert.equal(new Set(q.notes.map((n) => n.pc)).size, q.notes.length);
      assert.equal(new Set(q.notes.map((n) => n.step)).size, q.notes.length);
      const m = q.notes.map((n) => n.midi);
      assert.ok(Math.max(...m) - Math.min(...m) <= CHORD_SPAN);
      for (let i = 1; i < q.notes.length; i++) assert.ok(q.notes[i].d > q.notes[i - 1].d, "sorted low → high");
    }
  });
});

test("about half of the triads are major or minor triads", () => {
  const rng = mulberry32(3);
  let triads = 0;
  for (let i = 0; i < 2000; i++) {
    const q = generateQuestion(3, "triad", rng);
    const pcs = q.notes.map((n) => n.pc);
    const isTriad = pcs.some((r) => {
      const s = new Set(pcs.map((p) => (p - r + 12) % 12));
      return s.has(0) && s.has(7) && (s.has(3) || s.has(4));
    });
    if (isTriad) triads++;
  }
  assert.ok(triads / 2000 > 0.45 && triads / 2000 < 0.75, String(triads / 2000));
});

test("a question is never the same as one of the last two", () => {
  each((q, level, mode, recent) => {
    const prev = recent.slice(-1 - NO_REPEAT, -1);
    assert.ok(!prev.includes(q.id));
  });
});

test("the same seed gives the same questions; the daily challenge is per date and mode", () => {
  const a = generateStage(4, "dyad", mulberry32(42)).map((q) => q.id);
  const b = generateStage(4, "dyad", mulberry32(42)).map((q) => q.id);
  assert.deepEqual(a, b);
  assert.equal(a.length, 10);
  assert.deepEqual(generateDaily("2026-12-10", "single").map((q) => q.id), generateDaily("2026-12-10", "single").map((q) => q.id));
  assert.notDeepEqual(generateDaily("2026-12-10", "single").map((q) => q.id), generateDaily("2026-12-11", "single").map((q) => q.id));
  assert.notDeepEqual(generateDaily("2026-12-10", "single").map((q) => q.id), generateDaily("2026-12-10", "dyad").map((q) => q.id));
});

test("answers are judged by pitch class, in any order, enharmonics alike", () => {
  const q = { notes: [makeNote(parseD("C4"), 1, 0), makeNote(parseD("E4"), 0, 0)] }; // C♯4, E4
  assert.ok(isCorrect(q, [64 + 12, 61]));
  assert.ok(isCorrect(q, [61, 52]));
  assert.ok(!isCorrect(q, [61]));
  assert.ok(!isCorrect(q, [60, 64]));
});

test("weak-note practice prefers notes with misses", () => {
  const n1 = makeNote(parseD("F5"), 0, 0), n2 = makeNote(parseD("C4"), 0, 0);
  const stats = { [statKey("treble", n1)]: { seen: 10, miss: 8, time: 50, ratio: 9 }, [statKey("treble", n2)]: { seen: 10, miss: 0, time: 10, ratio: 1 } };
  const qs = generateWeak(stats, mulberry32(5), 200);
  const f5 = qs.filter((q) => q.notes[0].d === n1.d).length;
  assert.ok(f5 > 120, String(f5));
  assert.deepEqual(generateWeak({}, mulberry32(1)), []);
});
