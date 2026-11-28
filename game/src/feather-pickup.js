// Pardon Run v2 — feather pickup: restores one life, up to the 3-feather max.
// Feathers are Wattle's lives, shown as feathers in the HUD.
import { MAX_LIVES } from './config.js';

export function makeFeatherPickup(x, y) {
  return { kind: 'feather', x, y, width: 30, height: 40, taken: false };
}

export function collectFeatherPickup(world) {
  if (world.lives < MAX_LIVES) world.lives += 1;
  world.score += 100;
}

export function drawFeatherPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x + 15, p.y + 20);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 18, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c94f30';
  ctx.beginPath();
  ctx.ellipse(0, -2, 4, 12, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a8a8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(4, 18);
  ctx.stroke();
  ctx.restore();
}
