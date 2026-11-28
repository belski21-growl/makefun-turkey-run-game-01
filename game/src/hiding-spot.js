// Pardon Run v2 — hiding spots (hay bale, pumpkin, crate): duck near one
// with S / Down and Wattle hides inside it; the farmer searches the spot.
import { GROUND_Y, HIDE_SECONDS } from './config.js';
import { farmerStartsSearch } from './farmer-search.js';
import { showMessage } from './game-state.js';

const SPOT_KINDS = ['hay', 'pumpkin', 'crate'];

export function spawnHidingSpot(world) {
  const kind = SPOT_KINDS[Math.floor(world.rng() * SPOT_KINDS.length) % 3];
  world.spots.push({ kind, x: 1280 + 60, width: 84, height: 70, used: false });
}

export function nearestHidingSpot(world) {
  let best = null;
  let bestD = 130;
  for (const s of world.spots) {
    const d = Math.abs(s.x + s.width / 2 - world.turkey.x);
    if (d < bestD) { best = s; bestD = d; }
  }
  return best;
}

export function tryHideTurkey(world) {
  const spot = nearestHidingSpot(world);
  if (!spot || world.turkey.hidden) return false;
  world.turkey.hidden = true;
  world.turkey.hideT = HIDE_SECONDS;
  spot.used = true;
  farmerStartsSearch(world);
  showMessage(world, 'HIDDEN! The farmer searches...', '#b8f28a');
  return true;
}

export function updateHidingSpots(world, scrollPx, dt) {
  for (const s of world.spots) s.x -= scrollPx * dt;
  world.spots = world.spots.filter((s) => s.x + s.width > -40);
}

export function drawHidingSpot(ctx, spot) {
  const x = spot.x;
  const y = GROUND_Y;
  ctx.save();
  if (spot.kind === 'hay') {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.ellipse(x + 42, y - 30, 44, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#a67c2e';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + 42 + i * 14, y - 56);
      ctx.lineTo(x + 42 + i * 18, y - 8);
      ctx.stroke();
    }
  } else if (spot.kind === 'pumpkin') {
    ctx.fillStyle = '#e8862e';
    ctx.beginPath();
    ctx.ellipse(x + 42, y - 26, 40, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c96a1e';
    ctx.beginPath();
    ctx.ellipse(x + 42, y - 26, 14, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a7d2a';
    ctx.fillRect(x + 36, y - 62, 12, 12);
  } else {
    ctx.fillStyle = '#9c6b3f';
    ctx.fillRect(x + 6, y - 62, 72, 62);
    ctx.strokeStyle = '#6e4525';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 6, y - 62, 72, 62);
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 62);
    ctx.lineTo(x + 78, y);
    ctx.moveTo(x + 78, y - 62);
    ctx.lineTo(x + 6, y);
    ctx.stroke();
  }
  ctx.restore();
}

// The label sits ABOVE the spot and is clamped far from the frame edges,
// so it can never be clipped the way the v1 chase-shot label was.
export function drawHidingSpotLabel(ctx, spot) {
  const cx = Math.max(90, Math.min(spot.x + 42, 1190));
  ctx.save();
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(cx - 44, GROUND_Y - 108, 88, 28);
  ctx.fillStyle = '#fff';
  ctx.fillText('HIDE ↓', cx, GROUND_Y - 87);
  ctx.restore();
}
