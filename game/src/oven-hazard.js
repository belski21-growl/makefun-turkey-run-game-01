// Pardon Run — oven hazard: the kitchen oven bursts heat on a timer. Its door
// glows, it hisses, then a jet of flame erupts — jump or hide, never stand in it.
export function createOvenHazard(x, seedPhase) {
  return { kind: 'oven', x, width: 96, height: 96, phase: seedPhase || 0, burst: false, passed: false, hit: false };
}

export function updateOvenHazard(oven, dt, time) {
  const cycle = (time + oven.phase) % 2.6;
  oven.burst = cycle > 1.9 && cycle < 2.5;
}

export function drawOvenHazard(ctx, oven, groundY) {
  const x = oven.x;
  const y = groundY;
  ctx.save();
  // Oven body.
  ctx.fillStyle = '#3d3d46';
  ctx.fillRect(x - 48, y - 96, 96, 96);
  ctx.fillStyle = '#232329';
  ctx.fillRect(x - 38, y - 84, 76, 56);
  // Door glow: warning orange, then white-hot during the burst.
  ctx.fillStyle = oven.burst ? '#fff3b0' : '#ff7a1f';
  ctx.globalAlpha = oven.burst ? 1 : 0.55 + 0.3 * Math.sin(Date.now() / 90);
  ctx.fillRect(x - 32, y - 78, 64, 44);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#c9c9c9';
  ctx.fillRect(x - 48, y - 96, 96, 8);
  // Burst flame jet.
  if (oven.burst) {
    ctx.fillStyle = '#ffb020';
    ctx.beginPath();
    ctx.moveTo(x - 34, y - 78);
    ctx.lineTo(x - 52, y - 150);
    ctx.lineTo(x - 8, y - 118);
    ctx.lineTo(x + 6, y - 168);
    ctx.lineTo(x + 22, y - 118);
    ctx.lineTo(x + 44, y - 146);
    ctx.lineTo(x + 34, y - 78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath();
    ctx.moveTo(x - 20, y - 78);
    ctx.lineTo(x - 26, y - 128);
    ctx.lineTo(x + 4, y - 104);
    ctx.lineTo(x + 20, y - 130);
    ctx.lineTo(x + 22, y - 78);
    ctx.closePath();
    ctx.fill();
  }
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(oven.burst ? 'HOT!' : 'OVEN', x, y - 106);
  ctx.restore();
}

export function ovenHazardHitbox(oven, groundY) {
  if (!oven.burst) return null;
  return { x: oven.x - 50, y: groundY - 168, w: 100, h: 168 };
}
