// Wattle: the turkey. Chunky voxel build reusing the cover-proven silhouette
// (big cream head, red wattle, fanned tail, splayed wings) with walk/jump/slide poses.
import * as THREE from 'three';
import { box, ball, cone, cyl, flatShadow, mat } from './voxel-kit.js';

export function buildTurkey(scale = 1) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  const body = new THREE.Group();
  body.name = 'body';
  g.add(body);

  box(body, 3.5, 2.9, 3.0, 0x9c5428, 0, 1.55, 0);          // torso
  box(body, 3.1, 0.55, 2.7, 0xb4622f, 0, 2.95, 0.05);      // back highlight plate

  // tail fan, three tones, fanned behind
  // Tail fan sits low and wide behind the body so the head always clears it in chase view.
  for (let i = -3; i <= 3; i++) {
    const tone = [0x7a3c20, 0x9c4d28, 0xb4622f][Math.abs(i) % 3];
    const t = box(body, 0.86, 2.1 + (3 - Math.abs(i)) * 0.30, 0.6, tone, i * 0.92, 2.55, 1.72);
    t.rotation.z = i * 0.13;
    t.rotation.x = -0.22;
  }

  // wings, splayed
  const wingL = box(body, 2.5, 0.7, 1.5, 0x8a4a22, -2.15, 1.85, 0.1); wingL.rotation.z = 0.5;
  const wingR = box(body, 2.5, 0.7, 1.5, 0x8a4a22, 2.15, 1.85, 0.1); wingR.rotation.z = -0.5;

  // neck + head
  const neck = cyl(body, 0.62, 0.78, 1.5, 0xe8d2b0, 0, 3.9, -0.55);
  const head = new THREE.Group();
  head.name = 'head';
  head.position.set(0, 4.75, -0.75);
  body.add(head);
  ball(head, 1.16, 0xf6e2c4, 0, 0, 0);
  // snood + beak + eyes
  const beak = cone(head, 0.44, 0.95, 0xffb32e, 0, -0.1, -1.02);
  beak.rotation.x = -Math.PI / 2;
  ball(head, 0.42, 0xda3129, 0.02, -0.62, -0.78, { seg: 10, seg2: 8 });   // wattle
  ball(head, 0.17, 0xda3129, 0.0, 0.5, -0.95, { seg: 8, seg2: 6 });      // snood
  for (const s of [-1, 1]) {
    ball(head, 0.21, 0x201510, s * 0.44, 0.16, -0.98, { seg: 8, seg2: 6 });
    ball(head, 0.07, 0xfff8e0, s * 0.5, 0.24, -1.05, { seg: 6, seg2: 4 });
  }

  // legs
  const legs = new THREE.Group();
  legs.name = 'legs';
  g.add(legs);
  for (const s of [-1, 1]) {
    box(legs, 0.42, 1.0, 0.42, 0xe89c32, s * 0.72, 0.5, -0.1);
    box(legs, 0.72, 0.28, 0.95, 0xf0a634, s * 0.72, 0.14, -0.35);
  }

  const shadow = flatShadow(g, 1.9, 0, 0.1, 0.34);
  shadow.name = 'shadow';

  g.userData.parts = { body, head, wingL, wingR, legs, shadow };
  return g;
}

// Pose driver: walkPhase advances with speed, jumpT/slideT come from the simulation.
export function poseTurkey(turkey, { walkPhase = 0, jumpT = 0, slideT = 0, lean = 0 }) {
  const p = turkey.userData.parts;
  const airborne = jumpT > 0;
  const sliding = slideT > 0 && !airborne;

  if (airborne) {
    const k = Math.sin((jumpT / 0.72) * Math.PI);
    turkey.position.y = k * 2.5;
    p.body.rotation.x = -0.22 - k * 0.16;
    p.body.rotation.z = 0;
    p.legs.position.y = k * 0.5;
    p.wingL.rotation.z = 1.05;
    p.wingR.rotation.z = -1.05;
    p.shadow.scale.setScalar(1 - k * 0.32);
    p.shadow.material.opacity = 0.34 - k * 0.14;
  } else if (sliding) {
    turkey.position.y = 0;
    p.body.rotation.x = 0.62;
    p.body.position.y = 0.75;
    p.body.scale.set(1, 0.72, 1);
    p.wingL.rotation.z = 0.16;
    p.wingR.rotation.z = -0.16;
    p.shadow.scale.setScalar(1.1);
    p.shadow.material.opacity = 0.36;
  } else {
    const bob = Math.sin(walkPhase * 2) * 0.16;
    turkey.position.y = bob * 0.4;
    p.body.rotation.x = -0.06 + lean * 0.2;
    p.body.rotation.z = Math.sin(walkPhase) * 0.05;
    p.body.position.y = 0;
    p.body.scale.set(1, 1, 1);
    p.wingL.rotation.z = 0.5 + Math.sin(walkPhase * 2) * 0.12;
    p.wingR.rotation.z = -0.5 - Math.sin(walkPhase * 2) * 0.12;
    p.legs.position.y = 0;
    p.head.rotation.x = Math.sin(walkPhase * 2 + 1) * 0.06;
    p.shadow.scale.setScalar(1);
    p.shadow.material.opacity = 0.34;
  }
}
