// Pardon Run — the single game state object: screen, turkey, farmer, score,
// lives, combo, pickups, distance and the run clock. One job: hold state, reset it.
import { PARDON_RUN_CONFIG } from './config.js';

export function createGameState() {
  return {
    screen: 'title',
    time: 0,
    distanceM: 0,
    score: 0,
    lives: 3,
    combo: 0,
    comboTimer: 0,
    shards: 0,
    shield: false,
    hidden: false,
    hidingSpot: null,
    invulnerableUntil: 0,
    speedPx: PARDON_RUN_CONFIG.baseSpeedPx,
    farmerGapPx: PARDON_RUN_CONFIG.farmerStartGapPx,
    farmerMode: 'patrol',
    farmerSearchSpot: null,
    farmerSearchTimer: 0,
    bellRung: false,
    endReason: '',
    bestCombo: 0,
    nearMisses: 0,
    cornCollected: 0,
    paused: false,
  };
}

export function resetGameState(state) {
  const fresh = createGameState();
  fresh.screen = 'play';
  Object.assign(state, fresh);
}

export function isPlaying(state) {
  return state.screen === 'play' && !state.paused;
}
