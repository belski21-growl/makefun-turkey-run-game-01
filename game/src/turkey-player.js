// Pardon Run — Wattle the turkey: run cycle, jump physics, stumble, hide.
// One job: the player's body and movement, nothing else.
import { PARDON_RUN_CONFIG } from './config.js';

export function createTurkeyPlayer() {
  return {
    x: PARDON_RUN_CONFIG.turkeyX,
    y: PARDON_RUN_CONFIG.groundY,
    vy: 0,
    width: 64,
    height: 58,
    onGround: true,
    runPhase: 0,
    stumbleTimer: 0,
    hiding: false,
  };
}

export function updateTurkeyPlayer(turkey, dt, state) {
  turkey.runPhase += dt * (state.speedPx / 26);
  if (turkey.stumbleTimer > 0) turkey.stumbleTimer -= dt;
  if (!turkey.onGround) {
    turkey.vy += PARDON_RUN_CONFIG.gravity * dt;
    turkey.y += turkey.vy * dt;
    if (turkey.y >= PARDON_RUN_CONFIG.groundY) {
      turkey.y = PARDON_RUN_CONFIG.groundY;
      turkey.vy = 0;
      turkey.onGround = true;
    }
  }
}

export function jumpTurkeyPlayer(turkey) {
  if (!turkey.onGround || turkey.hiding) return false;
  turkey.vy = PARDON_RUN_CONFIG.jumpVelocity;
  turkey.onGround = false;
  return true;
}

export function stumbleTurkeyPlayer(turkey) {
  turkey.stumbleTimer = 0.55;
  turkey.vy = -260;
  turkey.onGround = false;
}
