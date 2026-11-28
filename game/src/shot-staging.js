// Pardon Run — staged screenshots: ?shot=start|play|chase|end&seed=1 builds a
// fixed, deterministic scene so every screenshot reproduces exactly.
export function readShotParams() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '1');
  if (!['start', 'play', 'chase', 'end'].includes(shot)) return null;
  return { shot, seed: Number.isFinite(seed) ? seed : 1 };
}

export function applyStagedShot(world, shotName) {
  const { state, turkey } = world;
  if (shotName === 'start') {
    state.screen = 'title';
    state.time = 1.0;
    return;
  }
  if (shotName === 'end') {
    state.screen = 'escaped';
    state.time = 2.0;
    state.distanceM = 1200;
    state.score = 4820;
    state.lives = 2;
    state.combo = 0;
    state.bestCombo = 8;
    state.nearMisses = 14;
    state.cornCollected = 23;
    state.shards = 0;
    state.bellRung = true;
    return;
  }
  state.screen = 'play';
  state.time = 1.2;
  if (shotName === 'play') {
    state.distanceM = 450;
    state.score = 1240;
    state.lives = 3;
    state.combo = 3;
    state.bestCombo = 3;
    state.shards = 1;
    state.shield = true;
    state.farmerGapPx = 240;
    state.farmerMode = 'chase';
    turkey.y = 468;
    turkey.vy = 0;
    turkey.onGround = false;
    world.obstacles.push(
      { kind: 'fence', x: 520, width: 46, height: 74, passed: false, hit: false },
      { kind: 'oven', x: 920, width: 96, height: 96, phase: 1.95, burst: true, passed: false, hit: false },
      { kind: 'knife-fall', x: 640, y: 140, vy: 520, width: 22, height: 64, passed: false, hit: false },
      { kind: 'mud', x: 1150, width: 120, height: 18, passed: false, hit: false },
    );
    world.pickups.push(
      { kind: 'corn', x: 620, y: 520, width: 34, height: 40, taken: false },
      { kind: 'corn', x: 660, y: 500, width: 34, height: 40, taken: false },
      { kind: 'feather', x: 1190, y: 480, width: 30, height: 40, taken: false },
    );
    world.hidingSpots.push({ kind: 'hay', x: 1000, width: 84, height: 70, used: false });
    world.prompt.show('JUMP THE FENCE!', 10, '#ffd65a');
  }
  if (shotName === 'chase') {
    state.distanceM = 820;
    state.score = 2310;
    state.lives = 2;
    state.combo = 6;
    state.bestCombo = 6;
    state.shards = 2;
    state.shield = false;
    state.farmerGapPx = 92;
    state.farmerMode = 'chase';
    turkey.y = 580;
    turkey.onGround = true;
    world.obstacles.push(
      { kind: 'knife-throw', x: 640, y: 520, vx: -620, vy: 60, width: 56, height: 14, passed: false, hit: false },
      { kind: 'fence', x: 980, width: 46, height: 74, passed: false, hit: false },
      { kind: 'pin', x: 1120, vx: -330, y: 567, width: 74, height: 26, passed: false, hit: false },
    );
    world.pickups.push(
      { kind: 'corn', x: 520, y: 520, width: 34, height: 40, taken: false },
      { kind: 'shard', x: 760, y: 470, width: 30, height: 36, taken: false },
    );
    world.hidingSpots.push({ kind: 'pumpkin', x: 1180, width: 84, height: 70, used: false });
    world.prompt.show('SO CLOSE! COMBO x6', 10, '#ff5a1f');
  }
}
