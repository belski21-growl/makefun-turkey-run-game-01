// Pardon Run v2 — zone 3 KITCHEN: SOFT two-tone tiles (pale cream + soft
// sage), NOT the high-contrast checkerboard that turned to mush at 256 px.
// Warm stove glow on the left, window light on the right.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';

export function drawZoneKitchen(ctx, world) {
  ctx.fillStyle = '#f6ead2';
  ctx.fillRect(0, 0, GAME_WIDTH, GROUND_Y);
  const tile = 96;
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 14; col++) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = '#e9ddc0';
        ctx.fillRect(col * tile, row * tile, tile, tile);
      }
    }
  }
  ctx.strokeStyle = 'rgba(120,100,70,0.18)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= GAME_WIDTH; x += tile) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, GROUND_Y);
    ctx.stroke();
  }
  for (let y = 0; y <= GROUND_Y; y += tile) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(GAME_WIDTH, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a6d4a';
  ctx.fillRect(0, 520, GAME_WIDTH, 14);
  ctx.fillStyle = '#a9805a';
  ctx.fillRect(0, 534, GAME_WIDTH, 106);
  ctx.fillStyle = '#3f3a35';
  ctx.fillRect(60, 380, 190, 154);
  ctx.fillStyle = '#ff9d00';
  ctx.fillRect(80, 400, 150, 60);
  ctx.fillStyle = '#57504a';
  ctx.fillRect(1000, 120, 200, 180);
  ctx.fillStyle = '#bcd8f0';
  ctx.fillRect(1020, 140, 160, 140);
  ctx.fillStyle = '#8a6d4a';
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
}
