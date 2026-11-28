// Pardon Run v2 — moonrise sky: deep night gradient, a huge low moon with
// craters, drifting clouds and a scatter of stars.
import { GAME_WIDTH, GROUND_Y } from './config.js';

export function drawMoonriseSky(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, '#0f1c3d');
  sky.addColorStop(0.6, '#274060');
  sky.addColorStop(1, '#4a6b8a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, GAME_WIDTH, GROUND_Y);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 60; i++) {
    const sx = (i * 151) % GAME_WIDTH;
    const sy = (i * 73) % 300 + 16;
    ctx.globalAlpha = 0.35 + (i % 4) * 0.15;
    ctx.fillRect(sx, sy, 3, 3);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fdf6d8';
  ctx.beginPath();
  ctx.arc(300, 170, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.arc(272, 150, 14, 0, Math.PI * 2);
  ctx.arc(326, 196, 10, 0, Math.PI * 2);
  ctx.arc(316, 138, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(253,246,216,0.12)';
  ctx.beginPath();
  ctx.arc(300, 170, 120, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.ellipse(700 + Math.sin(world.time * 0.05) * 20, 120, 150, 30, 0, 0, Math.PI * 2);
  ctx.ellipse(900, 220, 110, 24, 0, 0, Math.PI * 2);
  ctx.fill();
}
