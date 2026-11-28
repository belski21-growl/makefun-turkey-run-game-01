// Pardon Run v2 — Wattle the turkey, drawn in code: brown body, red wattle,
// fanned tail, running legs that cycle with runPhase.
export function drawTurkey(ctx, world) {
  const t = world.turkey;
  if (t.hidden) return;
  const blink = t.invulnT > 0 && Math.floor(world.time * 12) % 2 === 0;
  if (blink) return;
  const x = t.x;
  const y = t.y;
  const legSwing = Math.sin(t.runPhase) * 10;
  ctx.save();
  ctx.translate(x, y);
  if (world.shield) {
    ctx.strokeStyle = 'rgba(255,213,90,0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -40, 58, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-6, -14);
  ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(6, -14);
  ctx.lineTo(6 - legSwing, 0);
  ctx.stroke();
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
  ctx.fillStyle = '#f2e3c9';
  ctx.beginPath();
  ctx.ellipse(6, -26, 16, 12, 0, 0, Math.PI * 2);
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
