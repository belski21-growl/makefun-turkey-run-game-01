// Pardon Run — feather pickup: a golden feather. +1 life, up to the 3-feather
// maximum. The only way to earn a life back.
import { PARDON_RUN_CONFIG } from './config.js';

export function createFeatherPickup(x, y) {
  return { kind: 'feather', x, y, width: 30, height: 40, taken: false };
}

export function drawFeatherPickup(ctx, feather, time) {
  const bob = Math.sin(time * 3 + feather.x * 0.02) * 5;
  ctx.save();
  ctx.translate(feather.x, feather.y + bob);
  ctx.rotate(Math.sin(time * 2) * 0.2);
  ctx.fillStyle = '#f2c230';
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, -4, 4, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a81f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(0, 26);
  ctx.stroke();
  ctx.restore();
}

export function applyFeatherPickup(state) {
  state.lives = Math.min(PARDON_RUN_CONFIG.maxLives, state.lives + 1);
}
