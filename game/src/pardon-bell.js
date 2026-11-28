// Pardon Run v2 — the Pardon Bell: a big golden bell on a wooden frame.
// Ringing it at 1,500 m ends the run ESCAPED. Drawn high, with the score
// kept well below its frame so nothing ever overlaps it.
import { GAME_WIDTH } from './config.js';

export function drawPardonBell(ctx, cx, cy, scale, rung) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#6e4525';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-70, -90);
  ctx.lineTo(-70, 60);
  ctx.moveTo(70, -90);
  ctx.lineTo(70, 60);
  ctx.moveTo(-80, -90);
  ctx.lineTo(80, -90);
  ctx.stroke();
  if (rung) {
    ctx.strokeStyle = 'rgba(255,213,90,0.85)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 78, Math.sin(a) * 10 - 20);
      ctx.lineTo(Math.cos(a) * 108, Math.sin(a) * 10 - 20);
      ctx.stroke();
    }
  }
  const grad = ctx.createLinearGradient(-40, -70, 40, 40);
  grad.addColorStop(0, '#ffe98a');
  grad.addColorStop(0.5, '#f4c542');
  grad.addColorStop(1, '#c8912a');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -78);
  ctx.quadraticCurveTo(34, -70, 36, -20);
  ctx.quadraticCurveTo(38, 20, 52, 34);
  ctx.lineTo(-52, 34);
  ctx.quadraticCurveTo(-38, 20, -36, -20);
  ctx.quadraticCurveTo(-34, -70, 0, -78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.arc(0, 44, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a2a1a';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PARDON', 0, 8);
  ctx.restore();
}

export function bellGateX(world) {
  return GAME_WIDTH - 180;
}
