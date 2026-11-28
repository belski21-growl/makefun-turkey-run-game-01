// Pardon Run v2 — obstacle update: scroll hazards left, animate them,
// detect hits and near-misses, and drop them once they pass the screen.
import { GROUND_Y } from './config.js';
import { updateOvenHazard } from './oven-hazard.js';
import { updateCarvingKnife } from './carving-knife.js';
import { updateRollingPin } from './rolling-pin.js';
import { updateHayBale } from './hay-bale.js';
import { applyObstacleHit, turkeyHitsObstacle } from './collision-check.js';
import { registerNearMiss } from './near-miss-combo.js';

export function updateObstacles(world, dt) {
  const scrollPx = world.speedMps * 55;
  for (const o of world.obstacles) {
    if (o.kind === 'oven') updateOvenHazard(o, dt);
    else if (o.kind === 'knife-fall' || o.kind === 'knife-throw') updateCarvingKnife(o, dt);
    else if (o.kind === 'pin') updateRollingPin(o, dt, scrollPx);
    else if (o.kind === 'hay-bale') updateHayBale(o, dt);
    if (o.kind !== 'knife-throw' && o.kind !== 'pin') o.x -= scrollPx * dt;
    if (o.kind === 'knife-throw') o.x -= scrollPx * dt * 0.4;
    if (!o.passed && o.x + o.width < world.turkey.x - 26) {
      o.passed = true;
      if (!o.hit && !world.turkey.hidden && world.turkey.y < GROUND_Y - 30) {
        registerNearMiss(world);
      }
    }
    if (!o.hit && turkeyHitsObstacle(world, o)) applyObstacleHit(world, o);
    if (world.screen !== 'play') break;
  }
  world.obstacles = world.obstacles.filter((o) => {
    if (o.kind === 'knife-fall' && o.stuck && o.stuckT > 1.6) return false;
    return o.x + o.width > -80;
  });
}
