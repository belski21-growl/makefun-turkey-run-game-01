// Pardon Run v2 — title screen: FULL-BLEED autumn farm scene, no letterbox.
// The farmer stands LARGE on the left WITH A FACE, Wattle runs on the right,
// the golden Pardon Bell hangs top-centre, and the subtitle sells the twist:
// one decoy turkey, three drops a run.
import { GAME_WIDTH, GAME_HEIGHT } from './config.js';
import { drawZoneFarmyard } from './zone-farmyard.js';
import { drawPardonBell } from './pardon-bell.js';

export function drawTitleScreen(ctx, world) {
  drawZoneFarmyard(ctx, world);
  ctx.fillStyle = 'rgba(60,30,5,0.28)';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  drawTitleFarmer(ctx);
  drawTitleTurkey(ctx);
  drawPardonBell(ctx, 640, 238, 0.85, false);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 92px sans-serif';
  ctx.strokeStyle = '#5a2a00';
  ctx.lineWidth = 10;
  ctx.strokeText('PARDON RUN', 640, 120);
  ctx.fillText('PARDON RUN', 640, 120);
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText("Wattle's 1,500 m Escape: 5 Zones, 1 Decoy, 1 Bell", 640, 325);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('NEW: press C to drop a DECOY TURKEY!', 640, 375);
  ctx.font = '24px sans-serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('Farmyard → Barn → Kitchen → Forest → Moonrise Gate', 640, 415);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('SPACE / ↑ jump      S / ↓ hide      C decoy      ENTER start', 640, 700);
  ctx.font = '22px sans-serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('3 feathers = 3 lives  •  Near-miss combo up to x8  •  3 bell shards = +500', 640, 740);
}

function drawTitleFarmer(ctx) {
  ctx.save();
  ctx.translate(185, 640);
  ctx.scale(1.9, 1.9);
  ctx.fillStyle = '#2f4a7a';
  ctx.fillRect(-26, -46, 20, 46);
  ctx.fillRect(6, -46, 20, 46);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(-30, -96, 60, 54);
  ctx.fillStyle = '#2f4a7a';
  ctx.fillRect(-30, -96, 60, 14);
  ctx.fillStyle = '#f0c08a';
  ctx.beginPath();
  ctx.arc(0, -118, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(-9, -122, 3.5, 0, Math.PI * 2);
  ctx.arc(9, -122, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-9, -128, 7, Math.PI * 1.1, Math.PI * 1.9);
  ctx.arc(9, -128, 7, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.fillStyle = '#e8a06a';
  ctx.beginPath();
  ctx.arc(0, -112, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.beginPath();
  ctx.ellipse(0, -104, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a2a1a';
  ctx.beginPath();
  ctx.ellipse(0, -94, 8, 6, 0, 0, Math.PI * 2);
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
  ctx.restore();
}

function drawTitleTurkey(ctx) {
  ctx.save();
  ctx.translate(1080, 640);
  ctx.fillStyle = '#7a4a21';
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.rotate(i * 0.42);
    ctx.beginPath();
    ctx.ellipse(-8, -52, 9, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.ellipse(0, -34, 30, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.arc(26, -58, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(30, -62, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(31, -62, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a91c';
  ctx.beginPath();
  ctx.moveTo(38, -58);
  ctx.lineTo(50, -54);
  ctx.lineTo(38, -50);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d94f30';
  ctx.beginPath();
  ctx.ellipse(34, -46, 4, 9, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
