// Pardon Run v2 — game loop: requestAnimationFrame at 60 fps, fixed-step
// ticks, edge-triggered input consumed once per frame.
import { stepGame } from './world-step.js';

export function startGameLoop(ctx, world, input, draw) {
  let last = 0;
  let acc = 0;
  const STEP = 1 / 60;
  let frames = 0;

  function frame(now) {
    const dt = Math.min((now - last) / 1000 || STEP, 0.1);
    last = now;
    acc += dt;
    let guard = 0;
    while (acc >= STEP && guard < 5) {
      stepGame(world, input, STEP);
      acc -= STEP;
      guard++;
    }
    input.jump = false;
    input.hide = false;
    input.decoy = false;
    input.start = false;
    input.restart = false;
    draw(ctx, world);
    frames++;
    if (frames === 3 && typeof window !== 'undefined') window.__shotReady = true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
