// Pardon Run — kitchen zone (600–900 m): checkered floor, hanging pots, the
// big oven glowing at the back. The most dangerous room in the house.
export function drawZoneKitchen(ctx, time, scrollX) {
  ctx.save();
  ctx.fillStyle = '#7d4a30';
  ctx.fillRect(0, 0, 1280, 500);
  // Tile wall, floor to ceiling.
  ctx.fillStyle = '#e8dcc8';
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 16; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? '#efe6d4' : '#d9c9ae';
      ctx.fillRect(col * 80, 60 + row * 64, 78, 62);
    }
  }
  // Hanging pots, kept clear of the HUD's shield/shard pill on the left.
  for (let i = 0; i < 5; i++) {
    const px = 480 + i * 200 - ((scrollX * 0.25) % 1000);
    ctx.strokeStyle = '#4a2c10';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, 70);
    ctx.stroke();
    ctx.fillStyle = '#3d3d46';
    ctx.beginPath();
    ctx.arc(px, 96, 26, 0, Math.PI);
    ctx.fill();
  }
  // Checkered floor.
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 16; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? '#8a2f2f' : '#e8dcc8';
      ctx.fillRect(col * 80, 500 + row * 40, 80, 40);
    }
  }
  ctx.fillStyle = '#6e2a2a';
  ctx.fillRect(0, 580, 1280, 140);
  ctx.restore();
}
