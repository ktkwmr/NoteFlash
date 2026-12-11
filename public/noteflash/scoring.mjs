// Score, combo, rank, and which stages are open. No DOM.
import { TIME_LIMIT, BASE_POINTS, POINTS_PER_TENTH, COMBO, RANK_S_TIME, RANK_A, RANK_B, CLEAR_RANKS, LEVEL_IDS, MODES } from "./config.mjs";

export const timeLimit = (mode, hard) => TIME_LIMIT[mode][hard ? "hard" : "normal"];

// The multiplier for the streak of correct answers including this one (1, 2, 3 …)
export function comboMultiplier(streak) {
  for (const c of COMBO) if (streak >= c.from) return c.mult;
  return 1;
}

// Points for one correct answer: (100 + 1 point per whole 0.1 s left) × the combo multiplier
export function questionPoints(remainingSec, streak) {
  const tenths = Math.max(0, Math.floor(remainingSec * 10 + 1e-6));
  return Math.round((BASE_POINTS + tenths * POINTS_PER_TENTH) * comboMultiplier(streak));
}

// Keeps the running score of a stage.
//   const s = newRun(); answer(s, { correct, time, limit }) …; summary(s)
export function newRun() { return { score: 0, streak: 0, best: 0, correct: 0, answered: 0, timeSum: 0, limitSum: 0, items: [] }; }
// time: seconds taken (the limit for a time-out); returns the points of this answer
export function answer(run, { correct, time, limit }) {
  const t = Math.min(time, limit);
  run.answered++; run.timeSum += t; run.limitSum += limit;
  let pts = 0;
  if (correct) {
    run.streak++; run.correct++;
    run.best = Math.max(run.best, run.streak);
    pts = questionPoints(limit - t, run.streak);
    run.score += pts;
  } else {
    run.streak = 0;
  }
  return pts;
}

export function rankOf({ correct, total, avgTime, limit }) {
  if (correct === total && total > 0 && avgTime <= limit * RANK_S_TIME + 1e-9) return "S";
  if (correct >= RANK_A) return "A";
  if (correct >= RANK_B) return "B";
  return "C";
}
export const isClear = (rank) => CLEAR_RANKS.includes(rank);
const RANK_ORDER = ["C", "B", "A", "S"];
export const betterRank = (a, b) => (RANK_ORDER.indexOf(a) >= RANK_ORDER.indexOf(b) ? a : b);

// Average answer time over all questions (time-outs count as the full limit)
export function summary(run, limit) {
  const avgTime = run.answered ? run.timeSum / run.answered : 0;
  const rank = rankOf({ correct: run.correct, total: run.answered, avgTime, limit });
  return { score: run.score, correct: run.correct, total: run.answered, avgTime, rank, clear: isClear(rank), bestCombo: run.best };
}

// ---------- Stages and unlocking ----------
export const stageKey = (mode, hard, level) => `${mode}-${hard ? "h" : "n"}-${level}`;

// records: { [stageKey]: { score, rank, avgTime } } (only best values, see mergeRecord)
export function isCleared(records, mode, hard, level) {
  const r = records && records[stageKey(mode, hard, level)];
  return !!(r && isClear(r.rank));
}
// Lv1 (normal) of every mode is open. Lv n+1 opens when Lv n of the same mode and difficulty is cleared.
// HARD (from Lv1) appears when the last normal level (Lv10) of that mode is cleared.
export function hardOpen(records, mode) { return isCleared(records, mode, false, LEVEL_IDS[LEVEL_IDS.length - 1]); }
export function isUnlocked(records, mode, hard, level) {
  if (hard && !hardOpen(records, mode)) return false;
  if (level === LEVEL_IDS[0]) return true;
  return isCleared(records, mode, hard, level - 1);
}
// Best values kept separately: best score, best rank, best (shortest) average time
export function mergeRecord(old, res) {
  if (!old) return { score: res.score, rank: res.rank, avgTime: res.avgTime };
  return {
    score: Math.max(old.score, res.score),
    rank: betterRank(old.rank, res.rank),
    avgTime: Math.min(old.avgTime, res.avgTime),
  };
}
// Which new things a result opened (to announce): { level: next level opened or null, hard: HARD appeared }
export function newlyOpened(before, after, mode, hard, level) {
  const next = LEVEL_IDS.includes(level + 1) && !isUnlocked(before, mode, hard, level + 1) && isUnlocked(after, mode, hard, level + 1) ? level + 1 : null;
  const hardNew = !hard && !hardOpen(before, mode) && hardOpen(after, mode);
  return { level: next, hard: hardNew };
}
export { MODES, LEVEL_IDS };
