// Pardon Run v2 — rolling pin: rolls along the kitchen floor faster than
// the scroll, so Wattle must jump it rather than outrun it.
import { GROUND_Y } from './config.js';

export function makeRollingPin(x) {
  return { kind: 'pin', x, y: GROUND_Y - 26, vx: -140, width: 74, height: 26, rot: 0, passed: false, hit: false };
}

export function updateRollingPin(o, dt, scrollPx) {
  o.x -= (scrollPx + 100) * dt;
  o.rot += dt * 9;
}

export function drawRollingPin(ctx, o) {
  ctx.save();
  ctx.translate(o.x + 37, o.y + 13);
  ctx.rotate(o.rot % (Math.PI * 2));
  ctx.fillStyle = '#c89b6a';
  ctx.fillRect(-30, -11, 60, 22);
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(-37, -5, 8, 10);
  ctx.fillRect(29, -5, 8, 10);
  ctx.strokeStyle = '#8a5a2e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30, -11);
  ctx.lineTo(30, -11);
  ctx.moveTo(-30, 11);
  ctx.lineTo(30, 11);
  ctx.stroke();
  ctx.restore();
}
