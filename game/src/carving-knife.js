// Pardon Run — carving knives: the farmer's signature weapon. Some knives fall
// from the rafters, some he throws straight at Wattle. Both whistle as they fly.
export function createFallingKnife(x) {
  return { kind: 'knife-fall', x, y: -40, vy: 520, width: 22, height: 64, passed: false, hit: false };
}

export function createThrownKnife(x, y) {
  return { kind: 'knife-throw', x, y, vx: -620, vy: 60, width: 56, height: 14, passed: false, hit: false };
}

export function updateCarvingKnife(knife, dt) {
  if (knife.kind === 'knife-fall') {
    knife.y += knife.vy * dt;
    knife.vy += 900 * dt;
  } else {
    knife.x += knife.vx * dt;
    knife.y += knife.vy * dt;
  }
}

export function drawCarvingKnife(ctx, knife) {
  ctx.save();
  ctx.translate(knife.x, knife.y);
  if (knife.kind === 'knife-fall') {
    ctx.rotate(0.12);
    ctx.fillStyle = '#d7dbe0';
    ctx.beginPath();
    ctx.moveTo(-8, -30);
    ctx.lineTo(8, -30);
    ctx.lineTo(0, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(-6, 18, 12, 16);
  } else {
    ctx.rotate(0.5);
    ctx.fillStyle = '#d7dbe0';
    ctx.beginPath();
    ctx.moveTo(-26, -6);
    ctx.lineTo(14, -6);
    ctx.lineTo(26, 0);
    ctx.lineTo(14, 6);
    ctx.lineTo(-26, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(-34, -6, 10, 12);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-knife.width, 0);
  ctx.lineTo(-knife.width - 26, 0);
  ctx.stroke();
  ctx.restore();
}

export function spawnCarvingKnife(kind, x, y) {
  return kind === 'knife-throw' ? createThrownKnife(x, y) : createFallingKnife(x);
}
