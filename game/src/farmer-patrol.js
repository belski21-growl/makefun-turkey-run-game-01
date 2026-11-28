// Pardon Run — farmer patrol / corner mode: far behind, the farmer walks the
// fence line; near a zone gate he cuts the corner and sprints to head Wattle off.
export function updateFarmerPatrol(state, dt) {
  state.farmerMode = 'patrol';
  const nearGate = state.distanceM % 300 > 262;
  const drift = nearGate ? -34 : 12;
  state.farmerGapPx += drift * dt;
  if (state.farmerGapPx > 520) state.farmerGapPx = 520;
  if (state.farmerGapPx < 150) state.farmerGapPx = 150;
}

export function farmerIsCornering(state) {
  return state.farmerMode === 'patrol' && state.distanceM % 300 > 262;
}
