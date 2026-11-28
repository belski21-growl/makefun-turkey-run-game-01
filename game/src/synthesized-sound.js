// Pardon Run v2 — synthesized sound: every effect is a WebAudio oscillator
// or noise burst, built in code. No audio files, no network.
let audioCtx = null;

export function ensureAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, dur, type, vol, slideTo) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  gain.gain.setValueAtTime(vol || 0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}

export function playGobbleSound() {
  tone(320, 0.09, 'square', 0.08, 240);
  setTimeout(() => tone(280, 0.09, 'square', 0.08, 200), 90);
}

export function playJumpSound() {
  tone(300, 0.16, 'sine', 0.1, 620);
}

export function playHitSound() {
  tone(160, 0.25, 'sawtooth', 0.14, 60);
}

export function playPickupSound() {
  tone(660, 0.1, 'sine', 0.1, 990);
}

export function playKnifeWhooshSound() {
  tone(900, 0.18, 'sawtooth', 0.06, 220);
}

export function playBellSound() {
  tone(880, 1.4, 'sine', 0.14, 880);
  tone(1320, 1.1, 'sine', 0.07, 1320);
}

export function playCaughtSound() {
  tone(220, 0.5, 'sawtooth', 0.12, 55);
}

export function playDecoySound() {
  tone(440, 0.12, 'triangle', 0.1, 660);
  setTimeout(() => tone(520, 0.12, 'triangle', 0.1, 780), 120);
}
