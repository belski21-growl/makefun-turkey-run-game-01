// Staged screenshots. Each shot replays the real simulation to a target distance with the
// auto-player, then freezes that exact frame. Every number shown on screen therefore comes
// from simulation-core.js, never from a hand-typed constant.
import { newRun, step, autoInput, DT } from './simulation-core.js';

export const STAGE_SHOTS = {
  start: { dist: 0, target: 0, idle: false },
  play: { dist: 1500, target: 1500, idle: false },
  gate: { dist: 2790, target: 2790, idle: false },
  escaped: { dist: 3000, target: 3000, idle: false },
  caught: { dist: 88, target: 88, idle: true },
};

// Replay the sim to a target distance so staged numbers are the sim's own numbers.
export function replayTo(seed, target, idle = false) {
  const run = newRun(seed);
  let guard = 0;
  while (run.mode === 'running' && run.dist < target && guard++ < 60 * 600) {
    const input = idle
      ? { left: false, right: false, jump: false, slide: false, decoy: false, ring: false, hide: false, idle: true }
      : autoInput(run);
    step(run, input, DT);
  }
  return run;
}

export function applyShotState(baseRun, shotName, seed) {
  const spec = STAGE_SHOTS[shotName] ?? STAGE_SHOTS.play;
  const run = replayTo(seed, spec.target, spec.idle);

  if (shotName === 'start') {
    run.__cam = { pos: [0, 7.8, -17], look: [0, 3.8, 26] };
    run.__pose = { walkPhase: 0.6, jumpT: 0, slideT: 0, lean: 0 };
    run.__farmerX = 5.0;
    run.__farmerZ = -1.5;
    return { run, state: 'title' };
  }
  if (shotName === 'play') {
    // Busiest kitchen frame: slightly lower chase camera so the oven and knife read big.
    run.__cam = { pos: [run.lane === 0 ? -4.0 : run.lane === 2 ? 4.0 : 0, 9.2, -14.2], look: [0, 3.6, 20] };
    return { run, state: 'play' };
  }
  if (shotName === 'gate') {
    run.__cam = { pos: [0, 9.6, -14.0], look: [0, 6.4, 22] };
    return { run, state: 'play' };
  }
  if (shotName === 'escaped') {
    run.__cam = { pos: [0, 8.4, -12.5], look: [0, 6.8, 20] };
    run.__pose = { walkPhase: 0.9, jumpT: 0.42, slideT: 0, lean: 0.4 };
    return { run, state: 'end' };
  }
  // caught
  run.__cam = { pos: [0, 8.8, -13.5], look: [0, 4.0, 18] };
  return { run, state: 'end' };
}
