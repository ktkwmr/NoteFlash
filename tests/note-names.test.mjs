import { test } from "node:test";
import assert from "node:assert/strict";
import { keyLabels, keyRange, whiteKeyCount, isBlack } from "../public/noteflash/keyboard.mjs";
import { SYSTEM_IDS, defaultSystem } from "../public/noteflash/note-names.mjs";

test("11 label settings: none + the 10 systems of Note Namer", () => {
  assert.equal(SYSTEM_IDS.length, 10);
  assert.deepEqual(keyLabels(60, "none"), []);
  assert.equal(defaultSystem("ja"), "katakana");
  assert.equal(defaultSystem("ko-KR"), "korean");
});

test("white keys", () => {
  assert.deepEqual(keyLabels(60, "katakana"), ["ド"]);
  assert.deepEqual(keyLabels(71, "german"), ["H"]);
  assert.deepEqual(keyLabels(65, "cyrillic"), ["Фа"]);
  assert.deepEqual(keyLabels(67, "sargam"), ["Pa"]);
  assert.deepEqual(keyLabels(64, "jianpu"), ["3"]);
});

test("black keys: sharp and flat names with no key signature, one name in a key", () => {
  assert.deepEqual(keyLabels(61, "katakana"), ["ド♯", "レ♭"]);
  assert.deepEqual(keyLabels(61, "german"), ["Cis", "Des"]);
  assert.deepEqual(keyLabels(70, "german"), ["Ais", "B"]);
  assert.deepEqual(keyLabels(61, "letter", 2), ["C♯"]);
  assert.deepEqual(keyLabels(61, "letter", -3), ["D♭"]);
  assert.deepEqual(keyLabels(66, "korean", -1), ["솔♭"]);
});

test("movable systems follow the question's key signature; with none, the same as fixed Do", () => {
  // G major (1 sharp): G is Do, F♯ is Ti / 7
  assert.deepEqual(keyLabels(67, "movable-solfege", 1), ["Do"]);
  assert.deepEqual(keyLabels(66, "movable-solfege", 1), ["Ti"]);
  assert.deepEqual(keyLabels(66, "jianpu", 1), ["7"]);
  // F major (1 flat): B♭ is Fa
  assert.deepEqual(keyLabels(70, "movable-katakana", -1), ["ファ"]);
  assert.deepEqual(keyLabels(70, "sargam", -1), ["Ma"]);
  // A note outside the key: F (natural) in G major is ♭7
  assert.deepEqual(keyLabels(65, "jianpu", 1), ["♭7"]);
  assert.deepEqual(keyLabels(62, "movable-katakana", 0), keyLabels(62, "katakana", 0));
  // Fixed systems ignore the key
  assert.deepEqual(keyLabels(67, "solfege", 1), ["Sol"]);
});

test("keyboard range: at least one octave, at most C4–B5", () => {
  assert.equal(whiteKeyCount(200), 7);
  assert.equal(whiteKeyCount(2000), 14);
  const r = keyRange(14);
  assert.equal(r[0], 60); assert.equal(r[r.length - 1], 83); assert.equal(r.length, 24);
  const one = keyRange(7);
  assert.equal(new Set(one.map((m) => m % 12)).size, 12);
  assert.ok(!isBlack(one[one.length - 1]));
});
