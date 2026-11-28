// Pardon Run v2 — keyboard controls: Space/Up jump, S/Down hide, C decoy,
// Enter start, R restart, M mute. Edge flags are consumed by the loop.
export function attachKeyboardControls(world, input) {
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key === ' ' || key === 'ArrowUp') {
      input.jump = true;
      if (world.screen === 'title') input.start = true;
      event.preventDefault();
    } else if (key === 's' || key === 'S' || key === 'ArrowDown') {
      input.hide = true;
    } else if (key === 'c' || key === 'C') {
      input.decoy = true;
    } else if (key === 'Enter') {
      input.start = true;
    } else if (key === 'r' || key === 'R') {
      input.restart = true;
    } else if (key === 'm' || key === 'M') {
      world.muted = !world.muted;
    }
  });
}
