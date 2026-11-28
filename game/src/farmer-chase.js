// Pardon Run v2 — farmer CHASE mode: the farmer closes the gap behind Wattle.
// If the gap hits zero, Wattle is caught. Near-misses and corn push him back.
import { FARMER_CATCH_GAP_PX } from './config.js';

export function updateFarmerChase(world, dt) {
  if (world.turkey.hidden) return;
  if (world.decoyActive) return;
  const closeRate = 5 + world.zoneIndex * 0.9;
  world.farmerGap -= closeRate * dt;
  if (world.farmerGap > 520) {
    world.farmerMode = 'patrol';
    world.farmerPatrolT = 0;
    return;
  }
  if (world.farmerGap <= FARMER_CATCH_GAP_PX) {
    world.farmerGap = FARMER_CATCH_GAP_PX;
    world.screen = 'caught';
  }
}

export function farmerChaseGap(world) {
  return Math.max(0, Math.round(world.farmerGap));
}
