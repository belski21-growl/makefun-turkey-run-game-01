// Pardon Run v2 — pickup spawner: corn arcs, feathers, shields, bell shards
// and (past 1,200 m) moon feathers, spaced so the player chooses a line.
import { GROUND_Y } from './config.js';
import { makeCornPickup } from './corn-pickup.js';
import { makeFeatherPickup } from './feather-pickup.js';
import { makeGravyShieldPickup } from './gravy-shield.js';
import { makeBellShardPickup } from './bell-shard.js';
import { makeMoonFeatherPickup } from './moon-feather.js';
import { seededPick } from './seeded-random.js';

const TABLE = ['corn', 'corn', 'corn', 'feather', 'shield', 'shard', 'moon-feather'];

export function spawnPickup(world) {
  let kind = seededPick(world.rng, TABLE);
  if (kind === 'moon-feather' && world.distanceM < 1200) kind = 'corn';
  const x = 1280 + 40;
  if (kind === 'corn') {
    world.pickups.push(makeCornPickup(x, GROUND_Y - 90));
    world.pickups.push(makeCornPickup(x + 44, GROUND_Y - 120));
    world.pickups.push(makeCornPickup(x + 88, GROUND_Y - 90));
  } else if (kind === 'feather') {
    world.pickups.push(makeFeatherPickup(x, GROUND_Y - 130));
  } else if (kind === 'shield') {
    world.pickups.push(makeGravyShieldPickup(x, GROUND_Y - 110));
  } else if (kind === 'shard') {
    world.pickups.push(makeBellShardPickup(x, GROUND_Y - 130));
  } else {
    world.pickups.push(makeMoonFeatherPickup(x, GROUND_Y - 130));
  }
}

export function updatePickups(world, dt) {
  const scrollPx = world.speedMps * 55;
  for (const p of world.pickups) p.x -= scrollPx * dt;
  world.pickups = world.pickups.filter((p) => p.x + p.width > -40 && !p.taken);
}
