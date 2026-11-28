// Pardon Run v2 — bootstrap: canvas, world, input, staging, loop.
// A ?shot= query stages a deterministic screenshot scene instead of the
// title; without one the game opens on the title screen.
import { GAME_WIDTH, GAME_HEIGHT } from './config.js';
import { createWorld } from './game-state.js';
import { startGameLoop } from './game-loop.js';
import { attachKeyboardControls } from './input-keyboard.js';
import { attachMouseControls } from './input-mouse.js';
import { drawWorld } from './render-world.js';
import { drawTitleScreen } from './title-screen.js';
import { drawEndScreenEscaped } from './end-screen-escaped.js';
import { drawEndScreenCaught } from './end-screen-caught.js';
import { readShotParams, applyStagedShot } from './shot-staging.js';

const canvas = document.getElementById('game');
canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;
const ctx = canvas.getContext('2d');

const staged = readShotParams();
const world = createWorld(staged ? staged.seed : 1);
if (staged) applyStagedShot(world, staged.shot);

const input = { jump: false, hide: false, decoy: false, start: false, restart: false };
attachKeyboardControls(world, input);
attachMouseControls(canvas, world, input);

function drawFrame(context, w) {
  if (w.screen === 'title') drawTitleScreen(context, w);
  else if (w.screen === 'escaped') drawEndScreenEscaped(context, w);
  else if (w.screen === 'caught') drawEndScreenCaught(context, w);
  else drawWorld(context, w);
}

if (typeof window !== 'undefined') {
  window.__world = world;
  window.__shotReady = false;
}
startGameLoop(ctx, world, input, drawFrame);
