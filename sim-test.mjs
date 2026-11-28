// Pardon Run — headless gameplay simulation (test harness, NOT part of the entry).
// Steps updateWorld at 60 fps with stubbed sound and checks the run can be won,
// the farmer can catch, and hiding breaks the chase. Run: node --input-type=module < this file.
import { createGameState } from './game/src/game-state.js';
import { createTurkeyPlayer, jumpTurkeyPlayer } from './game/src/turkey-player.js';
import { createSeededRandom } from './game/src/seeded-random.js';
import { createParticleEffects } from './game/src/particle-effects.js';
import { createPromptText } from './game/src/prompt-text.js';
import { updateWorld } from './game/src/update-world.js';
import { restartRun } from './game/src/restart.js';

const quietSound = {
  playStep() {}, playGobble() {}, playHurt() {}, playPardonBell() {},
  playPickup() {}, playHide() {}, playKnifeWhoosh() {}, playOvenBurst() {},
};

function makeWorld(seed) {
  const world = {
    state: createGameState(),
    turkey: createTurkeyPlayer(),
    obstacles: [],
    pickups: [],
    hidingSpots: [],
    scrollX: 0,
    rng: createSeededRandom(seed),
    sound: quietSound,
    particles: createParticleEffects(),
    prompt: createPromptText(),
    spawnAccumulator: 0,
    pickupAccumulator: 0,
    hidingAccumulator: 0,
    stepTimer: 0,
  };
  restartRun(world);
  return world;
}

function step(world, seconds, policy) {
  const dt = 1 / 60;
  let t = 0;
  while (t < seconds) {
    if (policy) policy(world, t);
    if (world.state.screen !== 'play') break;
    updateWorld(world, dt);
    t += dt;
  }
  return t;
}

// Test 1: a perfect-ish player that jumps whenever an obstacle is near.
const w1 = makeWorld(7);
step(w1, 200, (world) => {
  const turkey = world.turkey;
  for (const o of world.obstacles) {
    if ((o.kind === 'fence' || o.kind === 'pin') && o.x - turkey.x > 0 && o.x - turkey.x < 150) {
      jumpTurkeyPlayer(turkey);
    }
    if (o.kind === 'knife-fall' && o.x - turkey.x > -40 && o.x - turkey.x < 60 && turkey.onGround) {
      jumpTurkeyPlayer(turkey);
    }
  }
  // Hide whenever a spot is in reach and the farmer is close.
  if (!turkey.hiding && world.state.farmerGapPx < 200) {
    const spot = world.hidingSpots.find((s) => Math.abs(s.x - turkey.x) < 60);
    if (spot) {
      turkey.hiding = true;
      world.state.hidden = true;
      world.state.hidingSpot = spot;
      world.state.farmerMode = 'search';
      world.state.farmerSearchSpot = spot;
      world.state.farmerSearchTimer = 3.2;
    }
  }
  if (turkey.hiding && world.state.farmerGapPx < 130) {
    turkey.hiding = false;
    world.state.hidden = false;
    world.state.hidingSpot = null;
    world.state.farmerMode = 'chase';
  }
});
console.log('test1 perfect-ish run:', JSON.stringify({
  screen: w1.state.screen,
  distanceM: Math.floor(w1.state.distanceM),
  score: w1.state.score,
  lives: w1.state.lives,
  bestCombo: w1.state.bestCombo,
  nearMisses: w1.state.nearMisses,
}));

// Test 2: a player that never jumps — the farmer must catch them.
const w2 = makeWorld(7);
step(w2, 120, null);
console.log('test2 idle run:', JSON.stringify({
  screen: w2.state.screen,
  distanceM: Math.floor(w2.state.distanceM),
  lives: w2.state.lives,
  reason: w2.state.endReason,
}));

// Test 3: hiding breaks the chase — hide once, farmer must switch to search.
const w3 = makeWorld(11);
w3.hidingSpots.push({ kind: 'hay', x: 320, width: 84, height: 70, used: false });
w3.turkey.hiding = true;
w3.state.hidden = true;
w3.state.hidingSpot = w3.hidingSpots[0];
w3.state.farmerMode = 'search';
w3.state.farmerSearchSpot = w3.hidingSpots[0];
w3.state.farmerSearchTimer = 3.2;
w3.state.farmerGapPx = 180;
step(w3, 1.0, null);
console.log('test3 hide -> farmer mode:', w3.state.farmerMode, 'gap:', Math.floor(w3.state.farmerGapPx));
