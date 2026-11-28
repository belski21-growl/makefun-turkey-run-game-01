// Pardon Run v2 — moon feather pickup: only found past 1,200 m, in the
// moonlit forest and at the Moonrise Gate. Worth +150 and a big gap boost.
export function makeMoonFeatherPickup(x, y) {
  return { kind: 'moon-feather', x, y, width: 30, height: 40, taken: false };
}

export function collectMoonFeatherPickup(world) {
  world.score += 150;
  world.farmerGap = Math.min(world.farmerGap + 20, 520);
}

export function drawMoonFeatherPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x + 15, p.y + 20);
  ctx.fillStyle = '#cfe0ff';
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 18, 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath();
  ctx.arc(4, -8, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8aa0c8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(4, 18);
  ctx.stroke();
  ctx.restore();
}
