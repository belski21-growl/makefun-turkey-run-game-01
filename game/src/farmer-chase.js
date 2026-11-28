// Pardon Run — farmer chase mode: while Wattle is visible the farmer sprints
// and the gap closes; a stumble or a slow patch lets him gain fast.
import { PARDON_RUN_CONFIG } from './config.js';

export function updateFarmerChase(state, dt, turkey) {
  state.farmerMode = 'chase';
  const baseClose = 34 + state.distanceM * 0.01;
  const stumbleBonus = turkey.stumbleTimer > 0 ? 90 : 0;
  state.farmerGapPx -= (baseClose + stumbleBonus) * dt;
  if (state.farmerGapPx < PARDON_RUN_CONFIG.farmerCatchGapPx) {
    state.farmerGapPx = PARDON_RUN_CONFIG.farmerCatchGapPx;
  }
}

export function farmerChaseSpeed(state) {
  return state.speedPx + 40;
}
