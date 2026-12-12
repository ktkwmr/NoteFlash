import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS, MODES, NOTE_COUNT, CHORD_SPAN, NO_REPEAT } from "../public/noteflash/config.mjs";
import { generateQuestion, generateStage, generateWeak, soundingMidi, mulberry32, parseD, excluded, keyAlter, isCorrect, makeNote, STEPS, statKey } from "../public/noteflash/generator.mjs";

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

test("white-key levels have no sharps or flats; levels without accidentals write none", () => {
  each((q, level) => {
    const lv = LEVELS[level];
    if (lv.whiteOnly) for (const n of q.notes) { assert.equal(n.alter, 0); assert.equal(n.acc, null); assert.equal(q.fifths, 0); }
    if (!(lv.accidental > 0)) for (const n of q.notes) assert.equal(n.acc, null);
  });
});

test("10 levels that get harder one step at a time", () => {
  const ids = Object.keys(LEVELS).map(Number);
  assert.deepEqual(ids, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  for (let i = 1; i < ids.length; i++) {
    const a = LEVELS[ids[i - 1]], b = LEVELS[ids[i]];
    const maxKey = (lv) => Math.max(...lv.keys.map(Math.abs));
    assert.ok(maxKey(b) >= maxKey(a), `Lv${ids[i]}: key signatures do not get fewer`);
    assert.ok(b.accidental >= a.accidental, `Lv${ids[i]}: accidentals do not get fewer`);
    assert.ok(maxKey(b) - maxKey(a) <= 2, `Lv${ids[i]}: at most 2 more sharps or flats than the level before`);
  }
  assert.ok(ids.filter((l) => LEVELS[l].whiteOnly).length >= 5, "the first half uses white keys only");
});

test("Lv1 single notes cover C4–G4 only", () => {
  const rng = mulberry32(1), seen = new Set();
  for (let i = 0; i < 300; i++) seen.add(generateQuestion(1, "single", rng).notes[0].midi);
  assert.deepEqual([...seen].sort((a, b) => a - b), [60, 62, 64, 65, 67]);
});

test("the bass clef starts around its F (F3), then the whole staff", () => {
  const first = Object.keys(LEVELS).map(Number).find((l) => LEVELS[l].staves.length === 1 && LEVELS[l].staves[0] === "bass");
  const rng = mulberry32(2), seen = new Set();
  for (let i = 0; i < 300; i++) seen.add(generateQuestion(first, "single", rng).notes[0].midi);
  assert.deepEqual([...seen].sort((a, b) => a - b), [50, 52, 53, 55, 57]); // D3 E3 F3 G3 A3
  assert.deepEqual(LEVELS[first + 1].staves, ["bass"]);
  assert.deepEqual(LEVELS[first + 1].range.bass, ["G2", "C4"]);
});

test("accidentals appear at roughly the configured share", () => {
  for (const level of Object.keys(LEVELS).map(Number).filter((l) => LEVELS[l].accidental > 0)) {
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

test("the same seed gives the same questions", () => {
  const a = generateStage(4, "dyad", mulberry32(42)).map((q) => q.id);
  const b = generateStage(4, "dyad", mulberry32(42)).map((q) => q.id);
  assert.deepEqual(a, b);
  assert.equal(a.length, 10);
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

test("a right key sounds at the written height; other keys sound as themselves", () => {
  const c5 = makeNote(parseD("C5"), 0, 0), e4 = makeNote(parseD("E4"), 0, 0), fs5 = makeNote(parseD("F5"), 1, 0);
  assert.equal(soundingMidi(60, [c5]), 72); // the C4 key for C5 on the staff → C5
  assert.equal(soundingMidi(62, [c5]), 62); // a wrong key → itself
  assert.equal(soundingMidi(64, [c5, e4]), 64);
  assert.equal(soundingMidi(66, [fs5]), 78); // F♯4 key for F♯5
  assert.equal(soundingMidi(60, []), 60);
});

test("scale view: every note the game can ask, in the key", async () => {
  const { scaleRange, scaleNotes, spellOutside } = await import("../public/noteflash/generator.mjs");
  assert.deepEqual(scaleRange("treble"), [parseD("A3"), parseD("C6")]);
  assert.deepEqual(scaleRange("bass"), [parseD("E2"), parseD("E4")]);
  const g = scaleNotes("treble", 1);
  assert.equal(g.length, parseD("C6") - parseD("A3") + 1);
  assert.ok(g.every((n) => n.acc === null));
  assert.equal(g.find((n) => n.step === "F").alter, 1); // F♯ in G major
  // Keys the key has: nothing to write
  assert.equal(spellOutside(6, 1), null); // F♯ in G
  assert.equal(spellOutside(0, 0), null);
  // A natural that cancels the key signature first
  assert.deepEqual(spellOutside(5, 1), { step: 3, alter: 0, acc: "natural" }); // F♮ in G
  assert.deepEqual(spellOutside(11, -1), { step: 6, alter: 0, acc: "natural" }); // B♮ in F
  // Otherwise ♯ in C and sharp keys, ♭ in flat keys
  assert.deepEqual(spellOutside(1, 0), { step: 0, alter: 1, acc: "sharp" }); // C♯
  assert.deepEqual(spellOutside(1, -2), { step: 1, alter: -1, acc: "flat" }); // D♭ in B♭
  // Every pitch class outside every key of the game gets a spelling, never E♯ B♯ F♭ C♭
  for (let f = -5; f <= 5; f++) for (let pc = 0; pc < 12; pc++) {
    const s = spellOutside(pc, f);
    if (s) assert.ok(!excluded(s.step, s.alter), `${f} ${pc}`);
  }
});

test("missed-note practice: 10 questions from the pool, each once before any again, no repeat in a row", async () => {
  const { missPractice } = await import("../public/noteflash/generator.mjs");
  const rng = mulberry32(11);
  const pool = generateStage(3, "single", mulberry32(1)).slice(0, 4);
  for (let k = 0; k < 50; k++) {
    const qs = missPractice(pool, rng);
    assert.equal(qs.length, 10);
    assert.equal(new Set(qs.slice(0, 4).map((q) => q.id)).size, 4, "every question in the first round");
    for (let i = 1; i < qs.length; i++) assert.notEqual(qs[i].id, qs[i - 1].id);
    assert.ok(qs.every((q) => pool.includes(q)));
  }
  assert.equal(missPractice([pool[0]], rng).length, 10);
  assert.deepEqual(missPractice([], rng), []);
});
