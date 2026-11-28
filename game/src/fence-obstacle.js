// Pardon Run — fence obstacle: a farm fence Wattle must jump. Low, honest,
// the first thing the player learns to clear.
export function createFenceObstacle(x) {
  return { kind: 'fence', x, width: 46, height: 74, passed: false, hit: false };
}

export function drawFenceObstacle(ctx, obstacle, groundY) {
  const x = obstacle.x;
  ctx.save();
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(x - 20, groundY - 74, 8, 74);
  ctx.fillRect(x + 12, groundY - 74, 8, 74);
  ctx.fillStyle = '#9a6b35';
  ctx.fillRect(x - 26, groundY - 66, 52, 9);
  ctx.fillRect(x - 26, groundY - 40, 52, 9);
  ctx.fillStyle = '#c98a3d';
  ctx.beginPath();
  ctx.arc(x - 16, groundY - 74, 5, 0, Math.PI * 2);
  ctx.arc(x + 16, groundY - 74, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function fenceObstacleHitbox(obstacle, groundY) {
  return { x: obstacle.x - 22, y: groundY - 74, w: 44, h: 74 };
}
