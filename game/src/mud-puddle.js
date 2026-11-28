// Pardon Run — mud puddle: slows Wattle to a waddle while he crosses it, and a
// slow turkey is a catchable turkey. The farmer gains while you slog.
export function createMudPuddle(x) {
  return { kind: 'mud', x, width: 120, height: 18, passed: false, hit: false };
}

export function drawMudPuddle(ctx, puddle, groundY) {
  const x = puddle.x;
  ctx.save();
  ctx.fillStyle = '#6b4a26';
  ctx.beginPath();
  ctx.ellipse(x, groundY + 2, 62, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6238';
  ctx.beginPath();
  ctx.ellipse(x - 20, groundY, 22, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 24, groundY + 3, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a97e4a';
  ctx.beginPath();
  ctx.arc(x - 8, groundY - 2, 4, 0, Math.PI * 2);
  ctx.arc(x + 10, groundY - 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('MUD — SLOW!', x, groundY - 18);
  ctx.restore();
}

export function turkeyInMudPuddle(turkey, puddle) {
  return Math.abs(turkey.x - puddle.x) < puddle.width / 2;
}
