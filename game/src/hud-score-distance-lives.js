// Pardon Run v2 — HUD: score, distance, lives (feathers), zone, combo,
// decoys left, shield/shards, and the 1,500 m progress bar to the bell.
// All text is clamped inside the frame with a wide margin.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y, TOTAL_DISTANCE_M } from './config.js';
import { scoreText } from './score-system.js';
import { comboLabel } from './near-miss-combo.js';
import { zoneNameFor } from './config.js';

export function drawHudScoreDistanceLives(ctx, world) {
  ctx.save();
  ctx.fillStyle = 'rgba(20,16,10,0.55)';
  ctx.fillRect(0, 0, GAME_WIDTH, 92);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('SCORE ' + scoreText(world), 90, 44);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(Math.floor(world.distanceM) + ' m / ' + TOTAL_DISTANCE_M + ' m', 640, 42);
  ctx.fillText(zoneNameFor(world.distanceM), 640, 74);
  ctx.textAlign = 'right';
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i < world.lives ? '#fff' : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.ellipse(1120 + i * 34, 36, 9, 16, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(comboLabel(world), 90, 132);
  ctx.fillText('DECOY x' + world.decoys + '  [C]', 90, 164);
  if (world.shield) {
    ctx.fillStyle = '#ffd65a';
    ctx.textAlign = 'left';
    ctx.fillText('GRAVY SHIELD ✓', 90, 196);
  }
  ctx.fillStyle = '#ffd94d';
  let shardText = 'SHARDS ';
  for (let i = 0; i < 3; i++) shardText += i < world.shards ? '●' : '○';
  ctx.fillText(shardText, 420, 164);
  if (world.farmerMode === 'search') {
    ctx.fillStyle = '#b8f28a';
    ctx.textAlign = 'center';
    ctx.fillText('FARMER IS SEARCHING...', 640, 132);
  } else if (world.decoyActive) {
    ctx.fillStyle = '#ffd65a';
    ctx.textAlign = 'center';
    ctx.fillText('FARMER CHASES THE DECOY!', 640, 132);
  } else if (world.farmerGap < 110) {
    ctx.fillStyle = '#ff6b4a';
    ctx.textAlign = 'center';
    ctx.fillText('HE IS RIGHT BEHIND YOU!', 640, 132);
  }
  const barY = GAME_HEIGHT - 46;
  ctx.fillStyle = 'rgba(20,16,10,0.55)';
  ctx.fillRect(90, barY, GAME_WIDTH - 180, 22);
  ctx.fillStyle = '#f4c542';
  const w = (GAME_WIDTH - 180) * Math.min(world.distanceM / TOTAL_DISTANCE_M, 1);
  ctx.fillRect(90, barY, w, 22);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PARDON BELL', 640, barY + 17);
  ctx.restore();
}
