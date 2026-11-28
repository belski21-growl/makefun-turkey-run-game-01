// Pardon Run — restart: one clean reset of state, turkey, obstacles, pickups
// and hiding spots, then straight back into the run. R or a click, anywhere.
export function restartRun(world) {
  world.state.screen = 'play';
  world.state.time = 0;
  world.state.distanceM = 0;
  world.state.score = 0;
  world.state.lives = 3;
  world.state.combo = 0;
  world.state.comboTimer = 0;
  world.state.shards = 0;
  world.state.shield = false;
  world.state.hidden = false;
  world.state.hidingSpot = null;
  world.state.invulnerableUntil = 0;
  world.state.farmerGapPx = 420;
  world.state.farmerMode = 'patrol';
  world.state.farmerSearchSpot = null;
  world.state.bellRung = false;
  world.state.endReason = '';
  world.state.bestCombo = 0;
  world.state.nearMisses = 0;
  world.state.cornCollected = 0;
  world.turkey.x = 300;
  world.turkey.y = 580;
  world.turkey.vy = 0;
  world.turkey.onGround = true;
  world.turkey.stumbleTimer = 0;
  world.turkey.hiding = false;
  world.obstacles.length = 0;
  world.pickups.length = 0;
  world.hidingSpots.length = 0;
  world.nextSpawnX = 1500;
  world.nextPickupX = 1100;
  world.nextHidingX = 1900;
  world.scrollX = 0;
  world.prompt.clear();
}
