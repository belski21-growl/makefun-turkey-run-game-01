// Pardon Run — parallax background: picks the zone painter for the current
// distance and scrolls the ground beneath Wattle's feet.
import { drawZoneFarmyard } from './zone-farmyard.js';
import { drawZoneBarn } from './zone-barn.js';
import { drawZoneKitchen } from './zone-kitchen.js';
import { drawZoneForestGate } from './zone-forest-gate.js';
import { zoneIndexForDistance, PARDON_RUN_CONFIG } from './config.js';

const ZONE_PAINTERS = [drawZoneFarmyard, drawZoneBarn, drawZoneKitchen, drawZoneForestGate];

export function drawParallaxBackground(ctx, state, scrollX) {
  ZONE_PAINTERS[zoneIndexForDistance(state.distanceM)](ctx, state.time, scrollX);
  // Ground strip, always under the turkey.
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(0, PARDON_RUN_CONFIG.groundY + 14, 1280, 126);
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(0, PARDON_RUN_CONFIG.groundY + 14, 1280, 6);
}
