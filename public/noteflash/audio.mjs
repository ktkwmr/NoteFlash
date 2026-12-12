// Sound: the keys (a piano-like synthesizer, Web Audio; no sound files) and the short right / wrong sounds.
//
// iPhone: from Note Namer's "音が出ないとき" (WEBAPP_BASELINE.md §9-19, 9-20, 9-22):
//  - the audio session is set to "playback" BEFORE the AudioContext is made, so the sound plays in
//    silent mode (older Safari: a silent looping <audio> instead)
//  - the context is made / resumed in a tap, and a silent sample is played at once
//  - a context that says "running" while its clock does not move for 1.5 s is frozen: it is closed and a
//    new one is made in the next tap (resume() does nothing then); iPhone / iPad also play a short
//    silent <audio> when a context is made, which brings the page's audio back
//  - an "interrupted" or closed context (a call, another app) is replaced in the next tap

let ctx = null, master = null, volume = 0.8, sfx = true, fails = 0;
let clockProbe = null, wakeEl = null, silentAudio = null;

export function isIOS() {
  return /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function silentWav() {
  // 0.5 s of silence as an 8 kHz, 8-bit WAV
  const n = 4000, buf = new ArrayBuffer(44 + n), d = new DataView(buf);
  const str = (o, x) => { for (let i = 0; i < x.length; i++) d.setUint8(o + i, x.charCodeAt(i)); };
  str(0, "RIFF"); d.setUint32(4, 36 + n, true); str(8, "WAVEfmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); str(36, "data"); d.setUint32(40, n, true);
  for (let i = 0; i < n; i++) d.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}
function unmuteIOS() {
  try { if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; } catch (e) {}
  if (navigator.audioSession || !isIOS() || silentAudio) return;
  try {
    silentAudio = new Audio(silentWav());
    silentAudio.loop = true; silentAudio.setAttribute("playsinline", "");
    silentAudio.play().catch(() => { silentAudio = null; });
  } catch (e) { silentAudio = null; }
}
function wakeMedia() {
  if (!isIOS()) return;
  try {
    if (!wakeEl) { wakeEl = new Audio(silentWav()); wakeEl.setAttribute("playsinline", ""); }
    wakeEl.currentTime = 0;
    wakeEl.play().catch(() => {});
  } catch (e) {}
}
function probeClock() {
  if (!ctx) { clockProbe = null; return; }
  if (!clockProbe || clockProbe.c !== ctx || ctx.currentTime !== clockProbe.t || ctx.state !== "running") clockProbe = { c: ctx, t: ctx.currentTime, at: performance.now() };
}
if (typeof window !== "undefined") setInterval(probeClock, 500);
function clockFrozen() {
  probeClock();
  return !!(ctx && clockProbe && clockProbe.c === ctx && ctx.state === "running" && performance.now() - clockProbe.at > 1500);
}

// Call in every tap that may make a sound (start, key press). At volume 0 nothing is started at all
// (no context, no "playback" audio session), so the game stays silent and music in other apps goes on.
export function ensureAudio() {
  if (volume <= 0) return false;
  unmuteIOS();
  if (fails && navigator.audioSession) {
    try { navigator.audioSession.type = "auto"; navigator.audioSession.type = "playback"; } catch (e) {}
  }
  if (ctx && (clockFrozen() || ctx.state === "interrupted" || ctx.state === "closed")) {
    const old = ctx; ctx = null; master = null; fails++;
    try { old.close().catch(() => {}); } catch (e) {}
  }
  if (!ctx) {
    try {
      wakeMedia();
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
      master = ctx.createGain(); master.gain.value = volume;
      master.connect(comp); comp.connect(ctx.destination);
      const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0);
    } catch (e) { ctx = null; master = null; fails++; return false; }
  }
  if (ctx.state !== "running") { try { ctx.resume().catch(() => {}); } catch (e) {} }
  else fails = 0;
  probeClock();
  return true;
}
export function setVolume(v) {
  volume = Math.max(0, Math.min(1, v));
  if (master) master.gain.value = volume;
  if (volume > 0) return;
  // Sound off: let go of the audio (the next tap after turning it up starts it again)
  try { if (ctx && ctx.state === "running") ctx.suspend().catch(() => {}); } catch (e) {}
  try { if (silentAudio) { silentAudio.pause(); silentAudio = null; } } catch (e) {}
  try { if (navigator.audioSession && navigator.audioSession.type === "playback") navigator.audioSession.type = "auto"; } catch (e) {}
}
export function setSfx(on) { sfx = !!on; }
// For the error line: why there is no sound ("ctx running t=12.3 · fails 1")
export function audioState() { return ctx ? `ctx ${ctx.state} t=${ctx.currentTime.toFixed(2)} · fails ${fails}` : `no ctx · fails ${fails}`; }

// A piano-like note
export function playKey(midi, dur = 0.9) {
  if (!ctx || !master || volume <= 0) return;
  const t0 = ctx.currentTime + 0.005;
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  const g = ctx.createGain(), lp = ctx.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(9000, f * 8), t0); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t0 + 0.6);
  const peak = 0.22 * Math.pow(440 / Math.max(f, 110), 0.25);
  const end = t0 + dur;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(peak * 0.35, t0 + 0.35);
  g.gain.setTargetAtTime(peak * 0.2, t0 + 0.35, 0.8);
  g.gain.setTargetAtTime(0.0001, end, 0.08);
  lp.connect(g); g.connect(master);
  [["triangle", 1, 1], ["sine", 2, 0.35], ["sine", 3, 0.12]].forEach(function (o) {
    const osc = ctx.createOscillator(), og = ctx.createGain();
    osc.type = o[0]; osc.frequency.value = f * o[1]; og.gain.value = o[2];
    osc.connect(og); og.connect(lp); osc.start(t0); osc.stop(end + 0.6);
  });
}
function blip(freqs, type, dur, vol, gap = 0) {
  if (!sfx || !ctx || !master || volume <= 0) return;
  freqs.forEach((f, i) => {
    const t0 = ctx.currentTime + 0.01 + i * gap;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master); osc.start(t0); osc.stop(t0 + dur + 0.05);
  });
}
// Right: two quick high notes. Wrong: one low, soft buzz. Time up: a short falling pair.
// No sound for a right answer (the key itself sounds; 2026-12-11)
export const sfxWrong = () => blip([196], "square", 0.18, 0.05);
export const sfxTimeout = () => blip([392, 262], "triangle", 0.16, 0.1, 0.09);
export const sfxFanfare = () => blip([523.3, 659.3, 784, 1046.5], "triangle", 0.22, 0.1, 0.09);
