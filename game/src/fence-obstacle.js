// Pardon Run v2 — fence obstacle: a farmyard fence Wattle must jump over.
import { GROUND_Y } from './config.js';

export function makeFenceObstacle(x) {
  return { kind: 'fence', x, width: 46, height: 74, passed: false, hit: false };
}

export function drawFenceObstacle(ctx, o) {
  const y = GROUND_Y;
  ctx.save();
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(o.x, y - 74, 8, 74);
  ctx.fillRect(o.x + 38, y - 74, 8, 74);
  ctx.fillStyle = '#a4713f';
  ctx.fillRect(o.x - 4, y - 66, 54, 10);
  ctx.fillRect(o.x - 4, y - 40, 54, 10);
  ctx.fillRect(o.x - 4, y - 14, 54, 10);
  ctx.restore();
}
