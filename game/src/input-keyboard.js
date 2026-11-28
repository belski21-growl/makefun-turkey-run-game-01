// Pardon Run — keyboard input: arrows / space to jump and hide, Enter to start,
// R to restart, P to pause. One job: turn key events into game intents.
export function createKeyboardInput(actions) {
  const keys = new Set();
  function onKeyDown(event) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      event.preventDefault();
    }
    if (event.repeat) return;
    keys.add(event.key);
    if (event.key === ' ' || event.key === 'ArrowUp') actions.jump();
    if (event.key === 'ArrowDown') actions.hide();
    if (event.key === 'Enter') actions.start();
    if (event.key === 'r' || event.key === 'R') actions.restart();
    if (event.key === 'p' || event.key === 'P') actions.togglePause();
  }
  function onKeyUp(event) {
    keys.delete(event.key);
    if (event.key === 'ArrowDown') actions.unhide();
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  return {
    isDown(key) {
      return keys.has(key);
    },
  };
}
