// Pardon Run — title screen: big title, Wattle the turkey, the farmer's
// silhouette behind him, and "Press ENTER / Click to start". The cover shot.
import { PARDON_RUN_CONFIG } from './config.js';
import { drawTurkey } from './turkey-draw.js';

export function drawTitleScreen(ctx, state, turkey) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#f7b733');
  sky.addColorStop(0.6, '#e8a94e');
  sky.addColorStop(1, '#8a5a2b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  // Autumn sun + hills.
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(1060, 120, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b57a2e';
  ctx.beginPath();
  ctx.ellipse(640, 760, 900, 220, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(0, 580, 1280, 140);
  // Farmer silhouette, looming on the left.
  ctx.fillStyle = 'rgba(40, 20, 8, 0.85)';
  ctx.beginPath();
  ctx.ellipse(180, 480, 46, 110, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(180, 330, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(180, 296, 62, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE FARMER', 180, 640);
  // Wattle, big and centre-right.
  ctx.save();
  ctx.translate(880, 560);
  ctx.scale(2.1, 2.1);
  drawTurkey(ctx, { x: 0, y: 0, runPhase: 0.6, onGround: true, stumbleTimer: 0, hiding: false }, { shield: false });
  ctx.restore();
  // Title.
  ctx.textAlign = 'center';
  ctx.font = 'bold 92px sans-serif';
  ctx.strokeStyle = 'rgba(60, 30, 5, 0.85)';
  ctx.lineWidth = 10;
  ctx.strokeText('PARDON RUN', 640, 150);
  ctx.fillStyle = '#fff3d6';
  ctx.fillText('PARDON RUN', 640, 150);
  ctx.font = 'bold 30px sans-serif';
  ctx.fillStyle = '#ffd65a';
  ctx.fillText("Wattle's 1,200 m Escape to the Pardon Bell", 640, 200);
  ctx.font = '20px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Outrun the farmer • Leap fences • Dodge carving knives • Hide in hay', 640, 240);
  ctx.fillText('Grab corn, feathers and bell shards — ring the bell and you are pardoned!', 640, 270);
  // Start button.
  const pulse = 0.75 + 0.25 * Math.sin(state.time * 4);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#d63a2f';
  ctx.beginPath();
  ctx.roundRect(440, 300, 400, 64, 12);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('PRESS ENTER / CLICK TO START', 640, 341);
  // Controls footer.
  ctx.font = '18px sans-serif';
  ctx.fillStyle = '#fff3d6';
  ctx.fillText('SPACE / ↑ jump    ↓ hide in hay, pumpkins & crates    R restart    P pause', 640, 660);
  ctx.fillText('3 feathers = 3 lives  •  Near-miss combo up to x8  •  3 bell shards = +500', 640, 688);
  ctx.restore();
}

export function titleStartButtonHit(x, y) {
  return x >= 440 && x <= 840 && y >= 300 && y <= 364;
}
