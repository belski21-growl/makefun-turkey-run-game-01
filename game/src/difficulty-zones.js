// Pardon Run — difficulty by zone: speed, spawn gaps and the farmer's closing
// rate all grow as Wattle runs from farmyard to forest gate.
import { PARDON_RUN_CONFIG, zoneIndexForDistance } from './config.js';

export function updateDifficultyZones(state, dt) {
  const zone = zoneIndexForDistance(state.distanceM);
  const target = PARDON_RUN_CONFIG.baseSpeedPx + zone * 55;
  state.speedPx += (target - state.speedPx) * Math.min(1, dt * 0.8);
}

export function farmerCloseRateForZone(distanceM) {
  return 26 + zoneIndexForDistance(distanceM) * 6;
}
