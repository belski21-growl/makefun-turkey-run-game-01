// Pardon Run v2 — hay-bale tumble: a round bale that tumbles down the slope
// toward Wattle, bouncing as it rolls. Jump it at the top of its bounce.
import { GROUND_Y } from './config.js';

export function makeHayBale(x) {
  return { kind: 'hay-bale', x, y: GROUND_Y - 80, width: 80, height: 80, rot: 0, passed: false, hit: false };
}

export function updateHayBale(o, dt) {
  o.rot += dt * 5;
}

export function drawHayBale(ctx, o) {
  ctx.save();
  ctx.translate(o.x + 40, o.y + 40);
  ctx.rotate(o.rot % (Math.PI * 2));
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a67c2e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
    ctx.lineTo(Math.cos(a) * 38, Math.sin(a) * 38);
    ctx.stroke();
  }
  ctx.restore();
}
