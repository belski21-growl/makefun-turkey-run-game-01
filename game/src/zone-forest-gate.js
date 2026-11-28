// Pardon Run — forest gate zone (900–1,200 m): pine trees, falling leaves and
// the golden Pardon Bell gate at the end of the road. Freedom is visible.
export function drawZoneForestGate(ctx, time, scrollX) {
  ctx.save();
  const sky = ctx.createLinearGradient(0, 0, 0, 580);
  sky.addColorStop(0, '#7fb069');
  sky.addColorStop(0.6, '#a3c98a');
  sky.addColorStop(1, '#5d8a4a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 580);
  // Pine trees, two depths.
  for (let layer = 0; layer < 2; layer++) {
    const speed = layer === 0 ? 0.2 : 0.45;
    const size = layer === 0 ? 150 : 210;
    ctx.fillStyle = layer === 0 ? '#3d6b34' : '#2c5230';
    for (let i = 0; i < 7; i++) {
      const tx = ((i * 230 - scrollX * speed) % 1500 + 1500) % 1500 - 80;
      ctx.beginPath();
      ctx.moveTo(tx, 500 - size);
      ctx.lineTo(tx - size * 0.36, 500);
      ctx.lineTo(tx + size * 0.36, 500);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(tx - 10, 500, 20, 40);
    }
  }
  // Falling leaves.
  ctx.fillStyle = '#e8912d';
  for (let i = 0; i < 14; i++) {
    const lx = ((i * 173 + time * 30) % 1300 + 1300) % 1300;
    const ly = 120 + ((i * 89 + time * 55) % 380);
    ctx.beginPath();
    ctx.ellipse(lx, ly, 7, 4, Math.sin(time + i) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Mossy ground.
  ctx.fillStyle = '#4d7a3a';
  ctx.fillRect(0, 500, 1280, 80);
  ctx.fillStyle = '#3d6b34';
  ctx.fillRect(0, 540, 1280, 40);
  ctx.restore();
}
