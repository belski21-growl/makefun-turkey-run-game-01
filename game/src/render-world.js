// Pardon Run — render world: background, bell gate, hiding spots, pickups,
// obstacles, farmer, turkey, particles, HUD and prompts, in that order.
import { PARDON_RUN_CONFIG } from './config.js';
import { drawParallaxBackground } from './parallax-background.js';
import { drawHidingSpot } from './hiding-spot.js';
import { drawCornPickup } from './corn-pickup.js';
import { drawFeatherPickup } from './feather-pickup.js';
import { drawGravyShieldPickup } from './gravy-shield.js';
import { drawBellShardPickup } from './bell-shard.js';
import { drawFenceObstacle } from './fence-obstacle.js';
import { drawOvenHazard } from './oven-hazard.js';
import { drawCarvingKnife } from './carving-knife.js';
import { drawMudPuddle } from './mud-puddle.js';
import { drawRollingPin } from './rolling-pin.js';
import { drawFarmer } from './farmer-draw.js';
import { drawTurkey } from './turkey-draw.js';
import { drawPardonBell, drawPardonBellSign } from './pardon-bell.js';
import { renderHudScoreDistanceLives } from './hud-score-distance-lives.js';
import { drawDistanceMeter } from './distance-meter.js';

export function renderWorld(ctx, world) {
  const { state, turkey } = world;
  drawParallaxBackground(ctx, state, world.scrollX);
  // The Pardon Bell gate, visible as the run nears 1,200 m.
  const bellX = PARDON_RUN_CONFIG.turkeyX + (PARDON_RUN_CONFIG.totalDistanceM - state.distanceM) / PARDON_RUN_CONFIG.metersPerPixel;
  if (bellX < 1500 && bellX > -200) {
    drawPardonBell(ctx, bellX, PARDON_RUN_CONFIG.groundY, state.time, state.bellRung);
    drawPardonBellSign(ctx, bellX, PARDON_RUN_CONFIG.groundY);
  }
  for (const s of world.hidingSpots) drawHidingSpot(ctx, s, PARDON_RUN_CONFIG.groundY);
  for (const p of world.pickups) {
    if (p.kind === 'corn') drawCornPickup(ctx, p, state.time);
    else if (p.kind === 'feather') drawFeatherPickup(ctx, p, state.time);
    else if (p.kind === 'shield') drawGravyShieldPickup(ctx, p, state.time);
    else drawBellShardPickup(ctx, p, state.time);
  }
  for (const o of world.obstacles) {
    if (o.kind === 'fence') drawFenceObstacle(ctx, o, PARDON_RUN_CONFIG.groundY);
    else if (o.kind === 'oven') drawOvenHazard(ctx, o, PARDON_RUN_CONFIG.groundY);
    else if (o.kind === 'knife-fall' || o.kind === 'knife-throw') drawCarvingKnife(ctx, o);
    else if (o.kind === 'mud') drawMudPuddle(ctx, o, PARDON_RUN_CONFIG.groundY);
    else if (o.kind === 'pin') drawRollingPin(ctx, o);
  }
  drawFarmer(ctx, state, state.time);
  // Blink while invulnerable after a hit.
  const blink = state.time < state.invulnerableUntil && Math.floor(state.time * 12) % 2 === 0;
  if (!blink) drawTurkey(ctx, turkey, state);
  world.particles.draw(ctx);
  renderHudScoreDistanceLives(ctx, state, turkey);
  drawDistanceMeter(ctx, state);
  world.prompt.draw(ctx);
  if (state.paused) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED — press P to run on', 640, 360);
  }
}
