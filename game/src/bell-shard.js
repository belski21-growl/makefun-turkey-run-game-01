// Pardon Run — bell shard pickup: a glowing shard of the Pardon Bell. Collect
// 3 and the bell rings a bonus of +500 before the finish.
import { PARDON_RUN_CONFIG } from './config.js';

export function createBellShardPickup(x, y) {
  return { kind: 'shard', x, y, width: 30, height: 36, taken: false };
}

export function drawBellShardPickup(ctx, shard, time) {
  const bob = Math.sin(time * 4 + shard.x * 0.03) * 5;
  const glow = 0.6 + 0.4 * Math.sin(time * 5);
  ctx.save();
  ctx.translate(shard.x, shard.y + bob);
  ctx.fillStyle = `rgba(255, 214, 90, ${glow})`;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(12, 2);
  ctx.lineTo(6, 16);
  ctx.lineTo(-6, 16);
  ctx.lineTo(-12, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.arc(0, 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function applyBellShardPickup(state) {
  state.shards += 1;
  if (state.shards >= PARDON_RUN_CONFIG.bellShardsNeeded) {
    state.shards = 0;
    state.score += 500;
    return true;
  }
  return false;
}
