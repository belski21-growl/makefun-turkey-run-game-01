// Pardon Run v2 — score system: distance pays 2 points a metre, pickups and
// near-misses pay on top. The final score is what the end screen shows.
export function addDistanceScore(world, dt) {
  world.score += world.speedMps * 2 * dt;
}

export function finalScore(world) {
  return Math.floor(world.score);
}

export function scoreText(world) {
  return String(finalScore(world)).padStart(6, '0');
}
