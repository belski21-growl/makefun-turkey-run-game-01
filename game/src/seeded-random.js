// Pardon Run v2 — deterministic seeded random (mulberry32) so a run with a
// fixed seed replays exactly the same obstacles, pickups and hiding spots.
export function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function seededRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededPick(rng, items) {
  return items[Math.floor(rng() * items.length) % items.length];
}

export function seededRange(rng, min, max) {
  return min + rng() * (max - min);
}
