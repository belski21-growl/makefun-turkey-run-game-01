// Pardon Run v2 — difficulty ramp: speed and spawn density rise one step
// per zone, so the Moonrise Gate is the fastest, densest stretch of the run.
import { baseSpeedFor, spawnIntervalFor, zoneIndexFor } from './config.js';

export function updateDifficultyZones(world) {
  world.zoneIndex = zoneIndexFor(world.distanceM);
  world.speedMps = baseSpeedFor(world.distanceM);
}

export function currentSpawnInterval(world) {
  return spawnIntervalFor(world.distanceM);
}

export function difficultyLabel(world) {
  return ['EASY', 'STEADY', 'BUSY', 'FRANTIC', 'MOONLIT'][world.zoneIndex];
}
