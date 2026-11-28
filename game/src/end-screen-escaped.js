// Pardon Run — end screen, escaped: the Pardon Bell rings, Wattle is pardoned,
// the final score and the best combo are celebrated. Restart with R or a click.
import { formatScore } from './score.js';
import { drawPardonBell } from './pardon-bell.js';

export function drawEndScreenEscaped(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(20, 60, 25, 0.88)';
  ctx.fillRect(0, 0, 1280, 720);
  drawPardonBell(ctx, 640, 520, state.time, true);
  ctx.textAlign = 'center';
  ctx.font = 'bold 84px sans-serif';
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 8;
  ctx.strokeText('ESCAPED!', 640, 130);
  ctx.fillStyle = '#ffd65a';
  ctx.fillText('ESCAPED!', 640, 130);
  ctx.font = 'bold 30px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('The Pardon Bell rings — Wattle is pardoned!', 640, 180);
  ctx.fillText('Thanksgiving dinner is cancelled. The turkey lives!', 640, 220);
  ctx.font = 'bold 34px sans-serif';
  ctx.fillStyle = '#ffd65a';
  ctx.fillText(`FINAL SCORE  ${formatScore(state.score)}`, 640, 545);
  ctx.font = '22px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`1,200 m run  •  ${state.cornCollected} corn  •  ${state.nearMisses} near-misses  •  best combo x${state.bestCombo}`, 640, 582);
  ctx.fillStyle = '#d63a2f';
  ctx.beginPath();
  ctx.roundRect(490, 614, 300, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('PRESS R / CLICK TO RUN AGAIN', 640, 653);
  ctx.restore();
}

export function escapedRestartButtonHit(x, y) {
  return x >= 490 && x <= 790 && y >= 614 && y <= 674;
}
