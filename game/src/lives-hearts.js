// Pardon Run — lives hearts: three golden feathers for three lives. A lost
// life shows as a grey feather; a gained one lights up again.
import { PARDON_RUN_CONFIG } from './config.js';

export function drawLivesHearts(ctx, lives, x, y) {
  ctx.save();
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('LIVES', x, y + 14);
  for (let i = 0; i < PARDON_RUN_CONFIG.maxLives; i++) {
    const fx = x + 62 + i * 34;
    const fy = y + 12;
    ctx.fillStyle = i < lives ? '#f2c230' : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.ellipse(fx, fy, 8, 15, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i < lives ? '#ffffff' : 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.ellipse(fx - 2, fy - 2, 3, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
