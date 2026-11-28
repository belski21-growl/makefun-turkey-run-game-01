// Pardon Run — score: distance pays 1 point a metre, corn pays 50, near-miss
// bonuses stack on top. One job: every point enters through here.
export function addDistanceScore(state, metres) {
  state.score += Math.floor(metres);
}

export function addCornScore(state) {
  state.score += 50;
  state.cornCollected += 1;
}

export function addEscapeBonus(state) {
  state.score += 1000 + state.lives * 250;
}

export function formatScore(score) {
  return String(Math.floor(score)).padStart(6, '0');
}
