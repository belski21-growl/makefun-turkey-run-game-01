// Pardon Run v2 — zone 1 FARMYARD: autumn sky, sun, fence line, haystacks
// and a red barn in the distance. Full-bleed: no letterbox bars anywhere.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';

export function drawZoneFarmyard(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, '#ffb347');
  sky.addColorStop(1, '#ffe9a8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, GAME_WIDTH, GROUND_Y);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(1080, 120, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.ellipse(300, 130, 90, 26, 0, 0, Math.PI * 2);
  ctx.ellipse(420, 110, 70, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(0, 470, GAME_WIDTH, 8);
  ctx.fillStyle = '#a4713f';
  for (let x = 0; x < GAME_WIDTH; x += 90) {
    ctx.fillRect(x, 430, 10, 48);
  }
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(90, 380, 130, 100);
  ctx.fillStyle = '#7a2a1a';
  ctx.beginPath();
  ctx.moveTo(80, 382);
  ctx.lineTo(155, 330);
  ctx.lineTo(230, 382);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.ellipse(1120, 450, 70, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8a05a';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#a68f45';
  for (let i = 0; i < 14; i++) {
    const x = ((i * 173 + Math.floor(world.time * 40)) % 1400) - 60;
    ctx.fillRect(x, GROUND_Y + 30 + (i % 4) * 30, 26, 4);
  }
}
