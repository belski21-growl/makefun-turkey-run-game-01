// Pardon Run — main: wires canvas, state, input, sound, the loop and the
// staged screenshot scenes together. Wattle runs 1,200 m to the Pardon Bell.
import { setupCanvas, fitCanvasToWindow } from './canvas-setup.js';
import { createGameState } from './game-state.js';
import { createTurkeyPlayer, jumpTurkeyPlayer } from './turkey-player.js';
import { createSeededRandom } from './seeded-random.js';
import { createSynthesizedSound } from './synthesized-sound.js';
import { createBackgroundMusic } from './background-music.js';
import { createParticleEffects } from './particle-effects.js';
import { createPromptText } from './prompt-text.js';
import { createKeyboardInput } from './input-keyboard.js';
import { createMouseInput } from './input-mouse.js';
import { createGameLoop } from './game-loop.js';
import { updateWorld } from './update-world.js';
import { renderWorld } from './render-world.js';
import { drawTitleScreen, titleStartButtonHit } from './title-screen.js';
import { drawEndScreenEscaped, escapedRestartButtonHit } from './end-screen-escaped.js';
import { drawEndScreenCaught, caughtRestartButtonHit } from './end-screen-caught.js';
import { restartRun } from './restart.js';
import { readShotParams, applyStagedShot } from './shot-staging.js';
import { startFarmerSearch } from './farmer-search.js';
import { turkeyInsideHidingSpot } from './hiding-spot.js';
import { PARDON_RUN_CONFIG } from './config.js';

const canvas = document.getElementById('game');
const ctx = setupCanvas(canvas);
fitCanvasToWindow(canvas);
window.addEventListener('resize', () => fitCanvasToWindow(canvas));

const world = {
  state: createGameState(),
  turkey: createTurkeyPlayer(),
  obstacles: [],
  pickups: [],
  hidingSpots: [],
  scrollX: 0,
  rng: createSeededRandom(1),
  sound: createSynthesizedSound(),
  music: null,
  particles: createParticleEffects(),
  prompt: createPromptText(),
  spawnAccumulator: 0,
  pickupAccumulator: 0,
  hidingAccumulator: 0,
  stepTimer: 0,
};
world.music = createBackgroundMusic(world.sound);

function startRun() {
  world.sound.unlock();
  restartRun(world);
  world.music.start();
  world.prompt.show('RUN! The farmer is coming!', 1.6, '#ffd65a');
}

function tryHide() {
  const { state, turkey } = world;
  if (state.screen !== 'play' || turkey.hiding) return;
  const spot = world.hidingSpots.find((s) => turkeyInsideHidingSpot(turkey, s));
  if (!spot) return;
  turkey.hiding = true;
  state.hidden = true;
  state.hidingSpot = spot;
  spot.used = true;
  startFarmerSearch(state, spot);
  world.sound.playHide();
  world.prompt.show(`HIDING IN THE ${spot.kind.toUpperCase()} — DON'T MOVE!`, 1.6, '#ffd65a');
}

function unhide() {
  if (!world.turkey.hiding) return;
  world.turkey.hiding = false;
  world.state.hidden = false;
  world.state.hidingSpot = null;
  world.state.farmerMode = 'chase';
}

const actions = {
  jump() {
    world.sound.unlock();
    if (world.state.screen === 'title') {
      startRun();
      return;
    }
    if (world.state.screen !== 'play') return;
    unhide();
    if (jumpTurkeyPlayer(world.turkey)) world.sound.playGobble();
  },
  hide() {
    tryHide();
  },
  unhide() {
    unhide();
  },
  start() {
    if (world.state.screen === 'title') startRun();
    else if (world.state.screen === 'escaped' || world.state.screen === 'caught') startRun();
  },
  restart() {
    if (world.state.screen !== 'title') startRun();
  },
  togglePause() {
    if (world.state.screen === 'play') world.state.paused = !world.state.paused;
  },
  click(x, y) {
    world.sound.unlock();
    if (world.state.screen === 'title' && titleStartButtonHit(x, y)) startRun();
    else if (world.state.screen === 'escaped' && escapedRestartButtonHit(x, y)) startRun();
    else if (world.state.screen === 'caught' && caughtRestartButtonHit(x, y)) startRun();
  },
  pressField() {
    if (world.state.screen === 'play') actions.jump();
  },
};

createKeyboardInput(actions);
createMouseInput(canvas, actions);

function render() {
  const { state } = world;
  if (state.screen === 'title') {
    drawTitleScreen(ctx, state, world.turkey);
  } else if (state.screen === 'escaped') {
    drawEndScreenEscaped(ctx, state);
  } else if (state.screen === 'caught') {
    drawEndScreenCaught(ctx, state);
  } else {
    renderWorld(ctx, world);
  }
}

const staged = readShotParams();
if (staged) {
  world.rng = createSeededRandom(staged.seed);
  applyStagedShot(world, staged.shot);
  render();
  document.title = `Pardon Run — shot ${staged.shot}`;
} else {
  const loop = createGameLoop(
    (dt) => {
      if (world.state.screen === 'play' && !world.state.paused) updateWorld(world, dt);
      else world.state.time += dt;
    },
    render,
  );
  loop.start();
}
