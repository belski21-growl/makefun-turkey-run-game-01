// The farmer: straw hat, red shirt, blue overalls, running lean, reaching arm.
// Positioned relative to the turkey so the chase always reads on screen.
import * as THREE from 'three';
import { box, ball, cyl, flatShadow } from './voxel-kit.js';

export function buildFarmer(scale = 1) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  const body = new THREE.Group();
  g.add(body);

  box(body, 2.1, 2.45, 1.45, 0xd13d31, 0, 2.35, 0);        // red shirt
  box(body, 1.7, 1.75, 1.2, 0x315b9a, 0, 0.85, 0);          // blue overalls
  box(body, 0.42, 2.3, 0.34, 0x3b6fb5, -0.55, 2.4, -0.78);  // strap
  box(body, 0.42, 2.3, 0.34, 0x3b6fb5, 0.55, 2.4, -0.78);

  const head = new THREE.Group();
  head.position.set(0, 4.35, -0.1);
  body.add(head);
  box(head, 1.5, 1.5, 1.4, 0xf2c99b, 0, 0, 0);
  box(head, 0.26, 0.2, 0.12, 0x201510, -0.36, 0.1, -0.72);
  box(head, 0.26, 0.2, 0.12, 0x201510, 0.36, 0.1, -0.72);
  box(head, 0.9, 0.2, 0.14, 0x6b3a22, 0, -0.42, -0.7);      // moustache
  cyl(head, 1.5, 1.62, 0.3, 0xe3bb57, 0, 0.9, 0);           // hat brim
  cyl(head, 0.92, 1.02, 0.8, 0xdcae47, 0, 1.28, 0);         // hat crown
  box(head, 1.72, 0.16, 0.16, 0x8a5a2a, 0, 0.98, 0);        // hat band

  // arms: right arm reaches forward at the turkey
  const armL = new THREE.Group();
  armL.position.set(-1.25, 3.0, 0);
  body.add(armL);
  box(armL, 0.62, 1.9, 0.62, 0xd13d31, 0, -0.85, 0);
  box(armL, 0.55, 0.55, 0.55, 0xf2c99b, 0, -1.95, 0);

  const armR = new THREE.Group();
  armR.position.set(1.25, 3.0, 0);
  body.add(armR);
  box(armR, 0.62, 1.9, 0.62, 0xd13d31, 0, -0.85, 0);
  box(armR, 0.55, 0.55, 0.55, 0xf2c99b, 0, -1.95, 0);

  const legL = new THREE.Group();
  legL.position.set(-0.5, 0, 0);
  body.add(legL);
  box(legL, 0.56, 1.5, 0.6, 0x2c3c5e, 0, -0.7, 0);

  const legR = new THREE.Group();
  legR.position.set(0.5, 0, 0);
  body.add(legR);
  box(legR, 0.56, 1.5, 0.6, 0x2c3c5e, 0, -0.7, 0);

  // pitchfork in the right hand, the classic angry farmer prop
  const fork = new THREE.Group();
  fork.position.set(0, -2.05, 0);
  armR.add(fork);
  cyl(fork, 0.09, 0.09, 2.6, 0x8a5a2a, 0, -0.4, 0);
  for (const s of [-1, 0, 1]) box(fork, 0.11, 0.62, 0.11, 0xc9ccd4, s * 0.22, 0.95, 0);

  const shadow = flatShadow(g, 1.5, 0, 0, 0.3);

  g.userData.parts = { body, head, armL, armR, legL, legR, shadow };
  return g;
}

export function poseFarmer(farmer, { phase = 0, chasing = true, panic = 0 }) {
  const p = farmer.userData.parts;
  const swing = Math.sin(phase);
  p.legL.rotation.x = swing * 0.62;
  p.legR.rotation.x = -swing * 0.62;
  p.armL.rotation.x = -swing * 0.55 - 0.3;
  p.armR.rotation.x = swing * 0.4 - (chasing ? 1.32 : 0.2);
  p.body.rotation.x = chasing ? 0.2 + panic * 0.12 : 0.02;
  p.body.rotation.z = chasing ? Math.sin(phase * 2) * 0.05 : 0;
  p.head.rotation.x = chasing ? -0.1 : 0.05;
  p.shadow.material.opacity = 0.3;
}
