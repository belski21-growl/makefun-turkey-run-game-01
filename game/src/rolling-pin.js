// Pardon Run — rolling pin: it rolls along the kitchen floor, speeds up on the
// slope, and must be jumped cleanly. The cook's favourite missile.
export function createRollingPin(x) {
  return { kind: 'pin', x, vx: -330, y: 0, width: 74, height: 26, passed: false, hit: false };
}

export function updateRollingPin(pin, dt, groundY) {
  pin.x += pin.vx * dt;
  pin.vx -= 40 * dt;
  pin.y = groundY - 13;
}

export function drawRollingPin(ctx, pin) {
  ctx.save();
  ctx.translate(pin.x, pin.y);
  ctx.rotate(pin.x * 0.02);
  ctx.fillStyle = '#c98a3d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a06a35';
  ctx.fillRect(-38, -5, 9, 10);
  ctx.fillRect(29, -5, 9, 10);
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -8);
  ctx.lineTo(-20, 8);
  ctx.moveTo(0, -11);
  ctx.lineTo(0, 11);
  ctx.moveTo(20, -8);
  ctx.lineTo(20, 8);
  ctx.stroke();
  ctx.restore();
}
