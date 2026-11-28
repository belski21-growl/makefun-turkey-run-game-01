// Pardon Run v2 — gravy shield pickup: a golden gravy boat that absorbs the
// next hit entirely. Lasts until it is used, or 8 seconds pass.
export function makeGravyShieldPickup(x, y) {
  return { kind: 'shield', x, y, width: 40, height: 36, taken: false };
}

export function collectGravyShieldPickup(world) {
  world.shield = true;
  world.shieldT = 8;
  world.score += 75;
}

export function updateGravyShield(world, dt) {
  if (world.shield && world.shieldT > 0) {
    world.shieldT -= dt;
    if (world.shieldT <= 0) world.shield = false;
  }
}

export function drawGravyShieldPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x + 20, p.y + 18);
  ctx.fillStyle = '#f4c542';
  ctx.beginPath();
  ctx.ellipse(0, 4, 18, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a41f';
  ctx.fillRect(-18, -6, 36, 8);
  ctx.beginPath();
  ctx.moveTo(18, -2);
  ctx.quadraticCurveTo(28, 0, 18, 8);
  ctx.stroke();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.ellipse(0, -8, 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
