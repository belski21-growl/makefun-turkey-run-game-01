// Pardon Run v2 — carving knives: one falls from the sky and sticks in the
// ground (jump it), one is thrown by the farmer and flies at Wattle (jump it).
// Falling knives are drawn BIG and high-contrast so they read at 256 px wide.
import { GROUND_Y } from './config.js';

export function makeFallingKnife(x) {
  return { kind: 'knife-fall', x, y: -40, vy: 540, width: 34, height: 110, stuck: false, stuckT: 0, passed: false, hit: false };
}

export function makeThrownKnife(x) {
  // Flies at about scroll speed: fast enough to read as thrown, slow enough
  // that it arrives as its own beat instead of landing on Wattle mid-jump
  // right after the obstacle ahead of it.
  return { kind: 'knife-throw', x, y: GROUND_Y - 82, vx: -300, vy: 0, width: 58, height: 16, passed: false, hit: false };
}

export function updateCarvingKnife(o, dt) {
  if (o.kind === 'knife-fall') {
    if (!o.stuck) {
      o.y += o.vy * dt;
      if (o.y >= GROUND_Y - o.height) {
        o.y = GROUND_Y - o.height;
        o.stuck = true;
        o.stuckT = 0;
      }
    } else {
      o.stuckT += dt;
    }
  } else if (o.kind === 'knife-throw') {
    o.x += o.vx * dt;
  }
}

export function drawCarvingKnife(ctx, o) {
  ctx.save();
  if (o.kind === 'knife-fall') {
    ctx.translate(o.x + 17, o.y + 55);
    ctx.fillStyle = '#e8eef2';
    ctx.beginPath();
    ctx.moveTo(0, -55);
    ctx.lineTo(13, -18);
    ctx.lineTo(8, 30);
    ctx.lineTo(-8, 30);
    ctx.lineTo(-13, -18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a6b7a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#a01818';
    ctx.fillRect(-11, 30, 22, 22);
    ctx.fillStyle = '#ffd65a';
    ctx.fillRect(-11, 48, 22, 4);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-22, -70);
    ctx.lineTo(-22, 10);
    ctx.moveTo(22, -70);
    ctx.lineTo(22, 10);
    ctx.stroke();
  } else {
    ctx.translate(o.x + 29, o.y + 8);
    ctx.rotate(0.12);
    ctx.fillStyle = '#e8eef2';
    ctx.beginPath();
    ctx.moveTo(-29, 0);
    ctx.lineTo(8, -7);
    ctx.lineTo(8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a01818';
    ctx.fillRect(8, -6, 20, 12);
  }
  ctx.restore();
}
