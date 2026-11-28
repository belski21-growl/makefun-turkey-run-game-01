// Pardon Run — corn pickup: the turkey's favourite snack. +50 score, a happy
// gobble, and the reason to risk a detour.
export function createCornPickup(x, y) {
  return { kind: 'corn', x, y, width: 34, height: 40, taken: false };
}

export function drawCornPickup(ctx, corn, time) {
  const bob = Math.sin(time * 4 + corn.x * 0.01) * 4;
  ctx.save();
  ctx.translate(corn.x, corn.y + bob);
  ctx.fillStyle = '#f2c230';
  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a81f';
  for (let r = -1; r <= 1; r++) {
    ctx.beginPath();
    ctx.ellipse(r * 6, 0, 2.5, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#4d7a2a';
  ctx.beginPath();
  ctx.moveTo(-10, 14);
  ctx.lineTo(0, 24);
  ctx.lineTo(10, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function cornPickupScore() {
  return 50;
}
