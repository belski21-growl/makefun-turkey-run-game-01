import { newRun, step, autoInput, snapshot, DT, GOAL_M } from './game/src/simulation-core.js';
const r = newRun(1);
const marks = [1500, 2790];
const res = {};
let guard = 0;
while (r.mode === 'running' && guard++ < 60 * 500) {
  step(r, autoInput(r), DT);
  for (const m of marks) if (!res[m] && r.dist >= m) res[m] = snapshot(r);
}
for (const m of marks) console.log(m, JSON.stringify(res[m]));
