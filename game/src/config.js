// Pardon Run — tuning constants for Wattle's 1,200 m escape to the Pardon Bell.
// One job: every number the game balances lives here, so tuning never touches logic.
export const PARDON_RUN_CONFIG = {
  canvasWidth: 1280,
  canvasHeight: 720,
  groundY: 580,
  totalDistanceM: 1200,
  turkeyX: 300,
  gravity: 2400,
  jumpVelocity: -880,
  baseSpeedPx: 300,
  maxSpeedPx: 470,
  metersPerPixel: 0.045,
  maxLives: 3,
  maxCombo: 8,
  bellShardsNeeded: 3,
  farmerCatchGapPx: 46,
  farmerStartGapPx: 420,
  nearMissBandPx: 64,
  zoneBoundsM: [0, 300, 600, 900, 1200],
  zoneNames: ['FARMYARD', 'BARN', 'KITCHEN', 'FOREST GATE'],
  zoneColors: ['#e8a94e', '#b07a3e', '#8f5a3a', '#4d7a4a'],
};

export function zoneIndexForDistance(distanceM) {
  const bounds = PARDON_RUN_CONFIG.zoneBoundsM;
  for (let i = bounds.length - 2; i >= 0; i--) {
    if (distanceM >= bounds[i]) return i;
  }
  return 0;
}

export function zoneNameForDistance(distanceM) {
  return PARDON_RUN_CONFIG.zoneNames[zoneIndexForDistance(distanceM)];
}
