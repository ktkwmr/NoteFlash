// The piano keyboard: drawing, input (mouse, touch with several fingers, pen), labels, and the short
// flash for right and wrong answers. keyLabels needs no DOM (tests); createKeyboard builds the buttons.

import { noteName, isMovable } from "./note-names.mjs";

const WHITE_STEPS = { 0: "C", 2: "D", 4: "E", 5: "F", 7: "G", 9: "A", 11: "B" };
const STEPS = "CDEFGAB";
export const isBlack = (midi) => !(((midi % 12) + 12) % 12 in WHITE_STEPS);

// The label lines of a key, for a naming system ("none" or one of note-names.mjs) and the question's key
// signature (fifths). Black keys: with no key signature, the sharp name and the flat name (two lines);
// in a sharp key only the sharp name, in a flat key only the flat name.
export function keyLabels(midi, system, fifths = 0) {
  if (!system || system === "none") return [];
  const pc = ((midi % 12) + 12) % 12;
  // Fixed systems do not depend on the key; movable ones are named in the question's key
  const f = isMovable(system) ? fifths : 0;
  if (pc in WHITE_STEPS) return [noteName(WHITE_STEPS[pc], 0, system, f)];
  const below = WHITE_STEPS[pc - 1], above = WHITE_STEPS[pc + 1];
  const sharp = noteName(below, 1, system, f), flat = noteName(above, -1, system, f);
  if (fifths > 0) return [sharp];
  if (fifths < 0) return [flat];
  return [sharp, flat];
}

// White keys shown, by the keyboard's width: at least one octave (every pitch class), at most two
// (C4–B5), each white key about 44 px wide or more
export function whiteKeyCount(widthPx) {
  return Math.max(7, Math.min(14, Math.floor(widthPx / 44)));
}
// The MIDI notes of the keys from C4 with n white keys (black keys after the last white key are left out)
export function keyRange(nWhite, low = 60) {
  const out = [];
  let m = low, whites = 0;
  while (whites < nWhite) {
    if (!isBlack(m)) whites++;
    out.push(m);
    m++;
  }
  return out;
}

// container: an element to fill. onKey(midi, down): called when a key is pressed (down = true).
export function createKeyboard(container, { onKey, ariaName }) {
  container.classList.add("kb");
  container.setAttribute("role", "group");
  let keys = [], system = "none", fifths = 0, colors = false, n = 0;
  const pointers = new Map(); // pointerId → key element (for the pressed look while held)

  function build(nWhite) {
    n = nWhite;
    container.textContent = "";
    keys = [];
    const midis = keyRange(nWhite);
    const whiteW = 100 / nWhite;
    let wi = 0;
    for (const m of midis) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "key " + (isBlack(m) ? "black" : "white");
      b.dataset.midi = String(m);
      const step = WHITE_STEPS[((m % 12) + 12) % 12];
      if (step) {
        b.dataset.step = step;
        b.style.left = wi * whiteW + "%";
        b.style.width = whiteW + "%";
        wi++;
      } else {
        b.style.left = wi * whiteW - whiteW * 0.31 + "%";
        b.style.width = whiteW * 0.62 + "%";
      }
      const lab = document.createElement("span");
      lab.className = "lab";
      b.appendChild(lab);
      container.appendChild(b);
      keys.push(b);
    }
    paint();
  }
  function paint() {
    for (const b of keys) {
      const m = +b.dataset.midi;
      const lines = keyLabels(m, system, fifths);
      const lab = b.firstChild;
      lab.textContent = "";
      lines.forEach((t) => { const s = document.createElement("span"); s.textContent = t; lab.appendChild(s); });
      b.classList.toggle("tint", colors && !isBlack(m));
      b.setAttribute("aria-label", ariaName(m, fifths));
    }
  }
  // Pointer input: each finger presses its own key at once (no click delay)
  container.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".key");
    if (!b || e.button > 0) return;
    e.preventDefault();
    try { container.setPointerCapture && b.releasePointerCapture && b.releasePointerCapture(e.pointerId); } catch (err) {}
    pointers.set(e.pointerId, b);
    b.classList.add("down");
    onKey(+b.dataset.midi, true);
  });
  const up = (e) => {
    const b = pointers.get(e.pointerId);
    if (b) { b.classList.remove("down"); pointers.delete(e.pointerId); }
  };
  container.addEventListener("pointerup", up);
  container.addEventListener("pointercancel", up);
  container.addEventListener("pointerleave", up);
  // Keyboard (Enter / Space on a focused key); pointer presses are handled above
  container.addEventListener("click", (e) => {
    const b = e.target.closest(".key");
    if (b && e.detail === 0) onKey(+b.dataset.midi, true);
  });
  container.addEventListener("contextmenu", (e) => e.preventDefault());

  return {
    get count() { return n; },
    keys: () => keys,
    resize(widthPx) { const c = whiteKeyCount(widthPx); if (c !== n) build(c); },
    setLabels(sys, f) { system = sys; fifths = f || 0; paint(); },
    setColors(on) { colors = !!on; paint(); },
    // Selected keys (dyads and triads): by pitch class, so every key of that name looks selected
    setSelected(pcs) {
      for (const b of keys) b.classList.toggle("sel", pcs.includes(((+b.dataset.midi % 12) + 12) % 12));
    },
    // A short flash: "ok" (green, lighter) / "ng" (orange, darker) / "hint" (the right keys)
    flash(pcs, kind, ms = 450) {
      const hit = keys.filter((b) => pcs.includes(((+b.dataset.midi % 12) + 12) % 12));
      hit.forEach((b) => { b.classList.remove("ok", "ng", "hint"); void b.offsetWidth; b.classList.add(kind); });
      setTimeout(() => hit.forEach((b) => b.classList.remove(kind)), ms);
    },
    clear() { for (const b of keys) b.classList.remove("sel", "ok", "ng", "hint", "down"); },
    midiOfKey(b) { return +b.dataset.midi; },
    STEPS,
  };
}
