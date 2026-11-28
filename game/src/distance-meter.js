// Pardon Run — distance meter: a thin progress bar under the HUD showing how
// far Wattle has run toward the 1,200 m Pardon Bell, with the bell at the end.
import { PARDON_RUN_CONFIG } from './config.js';

export function drawDistanceMeter(ctx, state) {
  const x = 360;
  const y = 690;
  const w = 560;
  const progress = Math.min(1, state.distanceM / PARDON_RUN_CONFIG.totalDistanceM);
  ctx.save();
  ctx.fillStyle = 'rgba(30, 18, 8, 0.6)';
  ctx.beginPath();
  ctx.roundRect(x - 8, y - 8, w + 16, 22, 11);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath();
  ctx.roundRect(x, y, Math.max(6, w * progress), 6, 3);
  ctx.fill();
  // Bell marker at the far end.
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath();
  ctx.arc(x + w + 14, y + 3, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.arc(x + w + 14, y + 12, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PARDON BELL', x + w / 2, y - 14);
  ctx.restore();
}
