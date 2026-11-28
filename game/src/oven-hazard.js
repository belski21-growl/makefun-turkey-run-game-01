// Pardon Run v2 — oven hazard: the kitchen oven bursts flame on a timer.
// Jump over the burst, or time your run between bursts.
import { GROUND_Y } from './config.js';

export function makeOvenHazard(x) {
  return { kind: 'oven', x, width: 96, height: 110, phase: 0, burst: false, passed: false, hit: false };
}

export function updateOvenHazard(o, dt) {
  o.phase += dt;
  o.burst = (o.phase % 2.4) > 1.2;
}

export function drawOvenHazard(ctx, o) {
  const y = GROUND_Y;
  ctx.save();
  ctx.fillStyle = '#3f3a35';
  ctx.fillRect(o.x, y - 96, 96, 96);
  ctx.fillStyle = '#57504a';
  ctx.fillRect(o.x + 8, y - 88, 80, 64);
  ctx.fillStyle = o.burst ? '#ff9d00' : '#2b2622';
  ctx.fillRect(o.x + 18, y - 78, 60, 44);
  ctx.fillStyle = '#c8c0b8';
  ctx.fillRect(o.x + 30, y - 18, 36, 6);
  if (o.burst) {
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath();
    ctx.moveTo(o.x + 18, y - 78);
    ctx.quadraticCurveTo(o.x + 30, y - 150, o.x + 48, y - 128);
    ctx.quadraticCurveTo(o.x + 66, y - 150, o.x + 78, y - 78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd65a';
    ctx.beginPath();
    ctx.moveTo(o.x + 32, y - 78);
    ctx.quadraticCurveTo(o.x + 40, y - 120, o.x + 48, y - 104);
    ctx.quadraticCurveTo(o.x + 56, y - 120, o.x + 64, y - 78);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
