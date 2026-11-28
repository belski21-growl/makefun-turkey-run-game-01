// Pardon Run — hiding spots: hay bales, pumpkins and crates. Standing inside
// one and ducking makes the farmer lose Wattle's trail and start searching.
export function createHidingSpot(kind, x) {
  return { kind, x, width: 84, height: 70, used: false };
}

export function drawHidingSpot(ctx, spot, groundY) {
  const x = spot.x;
  const y = groundY;
  ctx.save();
  if (spot.kind === 'hay') {
    ctx.fillStyle = '#d9a83c';
    ctx.beginPath();
    ctx.ellipse(x, y - 26, 44, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b07f22';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 14, y - 50);
      ctx.lineTo(x + i * 16, y - 6);
      ctx.stroke();
    }
  } else if (spot.kind === 'pumpkin') {
    ctx.fillStyle = '#e0701f';
    ctx.beginPath();
    ctx.ellipse(x, y - 26, 40, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c85a12';
    ctx.beginPath();
    ctx.ellipse(x - 14, y - 26, 12, 28, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 14, y - 26, 12, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4d7a2a';
    ctx.fillRect(x - 3, y - 62, 7, 14);
  } else {
    ctx.fillStyle = '#9a6b35';
    ctx.fillRect(x - 38, y - 62, 76, 62);
    ctx.strokeStyle = '#6e4218';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 38, y - 62, 76, 62);
    ctx.beginPath();
    ctx.moveTo(x - 38, y - 31);
    ctx.lineTo(x + 38, y - 31);
    ctx.moveTo(x, y - 62);
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeText('HIDE ↓', x, y - 72);
  ctx.fillText('HIDE ↓', x, y - 72);
  ctx.restore();
}

export function turkeyInsideHidingSpot(turkey, spot) {
  return Math.abs(turkey.x - spot.x) < spot.width / 2 + 10;
}
