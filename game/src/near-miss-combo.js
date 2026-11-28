// Pardon Run v2 — near-miss combo: jumping clean over an obstacle up close
// builds the combo up to x8; each near-miss also pushes the farmer back.
export function registerNearMiss(world) {
  world.combo += 1;
  if (world.combo > 8) world.combo = 8;
  if (world.combo > world.bestCombo) world.bestCombo = world.combo;
  world.nearMisses += 1;
  world.score += 25 * world.combo;
  world.farmerGap = Math.min(world.farmerGap + 15, 520);
}

export function resetNearMissCombo(world) {
  world.combo = 0;
}

export function comboLabel(world) {
  return world.combo > 1 ? 'COMBO x' + world.combo : 'COMBO x1';
}
