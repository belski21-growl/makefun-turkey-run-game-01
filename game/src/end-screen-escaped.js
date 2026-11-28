// Pardon Run v2 — end screen ESCAPED: Wattle rings the Pardon Bell at the
// Moonrise Gate. The bell sits high; the final score sits well below its
// frame so the two never overlap (v1 m1 fix).
import { GAME_WIDTH } from './config.js';
import { drawMoonriseSky } from './moonrise-sky.js';
import { drawPardonBell } from './pardon-bell.js';
import { scoreText } from './score-system.js';

export function drawEndScreenEscaped(ctx, world) {
  drawMoonriseSky(ctx, world);
  ctx.fillStyle = 'rgba(10,16,32,0.45)';
  ctx.fillRect(0, 0, GAME_WIDTH, 800);
  drawPardonBell(ctx, 640, 250, 1.3, true);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 84px sans-serif';
  ctx.strokeStyle = '#5a2a00';
  ctx.lineWidth = 8;
  ctx.strokeText('ESCAPED!', 640, 130);
  ctx.fillText('ESCAPED!', 640, 130);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('Wattle rang the Pardon Bell — no Thanksgiving dinner today!', 640, 470);
  ctx.font = 'bold 44px sans-serif';
  ctx.fillStyle = '#ffd65a';
  ctx.fillText('FINAL SCORE ' + scoreText(world), 640, 580);
  ctx.fillStyle = '#fff';
  ctx.font = '26px sans-serif';
  ctx.fillText(
    '1,500 m  •  Best combo x' + world.bestCombo + '  •  ' + world.nearMisses +
    ' near-misses  •  ' + world.corn + ' corn',
    640, 630,
  );
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('Press R or click to run again', 640, 700);
}
