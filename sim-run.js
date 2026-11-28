// Honest 60 fps simulation harness. Run: node sim-run.js
import { newRun, step, autoInput, snapshot, DT } from './game/src/simulation-core.js';

function runSeed(seed, idle = false) {
  const r = newRun(seed);
  let guard = 0;
  while (r.mode === 'running' && guard++ < 60 * 400) {
    const input = idle ? { left: false, right: false, jump: false, slide: false, decoy: false, ring: false, hide: false, idle: true } : autoInput(r);
    step(r, input, DT);
  }
  return snapshot(r);
}
const out = [];
for (const seed of [1, 2, 3]) out.push(runSeed(seed));
out.push(runSeed(1, true));
for (const s of out) console.log(JSON.stringify(s));
