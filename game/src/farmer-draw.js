// Pardon Run — draw the farmer in code: straw hat, red plaid shirt, overalls,
// pitchfork, and a very determined moustache. No image files.
import { PARDON_RUN_CONFIG } from './config.js';

export function drawFarmer(ctx, state, time) {
  const x = PARDON_RUN_CONFIG.turkeyX - state.farmerGapPx;
  const y = PARDON_RUN_CONFIG.groundY + 6;
  const stride = Math.sin(time * 11) * 10;
  const lean = state.farmerMode === 'chase' ? 0.22 : 0.06;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  // Legs (overalls).
  ctx.strokeStyle = '#2f4d7d';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-6, -52);
  ctx.lineTo(-6 + stride, 0);
  ctx.moveTo(6, -52);
  ctx.lineTo(6 - stride, 0);
  ctx.stroke();
  // Body: red plaid shirt.
  ctx.fillStyle = '#b03030';
  ctx.fillRect(-20, -96, 40, 48);
  ctx.strokeStyle = '#7d1f1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -80);
  ctx.lineTo(20, -80);
  ctx.moveTo(-20, -64);
  ctx.lineTo(20, -64);
  ctx.moveTo(-6, -96);
  ctx.lineTo(-6, -48);
  ctx.moveTo(8, -96);
  ctx.lineTo(8, -48);
  ctx.stroke();
  // Overalls straps.
  ctx.fillStyle = '#2f4d7d';
  ctx.fillRect(-14, -96, 6, 22);
  ctx.fillRect(8, -96, 6, 22);
  // Arm + pitchfork.
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(14, -88);
  ctx.lineTo(34, -66);
  ctx.stroke();
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(30, -110);
  ctx.lineTo(44, -40);
  ctx.stroke();
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 5, -110);
    ctx.lineTo(28 + i * 7, -126);
    ctx.stroke();
  }
  // Head.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -112, 15, 0, Math.PI * 2);
  ctx.fill();
  // Moustache.
  ctx.fillStyle = '#5a3a1a';
  ctx.beginPath();
  ctx.ellipse(-5, -106, 7, 3, -0.2, 0, Math.PI * 2);
  ctx.ellipse(5, -106, 7, 3, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Angry eyes.
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(-6, -116, 2, 0, Math.PI * 2);
  ctx.arc(6, -116, 2, 0, Math.PI * 2);
  ctx.fill();
  // Straw hat.
  ctx.fillStyle = '#d9b64a';
  ctx.beginPath();
  ctx.ellipse(0, -124, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -128, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#8a6a3b';
  ctx.fillRect(-13, -130, 26, 4);
  // Mode label so the player always knows what the farmer is doing.
  ctx.rotate(-lean);
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = state.farmerMode === 'chase' ? '#d63a2f' : '#5a3a1a';
  const label =
    state.farmerMode === 'chase' ? 'CHASING!' : state.farmerMode === 'search' ? 'SEARCHING…' : 'PATROLLING';
  ctx.fillText(label, 0, -152);
  ctx.restore();
}
