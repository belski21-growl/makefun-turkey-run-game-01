// Pardon Run v2 — one game tick. Pure logic: no DOM here, so the same step
// runs in the browser loop and in the Node gameplay sim.
import { TOTAL_DISTANCE_M } from './config.js';
import { resetRun, showMessage } from './game-state.js';
import { updateTurkeyPlayer } from './turkey-player.js';
import { updateFarmerAi } from './farmer-ai.js';
import { dropDecoyTurkey } from './decoy-turkey.js';
import { tryHideTurkey, spawnHidingSpot, updateHidingSpots } from './hiding-spot.js';
import { spawnObstacle } from './obstacle-spawner.js';
import { updateObstacles } from './obstacle-update.js';
import { spawnPickup, updatePickups } from './pickup-spawner.js';
import { collectCornPickup } from './corn-pickup.js';
import { collectFeatherPickup } from './feather-pickup.js';
import { collectGravyShieldPickup, updateGravyShield } from './gravy-shield.js';
import { collectBellShardPickup } from './bell-shard.js';
import { collectMoonFeatherPickup } from './moon-feather.js';
import { turkeyTakesPickup } from './collision-check.js';
import { addDistanceScore } from './score-system.js';
import { updateDifficultyZones, currentSpawnInterval } from './difficulty-zones.js';
import { spawnLeaves, updateLeaves } from './leaves-falling.js';
import { updateBackgroundMusic } from './background-music.js';
import {
  playJumpSound, playPickupSound, playHitSound, playBellSound,
  playCaughtSound, playDecoySound, playKnifeWhooshSound,
} from './synthesized-sound.js';

export function stepGame(world, input, dt) {
  world.time += dt;
  if (world.msgT > 0) world.msgT -= dt;
  if (world.shakeT > 0) world.shakeT -= dt;

  // Staged screenshot scenes are frozen: the frame the maker staged is the
  // frame the screenshot shows, with no drift, hits or message changes.
  if (world.frozen) {
    if (input.start && world.screen === 'title') { world.frozen = false; resetRun(world); }
    if (input.restart && (world.screen === 'escaped' || world.screen === 'caught')) {
      world.frozen = false;
      resetRun(world);
    }
    return;
  }

  if (world.screen === 'title') {
    if (input.start || input.jump) resetRun(world);
    return;
  }
  if (world.screen === 'escaped' || world.screen === 'caught') {
    if (input.restart) resetRun(world);
    return;
  }

  updateDifficultyZones(world);
  const wasAirborne = !world.turkey.onGround;
  updateTurkeyPlayer(world, input, dt);
  if (input.jump && !wasAirborne && world.turkey.onGround === false) playJumpSound();
  if (input.hide) tryHideTurkey(world);
  if (input.decoy && dropDecoyTurkey(world)) playDecoySound();
  updateFarmerAi(world, dt);
  updateGravyShield(world, dt);

  world.distanceM += world.speedMps * dt;
  addDistanceScore(world, dt);

  world.spawnT -= dt;
  if (world.spawnT <= 0) {
    spawnObstacle(world);
    world.spawnT = currentSpawnInterval(world);
  }
  world.pickupT -= dt;
  if (world.pickupT <= 0) {
    spawnPickup(world);
    world.pickupT = 2.4;
  }
  world.spotT -= dt;
  if (world.spotT <= 0) {
    spawnHidingSpot(world);
    world.spotT = 6.5;
  }

  const livesBefore = world.lives;
  updateObstacles(world, dt);
  if (world.lives < livesBefore) playHitSound();
  updatePickups(world, dt);
  updateHidingSpots(world, world.speedMps * 55, dt);
  for (const p of world.pickups) {
    if (!p.taken && turkeyTakesPickup(world, p)) {
      p.taken = true;
      if (p.kind === 'corn') collectCornPickup(world);
      else if (p.kind === 'feather') collectFeatherPickup(world);
      else if (p.kind === 'shield') collectGravyShieldPickup(world);
      else if (p.kind === 'shard') collectBellShardPickup(world);
      else collectMoonFeatherPickup(world);
      playPickupSound();
    }
  }
  for (const o of world.obstacles) {
    if (o.kind === 'knife-throw' && !o.warned && o.x < 900) {
      o.warned = true;
      playKnifeWhooshSound();
    }
  }
  spawnLeaves(world, dt);
  updateLeaves(world, dt);
  updateBackgroundMusic(world, dt);

  if (world.distanceM >= TOTAL_DISTANCE_M) {
    world.distanceM = TOTAL_DISTANCE_M;
    world.screen = 'escaped';
    world.bellRung = true;
    showMessage(world, 'ESCAPED!', '#ffd65a');
    playBellSound();
  }
  if (world.screen === 'caught') playCaughtSound();
}
