import { newRun, step, autoInput, DT } from './game/src/simulation-core.js';
const r = newRun(1);
let last = -1; let guard = 0;
while (r.mode === 'running' && guard++ < 60 * 400) {
  step(r, autoInput(r), DT);
  if (r.shards !== last) { last = r.shards; console.log('shards', r.shards, 'at m', Math.floor(r.dist), 't', r.t.toFixed(1)); }
}
console.log('final', r.mode, Math.floor(r.dist));
