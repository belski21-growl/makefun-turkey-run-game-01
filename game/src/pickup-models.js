// Five pickup types plus the bell-shard assembly HUD state. Pickups sit as breadcrumb trails
// in a lane, floating and spinning, so the route reads before the obstacle arrives.
import * as THREE from 'three';
import { box, ball, cyl, cone, mat, glowRing } from './voxel-kit.js';

export const PICKUP_BUILDERS = {
  corn(g) {
    const cob = cyl(g, 0.42, 0.5, 1.5, 0xffc93c, 0, 0, 0, { emissive: 0x8a6200, emissiveIntensity: 0.35 });
    cob.rotation.z = 0.25;
    for (let i = 0; i < 4; i++) box(g, 0.9, 0.18, 0.18, 0xe0a828, 0, -0.5 + i * 0.34, 0.28);
    cone(g, 0.42, 0.7, 0x7fbf4a, 0, 1.0, 0);
    cone(g, 0.3, 0.6, 0x7fbf4a, 0.3, 0.95, 0.1).rotation.z = 0.5;
  },
  feather(g) {
    const q = box(g, 0.3, 1.8, 0.12, 0xfff4d8, 0, 0, 0, { emissive: 0x8a7a40, emissiveIntensity: 0.4 });
    q.rotation.z = 0.3;
    box(g, 0.5, 0.9, 0.1, 0xffe0a0, 0.14, 0.4, 0).rotation.z = 0.3;
    cyl(g, 0.05, 0.05, 1.9, 0xdcc9a0, -0.12, -0.1, 0).rotation.z = 0.3;
  },
  'gravy-shield'(g) {
    box(g, 2.1, 2.1, 0.34, 0xffb84d, 0, 0, 0, { emissive: 0x8a5200, emissiveIntensity: 0.45 });
    box(g, 1.4, 1.4, 0.5, 0xfff0c0, 0, 0, 0.1, { emissive: 0x8a6a20, emissiveIntensity: 0.3 });
    glowRing(g, 1.15, 1.45, 0xffe9a0, 0, 0, 0.3, 0.5);
  },
  'bell-shard'(g) {
    const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.62), mat(0xffd65c, { emissive: 0xa87600, emissiveIntensity: 0.85 }));
    sh.scale.set(0.7, 1.25, 0.7);
    g.add(sh);
    glowRing(g, 0.86, 1.16, 0xffe9a0, 0, 0, 0.2, 0.42);
  },
  'moon-feather'(g) {
    const q = box(g, 0.34, 2.2, 0.14, 0xcfe6ff, 0, 0, 0, { emissive: 0x6a9ac8, emissiveIntensity: 0.85 });
    q.rotation.z = -0.25;
    for (let i = 0; i < 3; i++) glowRing(g, 1.0 + i * 0.3, 1.16 + i * 0.3, 0x9fd0ff, 0, 0, 0, 0.34 - i * 0.08);
  },
};

export function buildPickup(kind) {
  const g = new THREE.Group();
  (PICKUP_BUILDERS[kind] ?? PICKUP_BUILDERS.corn)(g);
  g.userData.kind = kind;
  g.userData.spin = Math.random() * Math.PI * 2;
  return g;
}
