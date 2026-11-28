// Pardon Run v2 — obstacle spawner: picks which hazard appears next based
// on the zone Wattle is running through. Later zones add knives and ovens.
import { makeFenceObstacle } from './fence-obstacle.js';
import { makeOvenHazard } from './oven-hazard.js';
import { makeFallingKnife, makeThrownKnife } from './carving-knife.js';
import { makeMudPuddle } from './mud-puddle.js';
import { makeRollingPin } from './rolling-pin.js';
import { makeHayBale } from './hay-bale.js';
import { seededPick } from './seeded-random.js';

const TABLE = [
  ['fence', 'mud', 'hay-bale'],
  ['fence', 'hay-bale', 'knife-fall', 'pin'],
  ['oven', 'knife-throw', 'knife-fall', 'pin'],
  ['fence', 'mud', 'hay-bale', 'knife-fall'],
  ['fence', 'knife-throw', 'mud', 'oven'],
];

export function spawnObstacle(world) {
  const kinds = TABLE[world.zoneIndex] || TABLE[0];
  let kind = seededPick(world.rng, kinds);
  const x = 1280 + 40;
  // Fast hazards (thrown knife, rolling pin) outrun the scroll and would
  // catch the obstacle ahead of them, landing on Wattle mid-jump. They only
  // spawn when the lane ahead is clear enough that they arrive alone.
  if (kind === 'knife-throw' && world.obstacles.some((o) => o.x > 800)) kind = 'fence';
  if (kind === 'pin' && world.obstacles.some((o) => o.x > 1150)) kind = 'fence';
  if (kind === 'fence') world.obstacles.push(makeFenceObstacle(x));
  else if (kind === 'oven') world.obstacles.push(makeOvenHazard(x));
  else if (kind === 'knife-fall') world.obstacles.push(makeFallingKnife(x + 120));
  else if (kind === 'knife-throw') world.obstacles.push(makeThrownKnife(x + 160));
  else if (kind === 'mud') world.obstacles.push(makeMudPuddle(x));
  else if (kind === 'pin') world.obstacles.push(makeRollingPin(x));
  else world.obstacles.push(makeHayBale(x));
}
