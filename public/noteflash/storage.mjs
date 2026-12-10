// Records and settings in localStorage ("noteflash-state"). Every read and write is wrapped in try/catch:
// with storage blocked or full, the game still works and simply does not remember.

const KEY = "noteflash-state";
const VERSION = 1;

export const DEFAULT_SETTINGS = {
  labels: "none", // keyboard labels: "none" or a system of note-names.mjs
  hint: true, // after a wrong answer, light the right keys (never in HARD)
  colors: false, // colour hint: white keys and noteheads coloured by letter (never in HARD)
  volume: 0.8,
  sfx: true,
};

function empty() {
  return { v: VERSION, settings: { ...DEFAULT_SETTINGS }, records: {}, notes: {}, daily: {}, seenHard: {} };
}
const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);

export function load() {
  const s = empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return s;
    const d = JSON.parse(raw);
    if (!isObj(d)) return s;
    if (isObj(d.settings)) {
      for (const k of Object.keys(DEFAULT_SETTINGS)) if (typeof d.settings[k] === typeof DEFAULT_SETTINGS[k]) s.settings[k] = d.settings[k];
    }
    if (isObj(d.records)) for (const [k, r] of Object.entries(d.records)) if (isObj(r) && typeof r.score === "number" && typeof r.rank === "string") s.records[k] = r;
    if (isObj(d.notes)) for (const [k, r] of Object.entries(d.notes)) if (isObj(r) && r.seen > 0) s.notes[k] = { seen: +r.seen || 0, miss: +r.miss || 0, time: +r.time || 0, ratio: +r.ratio || 0 };
    if (isObj(d.daily)) for (const [k, r] of Object.entries(d.daily)) if (isObj(r) && typeof r.score === "number") s.daily[k] = r;
    if (isObj(d.seenHard)) s.seenHard = d.seenHard;
  } catch (e) {}
  return s;
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
}
// Clears the records (stage bests, note statistics, daily scores); keeps the settings
export function resetRecords(state) {
  state.records = {}; state.notes = {}; state.daily = {}; state.seenHard = {};
  save(state);
}
// One answer to one note: seen, missed, seconds, and seconds as a share of the limit
export function addNoteStat(state, key, { miss, time, limit }) {
  const s = state.notes[key] || (state.notes[key] = { seen: 0, miss: 0, time: 0, ratio: 0 });
  s.seen++; if (miss) s.miss++;
  s.time += time; s.ratio += Math.min(1, time / limit);
}
