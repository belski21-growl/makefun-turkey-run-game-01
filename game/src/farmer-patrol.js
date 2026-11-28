// Pardon Run v2 — farmer PATROL mode: when Wattle pulls far ahead the farmer
// stops chasing and patrols the corner of the yard, muttering, until the gap
// shrinks enough for him to spot Wattle again and resume the chase.
export function updateFarmerPatrol(world, dt) {
  world.farmerPatrolT += dt;
  world.farmerCornerT += dt;
  world.farmerGap -= 8 * dt;
  if (world.farmerGap <= 420) {
    world.farmerMode = 'chase';
    world.farmerPatrolT = 0;
  }
}

export function farmerIsCornering(world) {
  return world.farmerMode === 'patrol' && world.farmerCornerT > 1.5;
}

export function farmerPatrolCornerX(world) {
  const swing = Math.sin(world.farmerPatrolT * 1.4) * 46;
  return world.turkey.x - world.farmerGap + swing;
}
