// Pardon Run v2 — bell shard pickup: three shards rebuild the Pardon Bell.
// Collecting the third shard rings in +500 score and a burst of light.
export function makeBellShardPickup(x, y) {
  return { kind: 'shard', x, y, width: 30, height: 36, taken: false };
}

export function collectBellShardPickup(world) {
  world.shards += 1;
  world.score += 120;
  if (world.shards >= 3) {
    world.shards = 0;
    world.score += 500;
    world.bellRung = true;
  }
}

export function drawBellShardPickup(ctx, p) {
  ctx.save();
  ctx.translate(p.x + 15, p.y + 18);
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(11, 4);
  ctx.lineTo(6, 16);
  ctx.lineTo(-6, 16);
  ctx.lineTo(-11, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#b8860b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-3, -6, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
