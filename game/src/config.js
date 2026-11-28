// Pardon Run v2 — shared tuning constants: 5 zones x 300 m, 7 obstacles, 5 pickups.
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 800;
export const GROUND_Y = 640;
export const TURKEY_X = 300;
export const PX_PER_M = 55;
export const TOTAL_DISTANCE_M = 1500;
export const ZONE_LENGTH_M = 300;
export const GRAVITY = 2400;
export const JUMP_VELOCITY = -1050;
export const MAX_LIVES = 3;
export const MAX_DECOYS = 3;
export const DECOY_DIVERT_SECONDS = 3;
export const FARMER_CATCH_GAP_PX = 30;
export const FARMER_START_GAP_PX = 280;
export const HIDE_SECONDS = 2.5;
export const SEARCH_SECONDS = 3.2;

export const ZONES = [
  { name: 'FARMYARD', from: 0, skyTop: '#ffb347', skyBottom: '#ffe9a8' },
  { name: 'BARN', from: 300, skyTop: '#f7c873', skyBottom: '#fdf0c0' },
  { name: 'KITCHEN', from: 600, skyTop: '#f2d8a7', skyBottom: '#fbf3dd' },
  { name: 'FOREST', from: 900, skyTop: '#1d2f57', skyBottom: '#3d5a80' },
  { name: 'MOONRISE GATE', from: 1200, skyTop: '#0f1c3d', skyBottom: '#274060' },
];

export function zoneIndexFor(distanceM) {
  if (distanceM >= 1200) return 4;
  if (distanceM >= 900) return 3;
  if (distanceM >= 600) return 2;
  if (distanceM >= 300) return 1;
  return 0;
}

export function zoneNameFor(distanceM) {
  return ZONES[zoneIndexFor(distanceM)].name;
}

// Base running speed in metres per second, rising one step per zone.
export function baseSpeedFor(distanceM) {
  return 7 + zoneIndexFor(distanceM) * 0.7;
}

// Seconds between obstacle spawns; the run gets denser the further Wattle gets.
export function spawnIntervalFor(distanceM) {
  return 1.55 - zoneIndexFor(distanceM) * 0.11;
}

export function scrollSpeedPx(distanceM) {
  return baseSpeedFor(distanceM) * PX_PER_M;
}
