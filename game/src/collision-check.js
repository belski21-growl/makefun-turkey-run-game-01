// Pardon Run v2 — collision checks: turkey vs obstacles and pickups.
// A jump clears any obstacle whose top is below Wattle's feet; mud only
// slows, everything else costs a life (or the gravy shield absorbs it).
import { GROUND_Y } from './config.js';
import { resetNearMissCombo } from './near-miss-combo.js';
import { showMessage } from './game-state.js';

export function turkeyHitsObstacle(world, o) {
  const t = world.turkey;
  if (t.hidden || t.invulnT > 0) return false;
  const tLeft = t.x - 26;
  const tRight = t.x + 26;
  const oLeft = o.x;
  const oRight = o.x + o.width;
  if (tRight < oLeft + 6 || tLeft > oRight - 6) return false;
  // Vertical overlap against the obstacle's REAL span: a falling knife high
  // in the air cannot hit Wattle, a thrown knife flies at body height.
  const oTop = o.y !== undefined ? o.y : GROUND_Y - o.height;
  const oBottom = oTop + o.height;
  const tTop = t.y - 72;
  const tBottom = t.y;
  if (tBottom <= oTop + 2 || tTop >= oBottom - 2) return false;
  return true;
}

export function applyObstacleHit(world, o) {
  o.hit = true;
  if (o.kind === 'mud') {
    world.speedMps = Math.max(4, world.speedMps - 1.5);
    world.farmerGap = Math.max(40, world.farmerGap - 20);
    showMessage(world, 'MUD! Slowed down!', '#c9a06a');
    return;
  }
  if (world.shield) {
    world.shield = false;
    world.shieldT = 0;
    world.turkey.invulnT = 1.2;
    showMessage(world, 'GRAVY SHIELD saved you!', '#ffd65a');
    return;
  }
  world.lives -= 1;
  world.turkey.invulnT = 1.4;
  world.shakeT = 0.3;
  resetNearMissCombo(world);
  world.farmerGap = Math.max(40, world.farmerGap - 40);
  if (world.lives <= 0) {
    world.lives = 0;
    world.screen = 'caught';
  } else {
    showMessage(world, 'OUCH! ' + world.lives + ' lives left', '#ff6b4a');
  }
}

export function turkeyTakesPickup(world, p) {
  const t = world.turkey;
  if (t.hidden) return false;
  const dx = Math.abs(p.x + p.width / 2 - t.x);
  const dy = Math.abs(p.y + p.height / 2 - (t.y - 36));
  return dx < 52 && dy < 62;
}
