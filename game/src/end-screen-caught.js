// Pardon Run — end screen, caught: the farmer finally grabs Wattle. The run's
// numbers stay on screen so the player knows what to beat next time.
import { formatScore } from './score.js';

export function drawEndScreenCaught(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(50, 12, 8, 0.9)';
  ctx.fillRect(0, 0, 1280, 720);
  // A sad empty plate with a fork, centre stage.
  ctx.fillStyle = '#e8e2d0';
  ctx.beginPath();
  ctx.ellipse(640, 330, 150, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9c9c9';
  ctx.beginPath();
  ctx.ellipse(640, 330, 100, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🍗', 640, 348);
  ctx.textAlign = 'center';
  ctx.font = 'bold 84px sans-serif';
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 8;
  ctx.strokeText('CAUGHT!', 640, 130);
  ctx.fillStyle = '#ff8a7a';
  ctx.fillText('CAUGHT!', 640, 130);
  ctx.font = 'bold 28px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(state.endReason || 'The farmer caught Wattle before the bell.', 640, 180);
  ctx.fillText('Thanksgiving dinner is back on the menu…', 640, 216);
  ctx.font = 'bold 34px sans-serif';
  ctx.fillStyle = '#ffd65a';
  ctx.fillText(`SCORE  ${formatScore(state.score)}`, 640, 500);
  ctx.font = '22px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`${Math.floor(state.distanceM)} m of 1,200 m  •  ${state.cornCollected} corn  •  best combo x${state.bestCombo}`, 640, 540);
  ctx.fillStyle = '#d63a2f';
  ctx.beginPath();
  ctx.roundRect(490, 580, 300, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('PRESS R / CLICK TO TRY AGAIN', 640, 619);
  ctx.restore();
}

export function caughtRestartButtonHit(x, y) {
  return x >= 490 && x <= 790 && y >= 580 && y <= 640;
}
