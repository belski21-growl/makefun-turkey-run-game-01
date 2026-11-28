// Pardon Run v2 — the single world object every system reads and writes.
// No DOM access here: this file also runs under Node for the gameplay sim.
import { createSeededRandom } from './seeded-random.js';
import { FARMER_START_GAP_PX, GROUND_Y, MAX_DECOYS, MAX_LIVES, TURKEY_X } from './config.js';

export function createWorld(seed) {
  return {
    seed,
    rng: createSeededRandom(seed),
    screen: 'title',
    time: 0,
    distanceM: 0,
    score: 0,
    lives: MAX_LIVES,
    combo: 0,
    bestCombo: 0,
    nearMisses: 0,
    corn: 0,
    shards: 0,
    shield: false,
    shieldT: 0,
    decoys: MAX_DECOYS,
    decoyActive: false,
    decoyT: 0,
    decoyX: 0,
    farmerGap: FARMER_START_GAP_PX,
    farmerMode: 'chase',
    farmerSearchT: 0,
    farmerPatrolT: 0,
    farmerCornerT: 0,
    turkey: {
      x: TURKEY_X, y: GROUND_Y, vy: 0, onGround: true,
      hidden: false, hideT: 0, invulnT: 0, runPhase: 0,
    },
    obstacles: [],
    pickups: [],
    spots: [],
    leaves: [],
    spawnT: 1.2,
    pickupT: 0.8,
    spotT: 2.5,
    speedMps: 7,
    zoneIndex: 0,
    msg: '',
    msgT: 0,
    msgColor: '#ffd65a',
    bellRung: false,
    muted: false,
    shakeT: 0,
  };
}

export function resetRun(world) {
  const fresh = createWorld(world.seed);
  fresh.screen = 'play';
  for (const key of Object.keys(fresh)) world[key] = fresh[key];
}

export function showMessage(world, text, color) {
  world.msg = text;
  world.msgT = 2.2;
  world.msgColor = color || '#ffd65a';
}
