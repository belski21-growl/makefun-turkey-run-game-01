// Pardon Run v2 — mouse controls: click to start, click to jump, click the
// DECOY button (bottom-right) to drop a decoy, click to restart after an end.
export function attachMouseControls(canvas, world, input) {
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);
    if (world.screen === 'title') {
      input.start = true;
      return;
    }
    if (world.screen === 'escaped' || world.screen === 'caught') {
      input.restart = true;
      return;
    }
    if (x >= 1060 && x <= 1220 && y >= 690 && y <= 742) {
      input.decoy = true;
    } else {
      input.jump = true;
    }
  });
}
