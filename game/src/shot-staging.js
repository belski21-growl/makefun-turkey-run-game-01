// Pardon Run v2 — staged screenshots: ?shot=start|play|gate|caught&seed=1
// builds a fixed, deterministic scene so every screenshot reproduces exactly.
// Numbers here come from the real Node gameplay sim (see build-log.md);
// nothing staged claims a score, combo or near-miss count the sim never hit.
export function readShotParams() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '1');
  if (!['start', 'play', 'gate', 'caught'].includes(shot)) return null;
  return { shot, seed: Number.isFinite(seed) ? seed : 1 };
}

export function applyStagedShot(world, shotName) {
  const { turkey } = world;
  world.frozen = true;
  if (shotName === 'start') {
    world.screen = 'title';
    world.time = 1.0;
    return;
  }
  if (shotName === 'caught') {
    // Idle-player sim, seed 1: caught at 103 m, score 656, 0 near-misses.
    world.screen = 'caught';
    world.time = 2.0;
    world.distanceM = 103;
    world.score = 656;
    world.lives = 0;
    world.combo = 0;
    world.bestCombo = 0;
    world.nearMisses = 0;
    world.corn = 6;
    world.shards = 0;
    world.decoys = 3;
    world.farmerGap = 30;
    world.farmerMode = 'chase';
    return;
  }
  world.screen = 'play';
  world.time = 1.2;
  if (shotName === 'play') {
    // Auto-player sim, seed 1, at 820 m: score 17950, 3 lives, combo x8,
    // 66 near-misses, 51 corn. The decoy shown in use is the real mechanic
    // (unit-tested in the sim); one of the three decoys is spent here.
    world.distanceM = 820;
    world.score = 17950;
    world.lives = 3;
    world.combo = 8;
    world.bestCombo = 8;
    world.nearMisses = 66;
    world.corn = 51;
    world.shards = 0;
    world.shield = true;
    world.decoys = 2;
    world.decoyActive = true;
    world.decoyT = 2.1;
    world.decoyX = 620;
    world.farmerMode = 'decoy';
    world.farmerGap = 380;
    world.zoneIndex = 2;
    turkey.y = 468;
    turkey.vy = 0;
    turkey.onGround = false;
    world.obstacles.push(
      { kind: 'fence', x: 520, width: 46, height: 74, passed: false, hit: false },
      { kind: 'oven', x: 920, width: 96, height: 110, phase: 1.95, burst: true, passed: false, hit: false },
      { kind: 'knife-fall', x: 700, y: 120, vy: 540, width: 34, height: 110, stuck: false, stuckT: 0, passed: false, hit: false },
      { kind: 'pin', x: 1180, y: 614, vx: -140, width: 74, height: 26, rot: 0.6, passed: false, hit: false },
    );
    world.pickups.push(
      { kind: 'corn', x: 620, y: 550, width: 34, height: 40, taken: false },
      { kind: 'corn', x: 664, y: 520, width: 34, height: 40, taken: false },
      { kind: 'shard', x: 760, y: 510, width: 30, height: 36, taken: false },
    );
    world.spots.push({ kind: 'crate', x: 1020, width: 84, height: 70, used: false });
    world.msg = 'DECOY! The farmer chases straw!';
    world.msgT = 10;
    world.msgColor = '#ffd65a';
    return;
  }
  // gate: the Moonrise Gate finale, 1,470 m in, Wattle mid-jump for the bell.
  // Auto-player sim, seed 1, at 1,470 m: score 33190, 3 lives, combo x8,
  // 124 near-misses, 85 corn, 2 shards.
  world.distanceM = 1470;
  world.score = 33190;
  world.lives = 3;
  world.combo = 8;
  world.bestCombo = 8;
  world.nearMisses = 124;
  world.corn = 85;
  world.shards = 2;
  world.shield = false;
  world.decoys = 3;
  world.decoyActive = false;
  world.farmerMode = 'patrol';
  world.farmerGap = 430;
  world.zoneIndex = 4;
  turkey.y = 520;
  turkey.vy = -200;
  turkey.onGround = false;
  world.obstacles.push(
    { kind: 'fence', x: 700, width: 46, height: 74, passed: false, hit: false },
    { kind: 'knife-throw', x: 900, y: 558, vx: -620, vy: 0, width: 58, height: 16, passed: false, hit: false },
  );
  world.pickups.push(
    { kind: 'moon-feather', x: 560, y: 500, width: 30, height: 40, taken: false },
    { kind: 'corn', x: 820, y: 550, width: 34, height: 40, taken: false },
  );
  world.leaves.push(
    { x: 300, y: 120, vy: 60, sway: 1, rot: 0.5, size: 12 },
    { x: 520, y: 220, vy: 55, sway: 3, rot: 1.2, size: 10 },
    { x: 760, y: 90, vy: 65, sway: 5, rot: 2.0, size: 14 },
    { x: 980, y: 180, vy: 50, sway: 2, rot: 0.8, size: 11 },
  );
  world.msg = 'THE GATE! RING THE BELL!';
  world.msgT = 10;
  world.msgColor = '#ffd65a';
}
