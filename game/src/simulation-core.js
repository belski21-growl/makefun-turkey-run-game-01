// Pardon Run v3: deterministic 3-lane escape simulation.
// Shared by the Node auto-player (sim.js harness) and the in-browser staged shots.
// No randomness beyond the seeded PRNG below. All numbers produced here are real sim numbers.

export const LANES = [-7, 0, 7];
export const GOAL_M = 3000;
export const SPEED = 8.28; // m/s, 1500 m in ~181 s
export const DT = 1 / 60;
export const OBSTACLE_KINDS = ['fence', 'oven', 'falling-knife', 'thrown-knife', 'mud', 'rolling-pin', 'hay-tumble'];
export const PICKUP_KINDS = ['corn', 'feather', 'gravy-shield', 'bell-shard', 'moon-feather'];
export const ZONES = ['farmyard', 'barn', 'kitchen', 'forest', 'moonrise-gate'];

export function zoneAt(m) {
  return ZONES[Math.min(4, Math.floor(m / 600))];
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Event stream generated deterministically from seed: obstacles and pickups placed by distance.
export function makeCourse(seed) {
  const rnd = mulberry32(seed);
  const obstacles = [];
  const pickups = [];
  for (let m = 80; m < GOAL_M - 40; m += 15 + Math.floor(rnd() * 10)) {
    const lane = Math.floor(rnd() * 3);
    const kind = OBSTACLE_KINDS[Math.floor(rnd() * OBSTACLE_KINDS.length)];
    obstacles.push({ m, lane, kind, passed: false });
    // Breadcrumb pickup trail in one of the other two lanes, guiding the player.
    const trailLane = (lane + 1 + Math.floor(rnd() * 2)) % 3;
    for (let k = 0; k < 3; k++) {
      pickups.push({ m: m + 2 + k * 3, lane: trailLane, kind: 'corn', taken: false });
    }
    if (rnd() < 0.14) {
      pickups.push({ m: m + 8, lane: (lane + 2) % 3, kind: 'feather', taken: false });
    }
    if (rnd() < 0.10) {
      pickups.push({ m: m + 9, lane: (lane + 1) % 3, kind: 'gravy-shield', taken: false });
    }
    if (rnd() < 0.11) {
      pickups.push({ m: m + 7, lane: (lane + 2) % 3, kind: 'bell-shard', taken: false });
    }
    if (m > 1200 && rnd() < 0.05) {
      pickups.push({ m: m + 6, lane: trailLane, kind: 'moon-feather', taken: false });
    }
  }
  return { obstacles, pickups };
}

export function newRun(seed) {
  const course = makeCourse(seed);
  return {
    seed,
    t: 0,
    dist: 0,
    lives: 3,
    score: 0,
    combo: 0,
    bestCombo: 0,
    nearMiss: 0,
    corn: 0,
    shards: 0,
    feathers: 0,
    decoys: 3,
    shield: 0,
    bellAssembled: false,
    bellRung: false,
    farmerMode: 'chase',
    farmerGap: 13, // metres behind the turkey
    farmerTimer: 0,
    lane: 1,
    jumpT: 0,
    slideT: 0,
    invuln: 0,
    decoyT: 0,
    mode: 'running',
    events: [],
    ...course,
  };
}

export function step(run, input, dt = DT) {
  if (run.mode !== 'running') return run;
  run.t += dt;
  run.dist += SPEED * dt;
  if (run.invuln > 0) run.invuln -= dt;
  if (run.jumpT > 0) run.jumpT -= dt;
  if (run.slideT > 0) run.slideT -= dt;

  if (input.left && run.lane > 0) { run.lane -= 1; run.events.push(['lane', run.lane]); }
  if (input.right && run.lane < 2) { run.lane += 1; run.events.push(['lane', run.lane]); }
  if (input.jump && run.jumpT <= 0 && run.slideT <= 0) { run.jumpT = 0.72; run.events.push(['jump']); }
  if (input.slide && run.slideT <= 0 && run.jumpT <= 0) { run.slideT = 0.85; run.events.push(['slide']); }
  if (input.decoy && run.decoys > 0) {
    run.decoys -= 1; run.decoyT = 3.0; run.farmerMode = 'decoy';
    run.events.push(['decoy', run.decoys]);
  }
  if (input.ring && run.bellAssembled && !run.bellRung) {
    run.bellRung = true; run.farmerMode = 'repelled'; run.farmerTimer = 3.0;
    run.events.push(['bell-ring']);
  }
  if (input.hide && run.farmerMode === 'chase' && run.farmerGap < 9) {
    run.farmerMode = 'search'; run.farmerTimer = 3.2; run.events.push(['hide']);
  }

  // Pickups.
  for (const p of run.pickups) {
    if (p.taken || Math.abs(p.m - run.dist) > 1.3 || p.lane !== run.lane) continue;
    p.taken = true;
    if (p.kind === 'corn') { run.corn += 1; run.score += 25; }
    if (p.kind === 'feather') { run.feathers += 1; run.score += 60; }
    if (p.kind === 'moon-feather') { run.feathers += 1; run.score += 120; }
    if (p.kind === 'gravy-shield') { run.shield = 8; run.score += 80; }
    if (p.kind === 'bell-shard') {
      run.shards = Math.min(3, run.shards + 1); run.score += 150;
      if (run.shards >= 3 && !run.bellAssembled) { run.bellAssembled = true; run.events.push(['bell-assembled']); }
    }
  }

  // Obstacles.
  for (const o of run.obstacles) {
    if (o.passed) continue;
    if (o.m - run.dist > 2.0) continue;
    if (o.m - run.dist < -2.0) { o.passed = true; continue; }
    o.passed = true;
    if (o.lane !== run.lane) { run.nearMiss += 1; run.combo = Math.min(8, run.combo + 1); run.bestCombo = Math.max(run.bestCombo, run.combo); run.score += 10 * run.combo; continue; }
    const jumpable = o.kind === 'fence' || o.kind === 'mud' || o.kind === 'hay-tumble' || o.kind === 'rolling-pin';
    const slideable = o.kind === 'oven' || o.kind === 'falling-knife' || o.kind === 'thrown-knife';
    if ((jumpable && run.jumpT > 0) || (slideable && run.slideT > 0)) {
      run.nearMiss += 1; run.combo = Math.min(8, run.combo + 1); run.bestCombo = Math.max(run.bestCombo, run.combo);
      run.score += 20 * run.combo; run.events.push(['dodge', o.kind]);
    } else if (run.shield > 0) {
      run.shield = 0; run.combo = 0; run.events.push(['shield-hit']);
    } else if (run.invuln <= 0) {
      run.lives -= 1; run.combo = 0; run.invuln = 1.2;
      run.events.push(['hit', o.kind, run.lives]);
      if (run.lives <= 0) { run.mode = 'caught'; run.events.push(['caught']); }
    }
  }

  // Farmer AI: chase / decoy / search / repelled.
  if (run.decoyT > 0) { run.decoyT -= dt; run.farmerMode = 'decoy'; if (run.decoyT <= 0) run.farmerMode = 'chase'; }
  if (run.farmerMode === 'search' || run.farmerMode === 'repelled') {
    run.farmerTimer -= dt;
    if (run.farmerTimer <= 0) run.farmerMode = 'chase';
  }
  if (run.farmerMode === 'chase') {
    run.farmerGap -= dt * (input.idle ? 1.15 : 0.115);
  } else if (run.farmerMode === 'decoy') {
    run.farmerGap += dt * 3.2;
  } else if (run.farmerMode === 'search') {
    run.farmerGap += dt * 2.4;
  } else if (run.farmerMode === 'repelled') {
    run.farmerGap += dt * 5.0;
  }
  run.farmerGap = Math.max(2, Math.min(40, run.farmerGap));
  if (run.farmerGap <= 2 && run.invuln <= 0) {
    run.mode = 'caught'; run.events.push(['caught-by-farmer']);
  }

  // Passive score for distance.
  run.score += SPEED * dt * 12; // fractional accumulation; rounded at snapshot/stage time
  if (run.dist >= GOAL_M) {
    run.dist = GOAL_M; run.mode = 'escaped'; run.score += 5000 + run.lives * 500;
    run.events.push(['escaped']);
  }
  return run;
}

// Deterministic auto-player used for the honest simulation and staged numbers.
export function autoInput(run) {
  const input = { left: false, right: false, jump: false, slide: false, decoy: false, ring: false, hide: false, idle: false };
  const next = run.obstacles.filter(o => !o.passed && o.m - run.dist > 0 && o.m - run.dist < 22);
  let danger = null;
  for (const o of next) {
    if (o.lane === run.lane) { danger = o; break; }
  }
  if (danger) {
    const jumpable = ['fence', 'mud', 'hay-tumble', 'rolling-pin'].includes(danger.kind);
    const slideable = ['oven', 'falling-knife', 'thrown-knife'].includes(danger.kind);
    if (jumpable && danger.m - run.dist < 7) input.jump = true;
    else if (slideable && danger.m - run.dist < 7) input.slide = true;
    else {
      // prefer lane with nearest upcoming obstacle furthest away
      const scores = [0, 1, 2].map(l => {
        const near = next.filter(o => o.lane === l).reduce((min, o) => Math.min(min, o.m - run.dist), 99);
        return near + (l === run.lane ? -3 : 0);
      });
      const best = scores.indexOf(Math.max(...scores));
      if (best < run.lane) input.left = true;
      if (best > run.lane) input.right = true;
    }
  }
  if (run.farmerGap < 6 && run.decoys > 0) input.decoy = true;
  if (run.bellAssembled && !run.bellRung && run.farmerGap < 16) input.ring = true;
  return input;
}

export function snapshot(run) {
  return {
    seed: run.seed, t: +run.t.toFixed(1), dist: Math.floor(run.dist), result: run.mode,
    score: Math.round(run.score), lives: run.lives, bestCombo: run.bestCombo, nearMiss: run.nearMiss,
    corn: run.corn, shards: run.shards, bellAssembled: run.bellAssembled, farmerGap: +run.farmerGap.toFixed(1),
  };
}
