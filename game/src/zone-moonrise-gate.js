// Pardon Run v2 — zone 5 MOONRISE GATE: the finale. A golden arch with the
// Pardon Bell hanging in it, a huge rising moon, falling leaves, Wattle's
// last 300 m to freedom.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';
import { drawPardonBell } from './pardon-bell.js';
import { drawMoonriseSky } from './moonrise-sky.js';

export function drawZoneMoonriseGate(ctx, world) {
  drawMoonriseSky(ctx, world);
  ctx.fillStyle = '#1a2438';
  for (let x = -20; x < GAME_WIDTH; x += 130) {
    const h = 200 + ((x * 11) % 70);
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y - h);
    ctx.lineTo(x + 36, GROUND_Y - h - 80);
    ctx.lineTo(x + 72, GROUND_Y - h);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x + 30, GROUND_Y - h, 12, h);
  }
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(1040, GROUND_Y - 40, 180, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1040, GROUND_Y - 40, 22, 0, Math.PI * 2);
  ctx.fill();
  drawPardonBell(ctx, 1040, 300, 1.1, true);
  ctx.fillStyle = '#241d12';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#3d3222';
  ctx.beginPath();
  ctx.ellipse(640, GROUND_Y + 80, 720, 44, 0, 0, Math.PI * 2);
  ctx.fill();
}
