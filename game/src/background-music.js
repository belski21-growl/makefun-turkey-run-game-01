// Pardon Run v2 — background music: a quiet banjo-ish pluck loop in code
// (triangle-wave arpeggio), different root per zone, night zones slower.
import { ensureAudioContext } from './synthesized-sound.js';

const ROOTS = [262, 262, 294, 220, 196];
const STEPS = [0, 4, 7, 12, 7, 4];

export function updateBackgroundMusic(world, dt) {
  if (typeof window === 'undefined') return;
  world.musicT = (world.musicT || 0) - dt;
  if (world.musicT > 0) return;
  world.musicT = 0.42;
  if (world.muted || world.screen !== 'play') return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const root = ROOTS[world.zoneIndex] || 262;
  const step = STEPS[Math.floor(world.time * 2.4) % STEPS.length];
  const freq = root * Math.pow(2, step / 12);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.045, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.4);
}
