// Pardon Run — farmer search mode: when Wattle hides, the farmer loses the
// trail, stomps to the last hiding spot and pokes around it before giving up.
export function updateFarmerSearch(state, dt, hidingSpots) {
  state.farmerMode = 'search';
  state.farmerSearchTimer -= dt;
  const spot = state.farmerSearchSpot;
  if (spot) {
    const targetGap = 300 - spot.x;
    state.farmerGapPx += (targetGap - state.farmerGapPx) * Math.min(1, dt * 2.2);
  }
  if (state.farmerSearchTimer <= 0) {
    state.farmerMode = 'patrol';
    state.farmerSearchSpot = null;
    state.farmerGapPx = Math.min(state.farmerGapPx + 160, 520);
  }
}

export function startFarmerSearch(state, spot) {
  state.farmerMode = 'search';
  state.farmerSearchSpot = spot;
  state.farmerSearchTimer = 3.2;
}
