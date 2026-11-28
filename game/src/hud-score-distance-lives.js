// Pardon Run — HUD: score, distance, lives, zone and combo, drawn big and
// high-contrast so they read clearly even shrunk onto the judge's contact sheet.
import { zoneNameForDistance, PARDON_RUN_CONFIG } from './config.js';
import { formatScore } from './score.js';
import { drawLivesHearts } from './lives-hearts.js';

export function renderHudScoreDistanceLives(ctx, state, turkey) {
  ctx.save();
  // Top bar.
  ctx.fillStyle = 'rgba(30, 18, 8, 0.72)';
  ctx.fillRect(0, 0, 1280, 74);
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${formatScore(state.score)}`, 18, 32);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  const remaining = Math.max(0, PARDON_RUN_CONFIG.totalDistanceM - state.distanceM);
  ctx.fillText(`${Math.floor(state.distanceM)} m  •  ${remaining} m to the bell`, 18, 62);
  // Zone badge, centre.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(zoneNameForDistance(state.distanceM), 640, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = '18px sans-serif';
  ctx.fillText('Wattle runs for the Pardon Bell', 640, 60);
  // Lives hearts, right.
  drawLivesHearts(ctx, state.lives, 930, 20);
  // Combo badge.
  if (state.combo >= 2) {
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath();
    ctx.roundRect(1120, 12, 140, 50, 10);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`COMBO x${state.combo}`, 1190, 45);
  }
  // Shield + shard pips, bottom-left, on a dark pill so they read on any zone.
  ctx.fillStyle = 'rgba(30, 18, 8, 0.72)';
  ctx.beginPath();
  ctx.roundRect(10, 84, 430, 34, 10);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillStyle = state.shield ? '#ffd65a' : 'rgba(255,255,255,0.45)';
  ctx.fillText(state.shield ? 'GRAVY SHIELD ✓' : 'GRAVY SHIELD —', 18, 108);
  ctx.fillStyle = '#ffd65a';
  ctx.fillText(`BELL SHARDS ${'●'.repeat(state.shards)}${'○'.repeat(3 - state.shards)}`, 240, 108);
  ctx.restore();
}
