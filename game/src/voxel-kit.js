// Shared primitive kit: every mesh in the game is assembled from these five builders so the
// art stays one consistent chunky-voxel language (Crossy Road read, not scattered primitives).
import * as THREE from 'three';

const materialCache = new Map();

export function mat(color, opts = {}) {
  const o = { ...opts };
  delete o.castShadow; delete o.receiveShadow; delete o.seg; delete o.seg2; delete o.nocache;
  const key = `${color}|${o.emissive ?? ''}|${o.emissiveIntensity ?? ''}|${o.transparent ?? ''}|${o.opacity ?? ''}`;
  if (!opts.nocache && materialCache.has(key)) return materialCache.get(key);
  const m = new THREE.MeshLambertMaterial({ color, ...o });
  if (!opts.nocache) materialCache.set(key, m);
  return m;
}

export function box(parent, w, h, d, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), opts.material ?? mat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = opts.castShadow !== false;
  m.receiveShadow = opts.receiveShadow !== false;
  parent.add(m);
  return m;
}

export function ball(parent, r, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, opts.seg ?? 14, opts.seg2 ?? 10), opts.material ?? mat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = opts.castShadow !== false;
  parent.add(m);
  return m;
}

export function cyl(parent, rTop, rBottom, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, opts.seg ?? 14), opts.material ?? mat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = opts.castShadow !== false;
  parent.add(m);
  return m;
}

export function cone(parent, r, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, opts.seg ?? 10), opts.material ?? mat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = opts.castShadow !== false;
  parent.add(m);
  return m;
}

export function plane(parent, w, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), opts.material ?? mat(color, opts));
  m.position.set(x, y, z);
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function glowRing(parent, inner, outer, color, x, y, z, opacity = 0.6) {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(inner, outer, 36),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity }),
  );
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

export function flatShadow(parent, r, x, z, opacity = 0.32) {
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(r, 24),
    new THREE.MeshBasicMaterial({ color: 0x2a1a10, transparent: true, opacity, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.045, z);
  m.renderOrder = 1;
  parent.add(m);
  return m;
}
