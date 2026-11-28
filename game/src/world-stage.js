// World assembly: renderer, camera chase rig, lights, sky, gate, and the zone-aware prop system.
// Nothing here decides gameplay; it only draws what simulation-core.js reports.
import * as THREE from 'three';
import { paletteForZone, blendedPalette } from './zone-palettes.js';
import { buildTrack, buildRoadsideProps, LANE_X } from './track-lanes.js';
import { buildObstacle } from './obstacle-models.js';
import { buildPickup } from './pickup-models.js';
import { box, ball, cyl, glowRing, cone, mat } from './voxel-kit.js';
import { GOAL_M } from './simulation-core.js';

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(1280, 800, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

export function createWorld(scene, palette) {
  scene.background = new THREE.Color(palette.sky);
  scene.fog = new THREE.Fog(palette.fog, palette.fogNear, palette.fogFar);

  const hemi = new THREE.HemisphereLight(palette.hemiSky, palette.hemiGround, 1.05);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(palette.sun, palette.sunIntensity);
  sun.position.set(-34, 46, -26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const cam = sun.shadow.camera;
  cam.left = -46; cam.right = 46; cam.top = 46; cam.bottom = -46; cam.near = 1; cam.far = 180;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  scene.add(sun.target);

  const camera = new THREE.PerspectiveCamera(58, 1280 / 800, 0.1, 400);
  camera.position.set(0, 10.0, -15.5);
  camera.lookAt(0, 4.2, 22);

  return { hemi, sun, camera };
}

// Chase camera follows the lane smoothly and pulls back slightly at speed.
export function chaseCamera(camera, targetX, targetY, speedNorm) {
  const px = camera.position.x + (targetX * 0.55 - camera.position.x) * 0.09;
  camera.position.x = px;
  camera.position.y = 10.0 + Math.sin(performance.now() * 0.0014) * 0.06;
  camera.position.z = -15.5 - speedNorm * 1.2;
  camera.lookAt(px * 0.35, 4.2, 22);
}

// Moonrise Gate: the goal, visible from far away, with the bell that Wattle rings.
export function buildGate(palette) {
  const g = new THREE.Group();
  g.name = 'moonrise-gate';
  const stone = 0x5a4a68;
  for (const s of [-1, 1]) {
    box(g, 2.4, 15, 2.4, stone, s * 11, 7.5, 0);
    box(g, 3.2, 1.0, 3.2, 0x6f5c80, s * 11, 15.4, 0);
    box(g, 3.2, 1.0, 3.2, 0x6f5c80, s * 11, 0.6, 0);
  }
  box(g, 26, 2.2, 2.8, 0x6f5c80, 0, 16.4, 0);
  // glowing arch
  const archGlow = glowRing(g, 9.2, 10.4, 0xffd98a, 0, 11.5, 0.01, 0.3);
  archGlow.scale.set(1.3, 0.9, 1);

  const bell = new THREE.Group();
  bell.position.set(0, 11.6, 0);
  g.add(bell);
  // Bell silhouette: dome shoulder, flared skirt, lip ring, clapper. Reads as a bell
  // even at strip scale, which is the cover's job.
  const gold = new THREE.MeshBasicMaterial({ color: 0xffd049 });
  const bellBody = cyl(bell, 2.35, 4.5, 5.2, 0xffd95b, 0, 0, 0, { material: gold, seg: 20 });
  bellBody.name = 'bell-body';
  ball(bell, 2.4, 0xffe37a, 0, 2.5, 0, { material: new THREE.MeshBasicMaterial({ color: 0xffe37a }), seg: 20, seg2: 14 });
  cyl(bell, 0.62, 0.62, 1.5, 0xffe9a0, 0, 3.9, 0, { material: new THREE.MeshBasicMaterial({ color: 0xffe9a0 }) });
  cyl(bell, 4.9, 4.9, 0.8, 0xf0b32e, 0, -2.9, 0, { material: new THREE.MeshBasicMaterial({ color: 0xf0b32e }), seg: 20 });
  ball(bell, 1.15, 0xf0b32e, 0, -3.9, 0, { material: new THREE.MeshBasicMaterial({ color: 0xf0b32e }) });
  glowRing(bell, 5.6, 6.6, 0xfff0b0, 0, 0, -0.2, 0.34);
  g.userData.bell = bellBody;

  // side rails leading to the gate, so it reads as the destination
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) box(g, 1.0, 1.4 + i * 0.2, 1.0, 0x6f5c80, s * (16 + i * 2.4), 0.7 + i * 0.1, -4 - i * 3);
  }
  return g;
}

// Progressively build/destroy obstacle + pickup meshes from the sim's event lists.
export function createEventField(scene, palette) {
  const group = new THREE.Group();
  group.name = 'events';
  scene.add(group);
  const obstacles = new Map();
  const pickups = new Map();

  return {
    group,
    sync(run, dist, paletteNow) {
      const ahead = 130;
      for (const o of run.obstacles) {
        const dz = o.m - dist;
        const key = `${o.m}|${o.lane}|${o.kind}`;
        if (dz > -14 && dz < ahead) {
          if (!obstacles.has(key)) {
            const mesh = buildObstacle(o.kind, paletteNow);
            mesh.position.set(LANE_X[o.lane], 0, dz);
            group.add(mesh);
            obstacles.set(key, mesh);
          }
        } else if (obstacles.has(key) && (dz <= -14 || dz >= ahead)) {
          group.remove(obstacles.get(key));
          obstacles.delete(key);
        }
      }
      for (const p of run.pickups) {
        const dz = p.m - dist;
        const key = `p|${p.m}|${p.lane}|${p.kind}`;
        if (!p.taken && dz > -10 && dz < ahead) {
          if (!pickups.has(key)) {
            const mesh = buildPickup(p.kind);
            mesh.position.set(LANE_X[p.lane], 1.7, dz);
            group.add(mesh);
            pickups.set(key, mesh);
          }
        } else if (pickups.has(key)) {
          group.remove(pickups.get(key));
          pickups.delete(key);
        }
      }
    },
    clear() {
      for (const m of obstacles.values()) group.remove(m);
      for (const m of pickups.values()) group.remove(m);
      obstacles.clear(); pickups.clear();
    },
    animate(t) {
      for (const m of pickups.values()) {
        m.rotation.y = t * 2.2 + (m.userData.spin ?? 0);
        m.position.y = 1.7 + Math.sin(t * 3 + (m.userData.spin ?? 0)) * 0.24;
      }
    },
  };
}

// Sky dressing per zone: sun disc, moon, clouds, or lantern strings.
export function buildSkyDressing(scene, zone, palette) {
  const g = new THREE.Group();
  g.name = 'sky-dressing';
  scene.add(g);
  if (zone === 'forest' || zone === 'moonrise-gate') {
    const moon = new THREE.Mesh(new THREE.CircleGeometry(9.5, 32), new THREE.MeshBasicMaterial({ color: 0xf3ecd0 }));
    moon.position.set(26, 52, 240);
    g.add(moon);
    const halo = new THREE.Mesh(new THREE.RingGeometry(10.4, 15.5, 40), new THREE.MeshBasicMaterial({ color: 0xd8e6ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide }));
    halo.position.set(26, 52, 239.6); g.add(halo);
    for (let i = 0; i < 26; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.5 + (i % 3) * 0.2, 6, 5), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }));
      s.position.set(-90 + (i * 7.6) % 180, 44 + (i * 13) % 36, 230 + (i % 4) * 4);
      g.add(s);
    }
  } else {
    const sun = new THREE.Mesh(new THREE.CircleGeometry(13, 34), new THREE.MeshBasicMaterial({ color: 0xffe6a8 }));
    sun.position.set(-46, 48, 250); g.add(sun);
    for (let i = 0; i < 7; i++) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(6 + (i % 3) * 3, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd2a8, transparent: true, opacity: 0.42 }));
      c.scale.set(1.7, 0.55, 1);
      c.position.set(-78 + i * 24, 34 + (i % 4) * 5, 214 + (i % 3) * 10);
      g.add(c);
    }
  }
  return g;
}

export { paletteForZone, blendedPalette, LANE_X, GOAL_M, mat, box, ball, cyl, cone, glowRing };
