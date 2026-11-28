// Synthesized audio via WebAudio. No audio files, no network: every sound is an oscillator
// envelope so the entry stays fully self-contained.
let ctx = null;

function ensure() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  return ctx;
}

export function setEnabled(on) {
  if (on) ensure();
  if (ctx && ctx.state === 'suspended') ctx.resume();
}

function blip(freq, dur, type = 'sine', gain = 0.12, slideTo = null) {
  const c = ensure(); if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + dur);
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(gain, c.currentTime + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  o.connect(g); g.connect(c.destination);
  o.start(); o.stop(c.currentTime + dur + 0.02);
}

function noise(dur, gain = 0.09, hp = 700) {
  const c = ensure(); if (!c) return;
  const n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f); f.connect(g); g.connect(c.destination);
  src.start(); src.stop(c.currentTime + dur);
}

export const sfx = {
  gobble() { blip(320, 0.16, 'sawtooth', 0.10, 180); setTimeout(() => blip(260, 0.12, 'sawtooth', 0.08, 150), 90); },
  jump() { blip(480, 0.16, 'square', 0.07, 760); },
  slide() { noise(0.22, 0.07, 1100); },
  lane() { blip(600, 0.06, 'triangle', 0.05); },
  corn() { blip(880, 0.07, 'square', 0.055); setTimeout(() => blip(1180, 0.06, 'square', 0.045), 55); },
  shard() { blip(1040, 0.12, 'triangle', 0.08, 1560); setTimeout(() => blip(1560, 0.18, 'triangle', 0.06), 100); },
  hit() { noise(0.28, 0.13, 240); blip(150, 0.24, 'sawtooth', 0.1, 90); },
  decoy() { blip(300, 0.2, 'sawtooth', 0.08, 520); setTimeout(() => blip(520, 0.16, 'sawtooth', 0.06, 300), 140); },
  bell() {
    const c = ensure(); if (!c) return;
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.45, 'sine', 0.10), i * 62));
    setTimeout(() => noise(0.3, 0.05, 2400), 40);
  },
  escape() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => blip(f, 0.3, 'triangle', 0.09), i * 105));
  },
  caught() {
    [420, 350, 280, 210].forEach((f, i) => setTimeout(() => blip(f, 0.26, 'sawtooth', 0.09), i * 120));
  },
};
