// Pardon Run — canvas setup: fixed internal resolution, crisp scaling to the
// window, and the 2D context every draw module shares.
import { PARDON_RUN_CONFIG } from './config.js';

export function setupCanvas(canvas) {
  canvas.width = PARDON_RUN_CONFIG.canvasWidth;
  canvas.height = PARDON_RUN_CONFIG.canvasHeight;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  return ctx;
}

export function fitCanvasToWindow(canvas) {
  const scale = Math.min(
    window.innerWidth / PARDON_RUN_CONFIG.canvasWidth,
    window.innerHeight / PARDON_RUN_CONFIG.canvasHeight,
  );
  canvas.style.width = `${Math.floor(PARDON_RUN_CONFIG.canvasWidth * scale)}px`;
  canvas.style.height = `${Math.floor(PARDON_RUN_CONFIG.canvasHeight * scale)}px`;
}
