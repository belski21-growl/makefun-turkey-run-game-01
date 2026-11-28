// Pardon Run v2 — Wattle the turkey: run, jump, land. One job: turkey physics.
import { GRAVITY, GROUND_Y, JUMP_VELOCITY } from './config.js';

export function updateTurkeyPlayer(world, input, dt) {
  const t = world.turkey;
  if (input.jump && t.onGround && !t.hidden) {
    t.vy = JUMP_VELOCITY;
    t.onGround = false;
  }
  if (!t.onGround) {
    t.vy += GRAVITY * dt;
    t.y += t.vy * dt;
    if (t.y >= GROUND_Y) {
      t.y = GROUND_Y;
      t.vy = 0;
      t.onGround = true;
    }
  }
  t.runPhase += dt * (t.onGround ? 14 : 4);
  if (t.invulnT > 0) t.invulnT -= dt;
  if (t.hideT > 0) {
    t.hideT -= dt;
    if (t.hideT <= 0) t.hidden = false;
  }
}

// Feet height above the ground in pixels; 0 means running on the ground.
export function turkeyJumpHeight(world) {
  return GROUND_Y - world.turkey.y;
}
