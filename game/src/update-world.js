// Pardon Run — update world: one tick of the run. Distance, spawns, obstacle
// motion, farmer AI switching, hiding, collisions, pickups, win and lose.
import { PARDON_RUN_CONFIG } from './config.js';
import { updateTurkeyPlayer, stumbleTurkeyPlayer } from './turkey-player.js';
import { updateFarmerChase } from './farmer-chase.js';
import { updateFarmerSearch, startFarmerSearch } from './farmer-search.js';
import { updateFarmerPatrol } from './farmer-patrol.js';
import { updateOvenHazard, ovenHazardHitbox } from './oven-hazard.js';
import { updateCarvingKnife } from './carving-knife.js';
import { updateRollingPin } from './rolling-pin.js';
import { turkeyInMudPuddle } from './mud-puddle.js';
import { fenceObstacleHitbox } from './fence-obstacle.js';
import { spawnObstacleForZone, nextSpawnGapPx } from './obstacle-spawner.js';
import { boxesOverlap, turkeyHitbox, circleHitsTurkey } from './collision.js';
import { createHidingSpot, turkeyInsideHidingSpot } from './hiding-spot.js';
import { createCornPickup, cornPickupScore } from './corn-pickup.js';
import { createFeatherPickup, applyFeatherPickup } from './feather-pickup.js';
import { createGravyShieldPickup, applyGravyShieldPickup, consumeGravyShield } from './gravy-shield.js';
import { createBellShardPickup, applyBellShardPickup } from './bell-shard.js';
import { registerNearMiss, resetNearMissCombo, updateNearMissCombo } from './near-miss-combo.js';
import { addDistanceScore, addCornScore, addEscapeBonus } from './score.js';
import { updateDifficultyZones } from './difficulty-zones.js';

function obstacleHitbox(obstacle, groundY) {
  switch (obstacle.kind) {
    case 'fence':
      return fenceObstacleHitbox(obstacle, groundY);
    case 'oven':
      return ovenHazardHitbox(obstacle, groundY);
    case 'knife-fall':
      return { x: obstacle.x - 11, y: obstacle.y - 30, w: 22, h: 64 };
    case 'knife-throw':
      return { x: obstacle.x - 28, y: obstacle.y - 7, w: 56, h: 14 };
    case 'pin':
      return { x: obstacle.x - 37, y: groundY - 26, w: 74, h: 26 };
    default:
      return null;
  }
}

function nearMissGap(obstacle, turkey, groundY) {
  switch (obstacle.kind) {
    case 'fence':
      return (groundY - 74) - turkey.y;
    case 'knife-fall':
      return Math.abs(obstacle.x - turkey.x);
    case 'knife-throw':
      return Math.abs(obstacle.y - (turkey.y - 30));
    case 'oven':
      return obstacle.burst ? 30 : 999;
    case 'pin':
      return (groundY - 26) - turkey.y;
    default:
      return 999;
  }
}

export function updateWorld(world, dt) {
  const { state, turkey } = world;
  state.time += dt;
  updateDifficultyZones(state, dt);
  updateNearMissCombo(state, dt);
  world.prompt.update(dt);
  world.particles.update(dt);

  const inMud = world.obstacles.some((o) => o.kind === 'mud' && turkeyInMudPuddle(turkey, o));
  const speedFactor = turkey.hiding ? 0 : inMud ? 0.55 : 1;
  const speed = state.speedPx * speedFactor;
  world.scrollX += speed * dt;
  const metres = speed * PARDON_RUN_CONFIG.metersPerPixel * dt;
  state.distanceM += metres;
  addDistanceScore(state, metres);

  updateTurkeyPlayer(turkey, dt, state);

  // Footstep sounds while running on the ground.
  world.stepTimer -= dt;
  if (turkey.onGround && !turkey.hiding && world.stepTimer <= 0) {
    world.sound.playStep();
    world.stepTimer = 0.34;
  }

  // Spawning.
  world.spawnAccumulator += speed * dt;
  if (world.spawnAccumulator > nextSpawnGapPx(state.distanceM, world.rng)) {
    world.obstacles.push(spawnObstacleForZone(state.distanceM, 1400, world.rng));
    world.spawnAccumulator = 0;
  }
  world.pickupAccumulator += speed * dt;
  if (world.pickupAccumulator > 700 + world.rng() * 500) {
    const roll = world.rng();
    const px = 1400;
    if (roll < 0.62) {
      world.pickups.push(createCornPickup(px, 520));
      world.pickups.push(createCornPickup(px + 44, 500));
    } else if (roll < 0.76) world.pickups.push(createFeatherPickup(px, 500));
    else if (roll < 0.88) world.pickups.push(createGravyShieldPickup(px, 510));
    else world.pickups.push(createBellShardPickup(px, 470));
    world.pickupAccumulator = 0;
  }
  world.hidingAccumulator += speed * dt;
  if (world.hidingAccumulator > 2400 + world.rng() * 1200) {
    const kinds = ['hay', 'pumpkin', 'crate'];
    world.hidingSpots.push(createHidingSpot(kinds[Math.floor(world.rng() * 3)], 1400));
    world.hidingAccumulator = 0;
  }

  // Move entities.
  for (const o of world.obstacles) {
    if (o.kind === 'knife-fall' || o.kind === 'knife-throw') updateCarvingKnife(o, dt);
    else if (o.kind === 'oven') updateOvenHazard(o, dt, state.time);
    else if (o.kind === 'pin') updateRollingPin(o, dt, PARDON_RUN_CONFIG.groundY);
    else o.x -= speed * dt;
    if (o.kind === 'knife-fall' && o.y > 900) o.gone = true;
    if (o.kind === 'knife-throw' && o.x < -120) o.gone = true;
    if (o.x < -160) o.gone = true;
  }
  for (const p of world.pickups) p.x -= speed * dt;
  for (const s of world.hidingSpots) s.x -= speed * dt;
  world.obstacles = world.obstacles.filter((o) => !o.gone);
  world.pickups = world.pickups.filter((p) => !p.taken && p.x > -80);
  world.hidingSpots = world.hidingSpots.filter((s) => s.x > -120);

  // Farmer AI.
  if (turkey.hiding && state.hidingSpot) {
    updateFarmerSearch(state, dt, world.hidingSpots);
    if (state.farmerGapPx <= 100) {
      endCaught(world, 'Found hiding in the ' + state.hidingSpot.kind + '! The farmer grabs Wattle.');
      return;
    }
    if (state.farmerMode === 'patrol') {
      turkey.hiding = false;
      state.hidden = false;
      state.hidingSpot = null;
      world.prompt.show('HE GAVE UP — RUN!', 1.4, '#ffd65a');
    }
  } else if (state.farmerGapPx < 300) {
    updateFarmerChase(state, dt, turkey);
  } else {
    updateFarmerPatrol(state, dt);
  }
  if (!turkey.hiding && turkey.onGround && !inMud && turkey.stumbleTimer <= 0) {
    state.farmerGapPx += 18 * dt;
  }
  if (state.farmerGapPx <= PARDON_RUN_CONFIG.farmerCatchGapPx) {
    endCaught(world, 'The farmer caught Wattle before the bell.');
    return;
  }

  // Obstacle collisions and near-misses.
  const vulnerable = state.time >= state.invulnerableUntil;
  for (const o of world.obstacles) {
    if (o.hit || o.passed) continue;
    const passedX = o.kind === 'knife-throw' ? o.x < turkey.x - 40 : o.x < turkey.x - 70;
    if (passedX) {
      o.passed = true;
      const gap = nearMissGap(o, turkey, PARDON_RUN_CONFIG.groundY);
      const bonus = registerNearMiss(state, gap);
      if (bonus > 0) {
        state.farmerGapPx += 20;
        world.prompt.show(`NEAR-MISS! +${bonus}  COMBO x${state.combo}`, 1.1, '#ffd65a');
        world.sound.playGobble();
      }
      continue;
    }
    if (turkey.hiding) continue;
    const box = obstacleHitbox(o, PARDON_RUN_CONFIG.groundY);
    if (box && vulnerable && boxesOverlap(turkeyHitbox(turkey), box)) {
      o.hit = true;
      hitTurkey(world);
    }
  }

  // Pickups.
  for (const p of world.pickups) {
    if (p.taken || turkey.hiding) continue;
    if (circleHitsTurkey(p.x, p.y, 30, turkey)) {
      p.taken = true;
      world.sound.playPickup();
      world.particles.burst(p.x, p.y, 'spark', 10);
      if (p.kind === 'corn') addCornScore(state);
      else if (p.kind === 'feather') applyFeatherPickup(state);
      else if (p.kind === 'shield') applyGravyShieldPickup(state);
      else if (p.kind === 'shard') {
        if (applyBellShardPickup(state)) {
          world.prompt.show('BELL SHARDS COMPLETE! +500', 1.8, '#ffd65a');
          world.sound.playPardonBell();
        }
      }
    }
  }

  // Win: reach the Pardon Bell.
  if (state.distanceM >= PARDON_RUN_CONFIG.totalDistanceM) {
    state.distanceM = PARDON_RUN_CONFIG.totalDistanceM;
    state.screen = 'escaped';
    state.bellRung = true;
    addEscapeBonus(state);
    world.sound.playPardonBell();
    world.particles.burst(640, 300, 'spark', 60);
  }
}

function hitTurkey(world) {
  const { state, turkey } = world;
  if (consumeGravyShield(state)) {
    world.prompt.show('GRAVY SHIELD ABSORBED IT!', 1.4, '#ffd65a');
    world.particles.burst(turkey.x, turkey.y - 30, 'spark', 16);
    state.invulnerableUntil = state.time + 1.2;
    return;
  }
  state.lives -= 1;
  resetNearMissCombo(state);
  stumbleTurkeyPlayer(turkey);
  world.sound.playHurt();
  world.particles.burst(turkey.x, turkey.y - 30, 'feather', 18);
  state.invulnerableUntil = state.time + 1.5;
  if (state.lives <= 0) {
    endCaught(world, 'Wattle ran out of feathers before the bell.');
  }
}

function endCaught(world, reason) {
  world.state.screen = 'caught';
  world.state.endReason = reason;
  world.sound.playHurt();
}
