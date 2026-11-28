// Pardon Run v2 — DECOY TURKEY (the new twist): press C, or tap the DECOY
// button, to drop a straw turkey. The farmer chases the decoy for 3 seconds
// while Wattle sprints away. Three decoys per run, shown in the HUD.
import { DECOY_DIVERT_SECONDS } from './config.js';
import { showMessage } from './game-state.js';

export function dropDecoyTurkey(world) {
  if (world.screen !== 'play') return false;
  if (world.decoys <= 0) return false;
  if (world.decoyActive) return false;
  world.decoys -= 1;
  world.decoyActive = true;
  world.decoyT = DECOY_DIVERT_SECONDS;
  world.decoyX = world.turkey.x + 30;
  world.farmerMode = 'decoy';
  showMessage(world, 'DECOY! The farmer chases straw!', '#ffd65a');
  return true;
}

export function decoysLeft(world) {
  return world.decoys;
}

export function drawDecoyTurkey(ctx, world) {
  if (!world.decoyActive) return;
  const x = world.decoyX;
  const y = 640;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.ellipse(0, -34, 30, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.arc(24, -58, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d94f30';
  ctx.beginPath();
  ctx.moveTo(34, -58);
  ctx.lineTo(46, -54);
  ctx.lineTo(34, -50);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 12, -52);
    ctx.lineTo(i * 16, -14);
    ctx.stroke();
  }
  ctx.restore();
}
