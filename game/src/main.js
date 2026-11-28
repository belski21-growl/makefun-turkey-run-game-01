// Entry point. Boots the renderer, owns the run loop, and implements staged shots
// (?shot=start|play|gate|escaped|caught&seed=1) whose numbers come from simulation-core.js,
// never from hand-typed values.
import * as THREE from 'three';
import { newRun, step, autoInput, DT } from './simulation-core.js';
import { createRenderer, createWorld, createEventField, buildGate, buildSkyDressing, chaseCamera } from './world-stage.js';
import { paletteForZone, blendedPalette } from './zone-palettes.js';
import { buildTrack, buildRoadsideProps, LANE_X } from './track-lanes.js';
import { buildTurkey, poseTurkey } from './turkey-model.js';
import { buildFarmer, poseFarmer } from './farmer-model.js';
import { createHud } from './hud-overlay.js';
import { attachKeyboard, readInput, consumePressed, clearKeys } from './input-keyboard.js';
import { sfx } from './synth-audio.js';
import { STAGE_SHOTS, applyShotState } from './shot-staging.js';

const canvas = document.getElementById('view');
const renderer = createRenderer(canvas);
const scene = new THREE.Scene();
const palette0 = paletteForZone('farmyard');
const world = createWorld(scene, palette0);

// ---- static world pieces -------------------------------------------------
const track0 = buildTrack(scene, palette0);
let track = track0;
let roadside = buildRoadsideProps(scene, 'farmyard', palette0);
let roadsideZone = 'farmyard';

const gate = buildGate(palette0);
gate.position.set(0, 0, 0);
gate.visible = false;
scene.add(gate);

let skyDressing = buildSkyDressing(scene, 'farmyard', palette0);
let skyZone = 'farmyard';

const turkey = buildTurkey(1.0);
turkey.position.set(0, 0, 0);
turkey.rotation.y = Math.PI - 0.72;   // face down-track (+Z) but hold a three-quarter back view so the head reads
scene.add(turkey);

const farmer = buildFarmer(1.0);
scene.add(farmer);

const events = createEventField(scene, palette0);
const hud = createHud();

const titleEl = document.getElementById('title');
const endEl = document.getElementById('end');
const decoyBtn = document.getElementById('hud-decoy');

// ---- run state -----------------------------------------------------------
const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const seed = Number(params.get('seed') ?? 1) || 1;
const STAGED = Boolean(shotName);

let run = newRun(seed);
let state = STAGED ? 'play' : 'title';
let walkPhase = 0;
let cameraX = 0;

attachKeyboard(window);
decoyBtn.addEventListener('click', () => { if (state === 'play') run.__decoyClick = true; });
canvas.addEventListener('click', () => {
  if (state === 'title') startRun();
  else if (state === 'end') startRun();
});
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === ' ' && state === 'title') { e.preventDefault(); startRun(); }
  if (k === 'r' && state === 'end') startRun();
  if (k === 'e' && state === 'play' && run.bellAssembled && !run.bellRung) {
    // handled inside input read; sfx below
  }
});

function startRun() {
  run = newRun(seed);
  state = 'play';
  walkPhase = 0;
  titleEl.classList.remove('on');
  endEl.classList.remove('on');
  hud.show(true);
  events.clear();
  clearKeys();
  sfx.gobble();
}

function finishRun() {
  state = 'end';
  const win = run.mode === 'escaped';
  endEl.classList.add('on');
  endEl.classList.toggle('win', win);
  endEl.classList.toggle('lose', !win);
  document.getElementById('end-title').textContent = win ? 'ESCAPED!' : 'CAUGHT!';
  document.getElementById('end-line').textContent = win
    ? 'Wattle rang the Pardon Bell and is free!'
    : `The farmer caught Wattle at ${Math.floor(run.dist)} m.`;
  document.getElementById('end-score-val').textContent = String(Math.round(run.score)).padStart(6, '0');
  document.getElementById('end-stats').textContent =
    `Best combo x${Math.max(1, run.bestCombo)} - ${run.nearMiss} near misses - ${run.corn} corn`;
  win ? sfx.escape() : sfx.caught();
}

// ---- zone stream --------------------------------------------------------
function applyZonePalette(dist) {
  const zone = dist < 600 ? 'farmyard' : dist < 1200 ? 'barn' : dist < 1800 ? 'kitchen' : dist < 2400 ? 'forest' : 'moonrise-gate';
  const zp = (dist % 600) / 600;
  const pal = blendedPalette(zone, zp);
  scene.background.setHex(pal.sky);
  scene.fog.color.setHex(pal.fog);
  scene.fog.near = pal.fogNear;
  scene.fog.far = pal.fogFar;
  world.hemi.color.setHex(pal.hemiSky);
  world.hemi.groundColor.setHex(pal.hemiGround);
  world.sun.color.setHex(pal.sun);
  world.sun.intensity = pal.sunIntensity;
  if (zone !== roadsideZone) {
    scene.remove(roadside);
    roadsideZone = zone;
    roadside = buildRoadsideProps(scene, zone, pal);
  }
  if (zone !== skyZone) {
    scene.remove(skyDressing);
    skyZone = zone;
    skyDressing = buildSkyDressing(scene, zone, pal);
    skyDressing.position.z = 0;
  }
  return { zone, pal };
}

// ---- staged shots -------------------------------------------------------
if (STAGED) {
  const staged = applyShotState(run, shotName, seed);
  run = staged.run;
  state = staged.state;
  forceZoneVisual(run.dist);
  hud.show(true);
  titleEl.classList.toggle('on', shotName === 'start');
  if (shotName === 'start') hud.show(false);
  events.sync(run, run.dist, paletteForZone(zoneName(run.dist)));
  if (shotName === 'escaped' || shotName === 'caught') {
    // Show the real end-screen overlay on the staged end shots.
    const win = shotName === 'escaped';
    endEl.classList.add('on');
    endEl.classList.toggle('win', win);
    endEl.classList.toggle('lose', !win);
    document.getElementById('end-title').textContent = win ? 'ESCAPED!' : 'CAUGHT!';
    document.getElementById('end-line').textContent = win
      ? 'Wattle rang the Pardon Bell and is free!'
      : `The farmer caught Wattle at ${Math.floor(run.dist)} m.`;
    document.getElementById('end-score-val').textContent = String(Math.round(run.score)).padStart(6, '0');
    document.getElementById('end-stats').textContent =
      `Best combo x${Math.max(1, run.bestCombo)} - ${run.nearMiss} near misses - ${run.corn} corn`;
  }
  renderFrame(true);
  window.__shotReady = true;
}

function zoneName(dist) {
  if (dist < 600) return 'farmyard';
  if (dist < 1200) return 'barn';
  if (dist < 1800) return 'kitchen';
  if (dist < 2400) return 'forest';
  return 'moonrise-gate';
}

// Apply a zone palette immediately (used for staged shots where the loop is frozen).
function forceZoneVisual(dist) {
  const zone = zoneName(dist);
  const pal = paletteForZone(zone);
  scene.background.setHex(pal.sky);
  scene.fog.color.setHex(pal.fog);
  scene.fog.near = pal.fogNear;
  scene.fog.far = pal.fogFar;
  world.hemi.color.setHex(pal.hemiSky);
  world.hemi.groundColor.setHex(pal.hemiGround);
  world.sun.color.setHex(pal.sun);
  world.sun.intensity = pal.sunIntensity;
  scene.remove(roadside); scene.remove(track); scene.remove(skyDressing);
  roadsideZone = zone; skyZone = zone;
  roadside = buildRoadsideProps(scene, zone, pal);
  track = buildTrack(scene, pal);
  skyDressing = buildSkyDressing(scene, zone, pal);
}

// ---- frame render ------------------------------------------------------
let last = performance.now();

function renderFrame(staged = false, dtMs = 16.6) {
  const dt = staged ? 0 : Math.min(dtMs / 1000, 0.05);

  if (state === 'play' && !staged) {
    let input = readInput();
    if (run.__decoyClick) { input.decoy = true; run.__decoyClick = false; }
    const prevEvents = run.events.length;
    step(run, input, dt);
    consumePressed();
    handleEvents(run.events.slice(prevEvents));
    if (run.mode !== 'running') finishRun();
  }

  walkPhase += dt * (state === 'play' ? 9 : 1.6) * (1 + (run.combo || 0) * 0.02);

  const dist = run.dist;
  const zone = zoneName(dist);
  const zp = (dist % 600) / 600;
  const pal = blendedPalette(zone, zp);

  if (!staged) {
    scene.background.setHex(pal.sky);
    scene.fog.color.setHex(pal.fog);
    scene.fog.near = pal.fogNear;
    scene.fog.far = pal.fogFar;
    world.hemi.color.setHex(pal.hemiSky);
    world.hemi.groundColor.setHex(pal.hemiGround);
    world.sun.color.setHex(pal.sun);
    world.sun.intensity = pal.sunIntensity;
    if (zone !== roadsideZone) {
      scene.remove(roadside);
      scene.remove(track);
      roadsideZone = zone;
      roadside = buildRoadsideProps(scene, zone, pal);
      track = buildTrack(scene, pal);
    }
    if (zone !== skyZone) {
      scene.remove(skyDressing);
      skyZone = zone;
      skyDressing = buildSkyDressing(scene, zone, pal);
    }
  }

  // Gate appears ahead as the goal gets close; the start shot always shows it so the
  // cover frame carries the destination (bell) the brief requires.
  const goalRemaining = 3000 - dist;
  const isGateShot = shotName === 'gate';
  if (goalRemaining < 220 || (staged && shotName === 'start') || (staged && isGateShot)) {
    gate.visible = true;
    gate.position.z = staged && shotName === 'start' ? 40 : isGateShot ? 30 : goalRemaining;
    gate.position.y = staged && shotName === 'start' ? -3.2 : 0;   // drop the bell clear of the title banners
    gate.scale.setScalar(staged && shotName === 'start' ? 0.8 : isGateShot ? 0.95 : 1);
    const ring = run.bellRung ? 1 + Math.sin(performance.now() * 0.008) * 0.08 : 1;
    gate.userData.bell.scale.setScalar(ring);
  } else {
    gate.visible = false;
    gate.scale.setScalar(1);
  }

  const laneX = LANE_X[run.lane];
  turkey.position.x += (laneX - turkey.position.x) * (staged ? 1 : 0.22);
  poseTurkey(turkey, {
    walkPhase,
    jumpT: run.jumpT,
    slideT: run.slideT,
    lean: Math.min(1, run.combo / 8),
  });
  if (staged && run.__pose) poseTurkey(turkey, run.__pose);

  // Farmer sits behind the turkey, its on-screen size driven by the sim gap.
  const gap = run.farmerGap;
  let farmerZ = run.__farmerZ ?? (-6 - gap * 0.55);
  if (staged && shotName === 'play') farmerZ = -2.5;      // pursuer visible just behind Wattle
  if (staged && shotName === 'gate') farmerZ = -4.5;
  if (staged && shotName === 'caught') farmerZ = 3.0;      // standing over Wattle
  farmer.position.set((staged && shotName === 'caught') ? 4.0 : (staged && shotName === 'play') ? -9.0 : (run.__farmerX ?? laneX * 1.25 + 5.0), -0.2, farmerZ);
  farmer.scale.setScalar(staged && shotName === 'play' ? 0.72 : 1.0);
  farmer.rotation.y = Math.PI - 0.28;   // model faces -Z; the chase runs toward +Z
  poseFarmer(farmer, { phase: walkPhase * 1.15, chasing: true, panic: Math.max(0, (10 - gap) / 10) });
  if (run.farmerMode === 'decoy' || run.farmerMode === 'repelled') {
    farmer.position.z -= 6;
    farmer.rotation.y = 0.5;
  }

  events.sync(run, dist, pal);
  events.animate(performance.now() / 1000);

  chaseCamera(world.camera, laneX, turkey.position.y, 0.4);
  if (staged && run.__cam) {
    world.camera.position.set(...run.__cam.pos);
    world.camera.lookAt(...run.__cam.look);
  }

  hud.update(run);
  renderer.render(scene, world.camera);
}

function handleEvents(evts) {
  for (const e of evts) {
    const [kind, a] = e;
    if (kind === 'jump') sfx.jump();
    else if (kind === 'slide') sfx.slide();
    else if (kind === 'lane') sfx.lane();
    else if (kind === 'dodge') sfx.corn();
    else if (kind === 'decoy') sfx.decoy();
    else if (kind === 'bell-ring') sfx.bell();
    else if (kind === 'bell-assembled') sfx.shard();
    else if (kind === 'hit' || kind === 'shield-hit') sfx.hit();
    else if (kind === 'caught' || kind === 'caught-by-farmer') sfx.caught();
    else if (kind === 'escaped') sfx.escape();
  }
}

// ---- loop --------------------------------------------------------------
function loop(now) {
  const dtMs = now - last;
  last = now;
  if (STAGED) {
    renderFrame(true);
  } else {
    renderFrame(false, dtMs);
  }
  requestAnimationFrame(loop);
}

if (!STAGED) {
  // Title screen shows the scene behind the lockup.
  titleEl.classList.add('on');
  hud.show(false);
  renderFrame(true);
  window.__ready = true;
}
requestAnimationFrame(loop);

// expose a tiny hook so the screenshot harness can assert state
window.__pardon = { get run() { return run; }, get state() { return state; }, startRun };
