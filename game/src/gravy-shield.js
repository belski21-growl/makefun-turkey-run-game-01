// Pardon Run — gravy shield pickup: a steaming gravy boat. Absorbs exactly one
// hit, then shatters. The narrow-escape insurance policy.
export function createGravyShieldPickup(x, y) {
  return { kind: 'shield', x, y, width: 40, height: 34, taken: false };
}

export function drawGravyShieldPickup(ctx, shield, time) {
  const bob = Math.sin(time * 3.5 + shield.x * 0.01) * 4;
  ctx.save();
  ctx.translate(shield.x, shield.y + bob);
  ctx.fillStyle = '#e8e2d0';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b0703a';
  ctx.beginPath();
  ctx.ellipse(0, -3, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8e2d0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(18, 0, 6, -1.2, 1.2);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SHIELD', 0, -20);
  ctx.restore();
}

export function applyGravyShieldPickup(state) {
  state.shield = true;
}

export function consumeGravyShield(state) {
  if (!state.shield) return false;
  state.shield = false;
  return true;
}
