// Pardon Run v2 — corn pickup: +50 score and a little breathing room from
// the farmer. Corn grows in small arcs along the run.
export function makeCornPickup(x, y) {
  return { kind: 'corn', x, y, width: 34, height: 40, taken: false };
}

export function collectCornPickup(world) {
  world.corn += 1;
  world.score += 50;
  world.farmerGap = Math.min(world.farmerGap + 3, 520);
}

export function drawCornPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x + 17, p.y + 20);
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a91c';
  for (let r = -1; r <= 1; r++) {
    ctx.fillRect(-8, r * 9, 16, 2);
  }
  ctx.fillStyle = '#5a7d2a';
  ctx.beginPath();
  ctx.moveTo(-8, -16);
  ctx.quadraticCurveTo(-18, -26, -22, -18);
  ctx.quadraticCurveTo(-12, -14, -8, -12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
