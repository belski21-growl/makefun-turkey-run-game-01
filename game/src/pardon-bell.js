// Pardon Run — the Pardon Bell: a big golden bell on a wooden frame at the
// 1,200 m gate. Ring it and Wattle is pardoned — the whole point of the run.
export function drawPardonBell(ctx, x, groundY, time, ringing) {
  const sway = ringing ? Math.sin(time * 9) * 0.16 : Math.sin(time * 1.2) * 0.03;
  ctx.save();
  ctx.translate(x, groundY);
  // Wooden frame.
  ctx.fillStyle = '#6e4218';
  ctx.fillRect(-70, -210, 14, 210);
  ctx.fillRect(56, -210, 14, 210);
  ctx.fillRect(-70, -210, 140, 14);
  // Bell, swinging.
  ctx.save();
  ctx.translate(0, -196);
  ctx.rotate(sway);
  const gold = ctx.createLinearGradient(-40, -70, 40, 0);
  gold.addColorStop(0, '#f2c230');
  gold.addColorStop(0.5, '#ffd65a');
  gold.addColorStop(1, '#c9961f');
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(-14, -70);
  ctx.lineTo(14, -70);
  ctx.lineTo(46, 0);
  ctx.quadraticCurveTo(0, 16, -46, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a1f';
  ctx.beginPath();
  ctx.arc(0, 14, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Ringing rays.
  if (ringing) {
    ctx.strokeStyle = 'rgba(255, 214, 90, 0.9)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + time * 0.6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 62, -196 + Math.sin(a) * 62);
      ctx.lineTo(Math.cos(a) * 84, -196 + Math.sin(a) * 84);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawPardonBellSign(ctx, x, groundY) {
  ctx.save();
  ctx.fillStyle = '#6e4218';
  ctx.fillRect(x - 4, groundY - 96, 8, 96);
  ctx.fillStyle = '#f2e2c0';
  ctx.beginPath();
  ctx.roundRect(x - 78, groundY - 140, 156, 48, 8);
  ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.font = 'bold 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PARDON BELL', x, groundY - 122);
  ctx.font = '13px sans-serif';
  ctx.fillText('1,200 m — ring it!', x, groundY - 102);
  ctx.restore();
}
