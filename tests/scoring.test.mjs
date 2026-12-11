import { test } from "node:test";
import assert from "node:assert/strict";
import { questionPoints, comboMultiplier, newRun, answer, summary, rankOf, isUnlocked, hardOpen, stageKey, mergeRecord, newlyOpened, timeLimit } from "../public/noteflash/scoring.mjs";

test("time limits by mode", () => {
  assert.equal(timeLimit("single", false), 6); assert.equal(timeLimit("single", true), 3);
  assert.equal(timeLimit("dyad", false), 9); assert.equal(timeLimit("triad", true), 7);
});

test("points: 100 + 1 per 0.1 s left, × combo", () => {
  assert.equal(questionPoints(4.3, 1), 143);
  assert.equal(questionPoints(4.39, 1), 143);
  assert.equal(questionPoints(0, 1), 100);
  assert.equal(comboMultiplier(2), 1); assert.equal(comboMultiplier(3), 1.5); assert.equal(comboMultiplier(5), 1.5); assert.equal(comboMultiplier(6), 2);
  assert.equal(questionPoints(4.3, 3), Math.round(143 * 1.5));
  assert.equal(questionPoints(2, 6), 240);
});

test("a miss or time-out resets the combo", () => {
  const r = newRun();
  for (let i = 0; i < 3; i++) answer(r, { correct: true, time: 1, limit: 6 });
  assert.equal(r.streak, 3);
  assert.equal(answer(r, { correct: false, time: 6, limit: 6 }), 0);
  assert.equal(r.streak, 0);
  assert.equal(answer(r, { correct: true, time: 1, limit: 6 }), 150); // ×1 again
  assert.equal(r.best, 3);
});

test("ranks", () => {
  assert.equal(rankOf({ correct: 10, total: 10, avgTime: 2.4, limit: 6 }), "S");
  assert.equal(rankOf({ correct: 10, total: 10, avgTime: 2.5, limit: 6 }), "A");
  assert.equal(rankOf({ correct: 8, total: 10, avgTime: 1, limit: 6 }), "A");
  assert.equal(rankOf({ correct: 7, total: 10, avgTime: 1, limit: 6 }), "B");
  assert.equal(rankOf({ correct: 6, total: 10, avgTime: 1, limit: 6 }), "B");
  assert.equal(rankOf({ correct: 5, total: 10, avgTime: 1, limit: 6 }), "C");
  const r = newRun();
  for (let i = 0; i < 10; i++) answer(r, { correct: true, time: 2, limit: 6 });
  const s = summary(r, 6);
  assert.equal(s.rank, "S"); assert.ok(s.clear); assert.equal(s.avgTime, 2);
});

test("unlocking: Lv1 open, next level on clear, HARD after normal Lv10", () => {
  const rec = {};
  assert.ok(isUnlocked(rec, "single", false, 1));
  assert.ok(!isUnlocked(rec, "single", false, 2));
  assert.ok(!isUnlocked(rec, "single", true, 1));
  rec[stageKey("single", false, 1)] = { score: 1, rank: "B", avgTime: 3 };
  assert.ok(!isUnlocked(rec, "single", false, 2), "B is not a clear");
  const before = { ...rec };
  rec[stageKey("single", false, 1)] = mergeRecord(rec[stageKey("single", false, 1)], { score: 2, rank: "A", avgTime: 4 });
  assert.deepEqual(rec[stageKey("single", false, 1)], { score: 2, rank: "A", avgTime: 3 });
  assert.ok(isUnlocked(rec, "single", false, 2));
  assert.deepEqual(newlyOpened(before, rec, "single", false, 1), { level: 2, hard: false });
  assert.ok(!isUnlocked(rec, "dyad", false, 2), "modes are separate");
  for (let lv = 2; lv <= 9; lv++) rec[stageKey("single", false, lv)] = { score: 1, rank: "S", avgTime: 1 };
  assert.ok(!hardOpen(rec, "single"), "not before Lv10");
  const b10 = { ...rec };
  rec[stageKey("single", false, 10)] = { score: 1, rank: "A", avgTime: 1 };
  assert.ok(hardOpen(rec, "single"));
  assert.deepEqual(newlyOpened(b10, rec, "single", false, 10), { level: null, hard: true });
  assert.ok(isUnlocked(rec, "single", true, 1));
  assert.ok(!isUnlocked(rec, "single", true, 2), "HARD levels open one by one");
  assert.ok(!hardOpen(rec, "dyad"));
});
