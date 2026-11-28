// Seven obstacle kinds, one builder each, all mapped to the three-lane dodge grid.
// Jumpables: fence, mud, hay-tumble, rolling-pin. Slideables: oven, falling-knife, thrown-knife.
import * as THREE from 'three';
import { box, ball, cyl, cone, mat } from './voxel-kit.js';

export const OBSTACLE_BUILDERS = {
  fence(g, palette) {
    for (const s of [-1, 1]) box(g, 0.42, 2.5, 0.42, palette.fence ?? 0xf3dda8, s * 2.6, 1.25, 0);
    box(g, 6.0, 0.4, 0.32, palette.fenceRail ?? 0xd9b479, 0, 1.85, 0);
    box(g, 6.0, 0.4, 0.32, palette.fenceRail ?? 0xd9b479, 0, 0.95, 0);
    for (const s of [-1, 1]) box(g, 0.3, 2.2, 0.3, 0xe6c98c, s * 1.1, 1.9, 0);
  },
  oven(g) {
    box(g, 6.2, 3.6, 3.0, 0x6d5a52, 0, 1.8, 0);
    box(g, 5.0, 2.2, 0.4, 0x2a1c18, 0, 1.7, -1.55);
    const fire = box(g, 4.4, 1.7, 0.3, 0xff6b2e, 0, 1.6, -1.7, { emissive: 0xff4b12, emissiveIntensity: 1.0 });
    fire.name = 'oven-fire';
    for (const s of [-1, 1]) ball(g, 0.7, 0xffb02e, s * 1.4, 3.4, -1.2, { emissive: 0xff7a1f, emissiveIntensity: 0.9 });
    box(g, 7.0, 0.5, 3.6, 0x8d7a70, 0, 3.7, 0);
  },
  'falling-knife'(g) {
    const blade = box(g, 1.5, 4.6, 0.3, 0xd8dde6, 0, 3.4, 0);
    blade.name = 'knife-blade';
    box(g, 0.9, 1.5, 0.5, 0x5a3a20, 0, 5.9, 0);
    box(g, 1.7, 0.18, 0.36, 0xfff2c0, 0, 3.4, 0.2, { emissive: 0xffe28a, emissiveIntensity: 0.4 });
  },
  'thrown-knife'(g) {
    const blade = box(g, 1.1, 3.2, 0.26, 0xe2e8f0, 0, 2.5, 0);
    blade.name = 'thrown-blade';
    blade.rotation.z = 0.5;
    box(g, 0.7, 1.1, 0.42, 0x5a3a20, 1.0, 1.1, 0);
    for (let i = 0; i < 3; i++) box(g, 2.6, 0.1, 0.08, 0xffffff, -1.6, 3.0 + i * 0.5, 0, { emissive: 0xffffff, emissiveIntensity: 0.5 });
  },
  mud(g) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(3.2, 20), mat(0x4a3626));
    p.rotation.x = -Math.PI / 2; p.position.y = 0.05; g.add(p);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ball(g, 0.34, 0x3a2a1c, Math.cos(a) * 2.2, 0.1, Math.sin(a) * 1.6, { seg: 8, seg2: 6 });
    }
    ball(g, 0.5, 0x5c4430, 0.8, 0.12, -0.6);
  },
  'rolling-pin'(g) {
    const pin = cyl(g, 0.62, 0.62, 6.0, 0xd8b06a, 0, 1.0, 0);
    pin.rotation.z = Math.PI / 2;
    pin.name = 'pin-body';
    for (const s of [-1, 1]) {
      const h = cyl(g, 0.26, 0.26, 1.2, 0x9a7440, s * 3.4, 1.0, 0);
      h.rotation.z = Math.PI / 2;
    }
  },
  'hay-tumble'(g) {
    box(g, 4.4, 3.0, 3.8, 0xe8bf52, 0, 1.5, 0);
    box(g, 4.6, 0.3, 4.0, 0xc9a03e, 0, 1.5, 0);
    box(g, 4.6, 0.3, 4.0, 0xc9a03e, 0, 0.7, 0);
    box(g, 0.3, 3.0, 4.0, 0xc9a03e, 1.4, 1.5, 0);
  },
};

export function buildObstacle(kind, palette) {
  const g = new THREE.Group();
  const fn = OBSTACLE_BUILDERS[kind] ?? OBSTACLE_BUILDERS.fence;
  fn(g, palette);
  g.userData.kind = kind;
  return g;
}
