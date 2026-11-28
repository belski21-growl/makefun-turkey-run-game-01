// Pardon Run v2 — mud puddle: slows Wattle down and lets the farmer close in.
// Jump it, or wade through and lose pace.
import { GROUND_Y } from './config.js';

export function makeMudPuddle(x) {
  return { kind: 'mud', x, width: 120, height: 18, passed: false, hit: false };
}

export function drawMudPuddle(ctx, o) {
  const y = GROUND_Y;
  ctx.save();
  ctx.fillStyle = '#6b4a2f';
  ctx.beginPath();
  ctx.ellipse(o.x + 60, y - 8, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a653f';
  ctx.beginPath();
  ctx.ellipse(o.x + 40, y - 10, 26, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(o.x + 84, y - 9, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
