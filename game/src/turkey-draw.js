// Pardon Run — draw Wattle the turkey in code: brown body, fanned tail, red
// wattle, orange beak, running legs and a panicked eye. No image files.
export function drawTurkey(ctx, turkey, state) {
  const x = turkey.x;
  const y = turkey.y;
  const bob = turkey.onGround ? Math.sin(turkey.runPhase) * 3 : 0;
  const legSwing = turkey.onGround ? Math.sin(turkey.runPhase) * 9 : 6;
  ctx.save();
  ctx.translate(x, y + bob);
  if (turkey.stumbleTimer > 0) ctx.rotate(-0.25);
  if (turkey.hiding) ctx.globalAlpha = 0.35;
  // Fanned tail feathers.
  ctx.fillStyle = '#7a4a21';
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.translate(-26, -26);
    ctx.rotate(i * 0.32);
    ctx.beginPath();
    ctx.ellipse(0, -22, 7, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c98a3d';
    ctx.beginPath();
    ctx.ellipse(0, -38, 4, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7a4a21';
    ctx.restore();
  }
  // Body.
  ctx.fillStyle = '#8b5a2b';
  ctx.beginPath();
  ctx.ellipse(0, -22, 30, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a06a35';
  ctx.beginPath();
  ctx.ellipse(2, -16, 24, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing.
  ctx.fillStyle = '#6e4218';
  ctx.beginPath();
  ctx.ellipse(-4, -20, 16, 11, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Neck and head.
  ctx.fillStyle = '#8b5a2b';
  ctx.beginPath();
  ctx.ellipse(24, -48, 9, 16, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c98a3d';
  ctx.beginPath();
  ctx.arc(28, -64, 13, 0, Math.PI * 2);
  ctx.fill();
  // Beak.
  ctx.fillStyle = '#e8912d';
  ctx.beginPath();
  ctx.moveTo(38, -66);
  ctx.lineTo(52, -61);
  ctx.lineTo(38, -57);
  ctx.closePath();
  ctx.fill();
  // Red wattle.
  ctx.fillStyle = '#d63a2f';
  ctx.beginPath();
  ctx.ellipse(34, -54, 5, 9, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Panicked eye.
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(31, -67, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(32, -67, 2.2, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#e8912d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-8, 2);
  ctx.lineTo(-8 + legSwing, 14);
  ctx.moveTo(8, 2);
  ctx.lineTo(8 - legSwing, 14);
  ctx.stroke();
  // Gravy shield ring.
  if (state.shield) {
    ctx.strokeStyle = 'rgba(255, 214, 90, 0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -28, 52, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
