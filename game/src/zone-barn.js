// Pardon Run v2 — zone 2 BARN: a BRIGHT warm barn interior (v1 was dark and
// flat): pale honey wood planks, sunbeams through the loft window, hay floor.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';

export function drawZoneBarn(ctx, world) {
  ctx.fillStyle = '#e8b96f';
  ctx.fillRect(0, 0, GAME_WIDTH, GROUND_Y);
  ctx.fillStyle = '#dfa955';
  for (let y = 0; y < GROUND_Y; y += 64) {
    ctx.fillRect(0, y, GAME_WIDTH, 4);
  }
  ctx.fillStyle = '#c98f4e';
  for (let x = 0; x < GAME_WIDTH; x += 160) {
    ctx.fillRect(x, 0, 8, GROUND_Y);
  }
  ctx.fillStyle = 'rgba(255,244,190,0.5)';
  ctx.beginPath();
  ctx.moveTo(560, 0);
  ctx.lineTo(760, 0);
  ctx.lineTo(980, GROUND_Y);
  ctx.lineTo(700, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(880, 90, 220, 180);
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(900, 110, 180, 140);
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(990, 110);
  ctx.lineTo(990, 250);
  ctx.moveTo(900, 180);
  ctx.lineTo(1080, 180);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.ellipse(180, 600, 90, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c99a2e';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#b3852a';
  for (let i = 0; i < 12; i++) {
    const x = ((i * 211 + Math.floor(world.time * 40)) % 1400) - 60;
    ctx.fillRect(x, GROUND_Y + 26 + (i % 4) * 32, 30, 4);
  }
}
