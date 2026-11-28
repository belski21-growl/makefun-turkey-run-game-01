// Pardon Run — barn zone (300–600 m): dark timber, hanging lanterns, hay bales
// and dust in the shafts of light. Knives start falling here.
export function drawZoneBarn(ctx, time, scrollX) {
  ctx.save();
  const wall = ctx.createLinearGradient(0, 0, 0, 580);
  wall.addColorStop(0, '#6e4218');
  wall.addColorStop(1, '#4a2c10');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 580);
  // Timber beams.
  ctx.fillStyle = '#3a2210';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(i * 230 - ((scrollX * 0.2) % 230), 0, 26, 580);
  }
  ctx.fillRect(0, 120, 1280, 18);
  // Hanging lanterns.
  for (let i = 0; i < 4; i++) {
    const lx = 200 + i * 300 - ((scrollX * 0.3) % 1200);
    ctx.strokeStyle = '#2a1808';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 138);
    ctx.lineTo(lx, 190);
    ctx.stroke();
    ctx.fillStyle = '#ffd65a';
    ctx.beginPath();
    ctx.ellipse(lx, 205, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 214, 90, 0.18)';
    ctx.beginPath();
    ctx.arc(lx, 205, 60, 0, Math.PI * 2);
    ctx.fill();
  }
  // Straw floor.
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(0, 500, 1280, 80);
  ctx.fillStyle = '#d9a83c';
  for (let i = 0; i < 40; i++) {
    const sx = ((i * 97 - scrollX) % 1400 + 1400) % 1400 - 60;
    ctx.fillRect(sx, 520 + (i % 5) * 10, 26, 3);
  }
  ctx.restore();
}
