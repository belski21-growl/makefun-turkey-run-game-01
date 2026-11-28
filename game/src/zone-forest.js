// Pardon Run v2 — zone 4 FOREST: night pines under a deep blue sky, fireflies,
// a dirt path. Wattle is almost free here.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';

export function drawZoneForest(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, '#1d2f57');
  sky.addColorStop(1, '#3d5a80');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, GAME_WIDTH, GROUND_Y);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 167) % GAME_WIDTH;
    const sy = (i * 89) % 260 + 20;
    ctx.globalAlpha = 0.4 + (i % 3) * 0.25;
    ctx.fillRect(sx, sy, 3, 3);
  }
  ctx.globalAlpha = 1;
  for (let x = -40; x < GAME_WIDTH; x += 110) {
    const h = 220 + ((x * 7) % 80);
    ctx.fillStyle = '#14263e';
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y - h);
    ctx.lineTo(x + 40, GROUND_Y - h - 90);
    ctx.lineTo(x + 80, GROUND_Y - h);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x + 34, GROUND_Y - h, 12, h);
  }
  ctx.fillStyle = '#2a1f14';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#4a3a26';
  ctx.beginPath();
  ctx.ellipse(640, GROUND_Y + 80, 700, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    const fx = ((i * 173 + Math.floor(world.time * 60)) % 1200) + 40;
    const fy = 300 + ((i * 97) % 280);
    ctx.fillStyle = 'rgba(255,240,150,0.9)';
    ctx.beginPath();
    ctx.arc(fx, fy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}
