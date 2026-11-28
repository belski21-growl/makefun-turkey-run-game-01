// The track: three colour-banded lanes receding to a vanishing point, with raised dividers,
// dashes, fence lines and side props. Rebuilt once per run; recycled by moving it backwards.
import * as THREE from 'three';
import { box, plane, mat } from './voxel-kit.js';

export const TRACK_LENGTH = 420;
export const LANE_WIDTH = 7;
export const LANE_X = [-7, 0, 7];

export function buildTrack(parent, palette) {
  const g = new THREE.Group();
  g.name = 'track';
  parent.add(g);

  const base = plane(g, 200, TRACK_LENGTH + 120, palette.ground, 0, 0, 0);
  base.rotation.x = -Math.PI / 2;
  base.position.z = TRACK_LENGTH / 2 - 30;

  for (let i = 0; i < 3; i++) {
    const lane = plane(g, LANE_WIDTH, TRACK_LENGTH, palette.lane[i], LANE_X[i], 0.02, TRACK_LENGTH / 2 - 20);
    lane.rotation.x = -Math.PI / 2;
  }

  // raised lane dividers, high contrast so 3 lanes read at 256 px
  for (const s of [-1, 1]) {
    box(g, 0.55, 0.26, TRACK_LENGTH, palette.divider, s * (LANE_WIDTH / 2), 0.15, TRACK_LENGTH / 2 - 20, { castShadow: false });
    box(g, 0.34, 0.2, TRACK_LENGTH, palette.dash, s * (LANE_WIDTH * 1.5), 0.13, TRACK_LENGTH / 2 - 20, { castShadow: false });
  }

  // lane dashes
  for (let z = 0; z < TRACK_LENGTH; z += 8) {
    for (let i = 0; i < 3; i++) {
      box(g, 0.2, 0.05, 5.4, palette.dash, LANE_X[i] + LANE_WIDTH / 2 - 0.35, 0.055, z, { castShadow: false });
    }
  }

  // outer shoulders
  for (const s of [-1, 1]) {
    box(g, 22, 0.5, TRACK_LENGTH, palette.ground, s * (LANE_WIDTH * 1.5 + 11), 0.25, TRACK_LENGTH / 2 - 20, { castShadow: false });
  }

  g.userData.length = TRACK_LENGTH;
  return g;
}

// Roadside props per zone: rebuilt when the zone changes, so each zone reads as its own place.
export function buildRoadsideProps(parent, zone, palette) {
  const g = new THREE.Group();
  g.name = 'roadside';
  parent.add(g);

  if (zone === 'farmyard') {
    for (let z = -10; z < TRACK_LENGTH; z += 18) {
      for (const s of [-1, 1]) {
        box(g, 0.55, 2.6, 0.55, palette.fence, s * 12.4, 1.3, z);
        box(g, 6.2, 0.34, 0.3, palette.fenceRail, s * 11.6, 1.7, z);
        box(g, 6.2, 0.34, 0.3, palette.fenceRail, s * 11.6, 0.9, z);
      }
    }
    for (let z = 14; z < TRACK_LENGTH; z += 46) {
      box(g, 2.4, 1.7, 2.3, palette.hay, -19, 0.85, z);
      box(g, 2.1, 1.5, 2.1, palette.hay, 19, 0.75, z + 21);
    }
  } else if (zone === 'barn') {
    for (let z = 0; z < TRACK_LENGTH; z += 26) {
      const side = (Math.floor(z / 26) % 2) ? 1 : -1;
      box(g, 3.2, 7.5, 3.2, 0x8a5c36, side * 17, 3.75, z);
      box(g, 2.4, 1.2, 2.4, 0x6b4327, side * 17, 8.2, z);
      // hay loft light beams as thin bright slabs
      box(g, 0.5, 5.2, 0.5, 0xffcf8a, side * 14.5, 4.6, z + 6, { emissive: 0xffa94d, emissiveIntensity: 0.6 });
    }
    for (let z = 20; z < TRACK_LENGTH; z += 60) {
      box(g, 6.5, 4.2, 5.5, 0x7a4d2e, -22, 2.1, z);
    }
  } else if (zone === 'kitchen') {
    // giant table legs, oven stacks, plate piles
    for (let z = 0; z < TRACK_LENGTH; z += 22) {
      for (const s of [-1, 1]) {
        box(g, 2.6, 9.0, 2.6, 0xb9bfae, s * 16, 4.5, z);
        box(g, 4.0, 0.7, 4.0, 0xd8d8c4, s * 16, 9.2, z);
      }
    }
    for (let z = 26; z < TRACK_LENGTH; z += 55) {
      box(g, 5.0, 3.4, 4.2, 0x8d9188, -23, 1.7, z);
      box(g, 4.2, 0.5, 3.4, 0x2a2a28, -23, 3.5, z);
      box(g, 5.6, 0.5, 4.8, 0xb9bfae, 23, 0.25, z + 18);
    }
  } else if (zone === 'forest') {
    for (let z = -10; z < TRACK_LENGTH; z += 11) {
      for (const s of [-1, 1]) {
        const h = 6 + ((z * 7) % 4);
        box(g, 0.8, h, 0.8, 0x3a2a1e, s * (13 + (z % 3)), h / 2, z);
        conePine(g, s * (13 + (z % 3)), h + 2.2, z, palette);
        if (z % 33 === 0) {
          box(g, 0.5, 5.5, 0.5, 0x4a5c46, s * 10.5, 2.75, z + 4);
          box(g, 3.0, 0.4, 0.4, 0x38472f, s * 10, 4.6, z + 4);
        }
      }
    }
  } else {
    // moonrise gate: golden posts, hanging lanterns, standing stones
    for (let z = 0; z < TRACK_LENGTH; z += 30) {
      for (const s of [-1, 1]) {
        cylSimple(g, 0.4, 0.55, 4.4, 0x6a5a7a, s * 13, 2.2, z);
        ballSimple(g, 0.62, 0xffd45c, s * 13, 4.9, z, 0xffb01f);
      }
    }
    for (let z = 15; z < TRACK_LENGTH; z += 45) {
      box(g, 3.4, 6.0, 2.0, 0x4e4260, -20, 3.0, z);
    }
  }
  return g;
}

function conePine(g, x, y, z, palette) {
  const c = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4.4, 8), mat(0x2f4a32));
  c.position.set(x, y, z);
  c.castShadow = true;
  g.add(c);
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.4, 8), mat(0x3a5a3c));
  c2.position.set(x, y + 2.4, z);
  c2.castShadow = true;
  g.add(c2);
}

function cylSimple(g, rt, rb, h, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 10), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  g.add(m);
}

function ballSimple(g, r, color, x, y, z, emissive) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(color, { emissive, emissiveIntensity: 0.8 }));
  m.position.set(x, y, z);
  g.add(m);
}
