// Pardon Run v2 — world renderer: picks the zone background, then draws
// spots, pickups, obstacles, decoy, turkey, farmer, leaves, HUD and messages.
import { GAME_WIDTH, GAME_HEIGHT, GROUND_Y } from './config.js';
import { drawZoneFarmyard } from './zone-farmyard.js';
import { drawZoneBarn } from './zone-barn.js';
import { drawZoneKitchen } from './zone-kitchen.js';
import { drawZoneForest } from './zone-forest.js';
import { drawZoneMoonriseGate } from './zone-moonrise-gate.js';
import { drawTurkey } from './turkey-draw.js';
import { drawFarmer } from './farmer-draw.js';
import { drawDecoyTurkey } from './decoy-turkey.js';
import { drawHidingSpot, drawHidingSpotLabel } from './hiding-spot.js';
import { drawFenceObstacle } from './fence-obstacle.js';
import { drawOvenHazard } from './oven-hazard.js';
import { drawCarvingKnife } from './carving-knife.js';
import { drawMudPuddle } from './mud-puddle.js';
import { drawRollingPin } from './rolling-pin.js';
import { drawHayBale } from './hay-bale.js';
import { drawCornPickup } from './corn-pickup.js';
import { drawFeatherPickup } from './feather-pickup.js';
import { drawGravyShieldPickup } from './gravy-shield.js';
import { drawBellShardPickup } from './bell-shard.js';
import { drawMoonFeatherPickup } from './moon-feather.js';
import { drawLeaves } from './leaves-falling.js';
import { drawHudScoreDistanceLives } from './hud-score-distance-lives.js';

const ZONE_DRAW = [drawZoneFarmyard, drawZoneBarn, drawZoneKitchen, drawZoneForest, drawZoneMoonriseGate];

export function drawWorld(ctx, world) {
  ctx.save();
  if (world.shakeT > 0) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
  }
  ZONE_DRAW[world.zoneIndex](ctx, world);
  for (const s of world.spots) {
    drawHidingSpot(ctx, s);
    drawHidingSpotLabel(ctx, s);
  }
  for (const p of world.pickups) {
    if (p.taken) continue;
    if (p.kind === 'corn') drawCornPickup(ctx, p);
    else if (p.kind === 'feather') drawFeatherPickup(ctx, p);
    else if (p.kind === 'shield') drawGravyShieldPickup(ctx, p);
    else if (p.kind === 'shard') drawBellShardPickup(ctx, p);
    else drawMoonFeatherPickup(ctx, p);
  }
  for (const o of world.obstacles) {
    if (o.kind === 'fence') drawFenceObstacle(ctx, o);
    else if (o.kind === 'oven') drawOvenHazard(ctx, o);
    else if (o.kind === 'knife-fall' || o.kind === 'knife-throw') drawCarvingKnife(ctx, o);
    else if (o.kind === 'mud') drawMudPuddle(ctx, o);
    else if (o.kind === 'pin') drawRollingPin(ctx, o);
    else drawHayBale(ctx, o);
  }
  drawDecoyTurkey(ctx, world);
  drawTurkey(ctx, world);
  if (world.decoyActive) {
    drawFarmer(ctx, world, false, world.decoyX - 70);
  } else {
    drawFarmer(ctx, world, false);
  }
  drawLeaves(ctx, world);
  drawHudScoreDistanceLives(ctx, world);
  drawDecoyButton(ctx, world);
  if (world.msgT > 0 && world.msg) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillStyle = world.msgColor;
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 6;
    ctx.strokeText(world.msg, 640, 210);
    ctx.fillText(world.msg, 640, 210);
    ctx.restore();
  }
  ctx.restore();
}

function drawDecoyButton(ctx, world) {
  if (world.screen !== 'play') return;
  ctx.save();
  ctx.fillStyle = world.decoys > 0 ? 'rgba(201,162,39,0.9)' : 'rgba(120,120,120,0.6)';
  ctx.fillRect(1060, 690, 160, 52);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.strokeRect(1060, 690, 160, 52);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DECOY [C] x' + world.decoys, 1140, 724);
  ctx.restore();
}
