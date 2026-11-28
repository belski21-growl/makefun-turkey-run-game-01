// Pardon Run v2 — farmer SEARCH mode: when Wattle ducks into a hiding spot
// the farmer stops at the last hiding spot and searches it for a few seconds,
// then gives up confused and the gap opens back up.
import { SEARCH_SECONDS } from './config.js';

export function updateFarmerSearch(world, dt) {
  world.farmerSearchT += dt;
  if (world.farmerSearchT >= SEARCH_SECONDS) {
    world.farmerMode = 'chase';
    world.farmerSearchT = 0;
    world.farmerGap = Math.min(world.farmerGap + 120, 480);
  }
}

export function farmerStartsSearch(world) {
  world.farmerMode = 'search';
  world.farmerSearchT = 0;
}

export function farmerIsSearching(world) {
  return world.farmerMode === 'search';
}
