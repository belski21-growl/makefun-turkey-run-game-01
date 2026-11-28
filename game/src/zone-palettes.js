// Per-zone palettes. Each zone gets its own sky, ground, lane, prop and rim colours so the
// contact sheet reads five distinct places instead of one monotone brown corridor.
export const ZONE_PALETTES = {
  farmyard: {
    sky: 0xe58a55, fog: 0xe58a55, fogNear: 70, fogFar: 190,
    ground: 0x9a6c3c, lane: [0xa9753f, 0xd9a45e, 0xa9753f],
    divider: 0xfff0c8, dash: 0xf6e6b8,
    hemiSky: 0xffe9c8, hemiGround: 0x6a4c34, sun: 0xffdfa8, sunIntensity: 2.2,
    fence: 0xf3dda8, fenceRail: 0xd9b479, hay: 0xefc65b, accent: 0xffb32e,
    label: 'FARMYARD',
  },
  barn: {
    sky: 0x7c4a3a, fog: 0x6d3f30, fogNear: 55, fogFar: 165,
    ground: 0x4a3427, lane: [0x5c3f2d, 0x7a5236, 0x5c3f2d],
    divider: 0xffcf8a, dash: 0xd9a45e,
    hemiSky: 0xffcb8a, hemiGround: 0x2c1c14, sun: 0xffb469, sunIntensity: 2.0,
    fence: 0x8a5c36, fenceRail: 0x6b4327, hay: 0xd9a441, accent: 0xff8a3d,
    label: 'BARN',
  },
  kitchen: {
    sky: 0x2f3d4a, fog: 0x2f3d4a, fogNear: 50, fogFar: 150,
    ground: 0x9aa39a, lane: [0xb9bfae, 0xd8d8c4, 0xb9bfae],
    divider: 0xfff6df, dash: 0xe8e2c8,
    hemiSky: 0xfff2d8, hemiGround: 0x4a4a44, sun: 0xfff0c8, sunIntensity: 2.1,
    fence: 0xc9c3a8, fenceRail: 0x9a9a86, hay: 0xc4a34a, accent: 0xff6b2e,
    label: 'KITCHEN',
  },
  forest: {
    sky: 0x1e2f44, fog: 0x1b2c40, fogNear: 40, fogFar: 140,
    ground: 0x243424, lane: [0x2c3f2c, 0x3a4f36, 0x2c3f2c],
    divider: 0x9fbf8a, dash: 0x7a9a68,
    hemiSky: 0x9fc4d8, hemiGround: 0x14201a, sun: 0xa8c8e0, sunIntensity: 1.35,
    fence: 0x4a5c46, fenceRail: 0x38472f, hay: 0x8a7a3a, accent: 0x8fd0a8,
    label: 'FOREST',
  },
  'moonrise-gate': {
    sky: 0x2a2440, fog: 0x241f38, fogNear: 45, fogFar: 155,
    ground: 0x3a3348, lane: [0x463c58, 0x584a6c, 0x463c58],
    divider: 0xffd98a, dash: 0xd9b86a,
    hemiSky: 0xc4b8e0, hemiGround: 0x1a1626, sun: 0xffe6b0, sunIntensity: 1.6,
    fence: 0x6a5a7a, fenceRail: 0x4e4260, hay: 0xb8a04a, accent: 0xffd45c,
    label: 'MOONRISE GATE',
  },
};

export function paletteForZone(zone) {
  return ZONE_PALETTES[zone] ?? ZONE_PALETTES.farmyard;
}

// Smooth blend between the current and next zone palette over a 40 m approach band,
// so crossing 300 m does not snap the sky.
export function blendedPalette(zone, zoneProgress) {
  const order = ['farmyard', 'barn', 'kitchen', 'forest', 'moonrise-gate'];
  const i = order.indexOf(zone);
  if (i < 0 || i === order.length - 1) return paletteForZone(zone);
  const next = ZONE_PALETTES[order[i + 1]];
  const cur = ZONE_PALETTES[zone];
  const t = Math.max(0, Math.min(1, (zoneProgress - 0.9) / 0.1));
  if (t <= 0) return cur;
  return {
    ...cur,
    sky: mixHex(cur.sky, next.sky, t),
    fog: mixHex(cur.fog, next.fog, t),
    ground: mixHex(cur.ground, next.ground, t),
    sun: mixHex(cur.sun, next.sun, t),
    hemiSky: mixHex(cur.hemiSky, next.hemiSky, t),
    fogNear: cur.fogNear + (next.fogNear - cur.fogNear) * t,
    fogFar: cur.fogFar + (next.fogFar - cur.fogFar) * t,
    sunIntensity: cur.sunIntensity + (next.sunIntensity - cur.sunIntensity) * t,
  };
}

export function mixHex(a, b, t) {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return (Math.round(ar + (br - ar) * t) << 16) |
         (Math.round(ag + (bg - ag) * t) << 8) |
         Math.round(ab + (bb - ab) * t);
}
