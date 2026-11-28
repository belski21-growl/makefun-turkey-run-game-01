// Pardon Run — obstacle spawner: picks the next hazard for the zone ahead.
// Farmyard leans on fences and mud, the barn adds knives, the kitchen adds ovens
// and rolling pins, the forest gate throws everything at once.
import { createFenceObstacle } from './fence-obstacle.js';
import { createOvenHazard } from './oven-hazard.js';
import { createFallingKnife, createThrownKnife } from './carving-knife.js';
import { createMudPuddle } from './mud-puddle.js';
import { createRollingPin } from './rolling-pin.js';
import { zoneIndexForDistance } from './config.js';

const ZONE_TABLES = [
  ['fence', 'fence', 'mud', 'knife-fall', 'fence'],
  ['fence', 'knife-fall', 'knife-throw', 'mud', 'fence'],
  ['oven', 'pin', 'knife-throw', 'oven', 'knife-fall'],
  ['oven', 'pin', 'knife-throw', 'knife-fall', 'fence', 'mud'],
];

export function spawnObstacleForZone(distanceM, x, rng) {
  const table = ZONE_TABLES[zoneIndexForDistance(distanceM)];
  const kind = table[Math.floor(rng() * table.length)];
  switch (kind) {
    case 'fence':
      return createFenceObstacle(x);
    case 'oven':
      return createOvenHazard(x, rng() * 2.6);
    case 'knife-fall':
      return createFallingKnife(x);
    case 'knife-throw':
      return createThrownKnife(x + 260, 480);
    case 'mud':
      return createMudPuddle(x);
    case 'pin':
      return createRollingPin(x);
    default:
      return createFenceObstacle(x);
  }
}

export function nextSpawnGapPx(distanceM, rng) {
  const zone = zoneIndexForDistance(distanceM);
  const base = 560 - zone * 70;
  return base + rng() * 320;
}
