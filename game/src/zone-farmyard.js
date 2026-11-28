// Pardon Run — farmyard zone (0–300 m): golden fields, fences, haystacks and a
// low autumn sun. Where the escape begins.
export function drawZoneFarmyard(ctx, time, scrollX) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 580);
  sky.addColorStop(0, '#f7b733');
  sky.addColorStop(0.55, '#fbd38d');
  sky.addColorStop(1, '#e8a94e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 580);
  // Sun.
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(1060, 110, 52, 0, Math.PI * 2);
  ctx.fill();
  // Distant barn silhouette.
  ctx.fillStyle = '#a3542e';
  const barnX = 180 - ((scrollX * 0.15) % 1400);
  ctx.fillRect(barnX, 380, 180, 120);
  ctx.beginPath();
  ctx.moveTo(barnX - 12, 380);
  ctx.lineTo(barnX + 90, 320);
  ctx.lineTo(barnX + 192, 380);
  ctx.closePath();
  ctx.fill();
  // Rolling field.
  ctx.fillStyle = '#c98a3d';
  ctx.fillRect(0, 500, 1280, 80);
  ctx.fillStyle = '#b57a2e';
  for (let i = 0; i < 8; i++) {
    const hx = ((i * 190 - scrollX * 0.5) % 1400 + 1400) % 1400 - 60;
    ctx.beginPath();
    ctx.ellipse(hx, 512, 42, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
