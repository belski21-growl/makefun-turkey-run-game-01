// Pardon Run v2 — restart: one key (R) or one click starts a fresh run from
// either end screen, or from the title. The world is rebuilt from its seed.
import { resetRun } from './game-state.js';

export function restartGame(world) {
  resetRun(world);
}

export function restartKeyPressed(event) {
  return event.key === 'r' || event.key === 'R';
}
