// Pardon Run — game loop: requestAnimationFrame with a clamped delta, so the
// run plays the same on a fast or a slow machine.
export function createGameLoop(step, render) {
  let running = false;
  let last = 0;
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    step(dt);
    render();
    requestAnimationFrame(frame);
  }
  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    },
    stop() {
      running = false;
    },
  };
}
