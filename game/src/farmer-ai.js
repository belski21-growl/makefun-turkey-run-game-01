// Pardon Run v2 — farmer AI coordinator: picks chase / search / patrol /
// decoy each tick. The farmer chases by default, searches the last hiding
// spot when Wattle ducks away, patrols a corner when far behind, and runs
// after a straw decoy turkey while one is on the ground.
import { updateFarmerChase } from './farmer-chase.js';
import { updateFarmerSearch } from './farmer-search.js';
import { updateFarmerPatrol } from './farmer-patrol.js';

export function updateFarmerAi(world, dt) {
  if (world.decoyActive) {
    world.decoyT -= dt;
    world.farmerGap = Math.min(world.farmerGap + 62 * dt, 520);
    if (world.decoyT <= 0) {
      world.decoyActive = false;
      world.farmerMode = 'chase';
    }
    return;
  }
  if (world.farmerMode === 'search') updateFarmerSearch(world, dt);
  else if (world.farmerMode === 'patrol') updateFarmerPatrol(world, dt);
  else updateFarmerChase(world, dt);
}

export function farmerScreenX(world) {
  return world.turkey.x - world.farmerGap;
}
