// Pardon Run — near-miss combo: slipping past an obstacle close enough to feel
// it, without touching it, raises the combo up to x8. Getting hit resets it.
import { PARDON_RUN_CONFIG } from './config.js';

export function registerNearMiss(state, gapPx) {
  if (gapPx > PARDON_RUN_CONFIG.nearMissBandPx) return 0;
  state.combo = Math.min(PARDON_RUN_CONFIG.maxCombo, state.combo + 1);
  state.comboTimer = 4;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  state.nearMisses += 1;
  const bonus = 10 * state.combo;
  state.score += bonus;
  return bonus;
}

export function resetNearMissCombo(state) {
  state.combo = 0;
  state.comboTimer = 0;
}

export function updateNearMissCombo(state, dt) {
  if (state.comboTimer > 0) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) state.combo = 0;
  }
}

export function comboMultiplier(state) {
  return state.combo > 0 ? state.combo : 1;
}
