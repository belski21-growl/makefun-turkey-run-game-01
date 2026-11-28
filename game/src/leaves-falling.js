// Pardon Run v2 — falling leaves: amber leaves that drift down in the forest
// and moonrise zones, for motion and autumn mood.
import { GAME_WIDTH } from './config.js';

export function spawnLeaves(world, dt) {
  if (world.zoneIndex < 3) return;
  if (world.rng() < dt * 6) {
    world.leaves.push({
      x: world.rng() * GAME_WIDTH,
      y: -10,
      vy: 40 + world.rng() * 40,
      sway: world.rng() * 6,
      rot: world.rng() * 6,
      size: 8 + world.rng() * 8,
    });
  }
}

export function updateLeaves(world, dt) {
  for (const l of world.leaves) {
    l.y += l.vy * dt;
    l.x += Math.sin(world.time * 2 + l.sway) * 22 * dt;
    l.rot += dt * 2;
  }
  world.leaves = world.leaves.filter((l) => l.y < 700);
}

export function drawLeaves(ctx, world) {
  ctx.save();
  for (const l of world.leaves) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.fillStyle = '#e8862e';
    ctx.beginPath();
    ctx.ellipse(0, 0, l.size, l.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
