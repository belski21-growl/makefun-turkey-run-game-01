// Pardon Run v2 — end screen CAUGHT: the farmer finally grabs Wattle, the
// oven glows behind him. Distance reached and score are shown honestly,
// plus restart.
import { GAME_WIDTH } from './config.js';
import { scoreText } from './score-system.js';

export function drawEndScreenCaught(ctx, world) {
  ctx.fillStyle = '#2a1a12';
  ctx.fillRect(0, 0, GAME_WIDTH, 800);
  ctx.fillStyle = 'rgba(255,120,40,0.22)';
  ctx.beginPath();
  ctx.arc(640, 420, 300, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,120,40,0.12)';
  ctx.beginPath();
  ctx.arc(640, 420, 420, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff6b4a';
  ctx.font = 'bold 84px sans-serif';
  ctx.strokeStyle = '#3a0d00';
  ctx.lineWidth = 8;
  ctx.strokeText('CAUGHT!', 640, 150);
  ctx.fillText('CAUGHT!', 640, 150);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('The farmer got Wattle at ' + Math.floor(world.distanceM) + ' m...', 640, 230);
  ctx.font = '26px sans-serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('Tip: jump the fences, hide in hay — or drop a DECOY with C!', 640, 280);
  drawCaughtFarmer(ctx);
  ctx.font = 'bold 44px sans-serif';
  ctx.fillStyle = '#ffd65a';
  ctx.fillText('FINAL SCORE ' + scoreText(world), 640, 640);
  ctx.fillStyle = '#fff';
  ctx.font = '26px sans-serif';
  ctx.fillText(
    'Best combo x' + world.bestCombo + '  •  ' + world.nearMisses +
    ' near-misses  •  ' + world.corn + ' corn',
    640, 690,
  );
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('Press R or click to try again', 640, 740);
}

function drawCaughtFarmer(ctx) {
  ctx.save();
  ctx.translate(640, 560);
  ctx.scale(1.4, 1.4);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(-30, -96, 60, 54);
  ctx.fillStyle = '#f0c08a';
  ctx.beginPath();
  ctx.arc(0, -118, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(-9, -122, 3.5, 0, Math.PI * 2);
  ctx.arc(9, -122, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.beginPath();
  ctx.ellipse(0, -104, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a2a1a';
  ctx.beginPath();
  ctx.ellipse(0, -96, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.ellipse(0, -138, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8862e';
  ctx.beginPath();
  ctx.ellipse(0, -142, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-28, -84);
  ctx.lineTo(-44, -50);
  ctx.moveTo(28, -84);
  ctx.lineTo(44, -50);
  ctx.stroke();
  ctx.fillStyle = '#2f4a7a';
  ctx.fillRect(-26, -46, 20, 46);
  ctx.fillRect(6, -46, 20, 46);
  ctx.restore();
}
