// Word Tide bootstrap: game loop, state machine (title / playing / pause / results),
// controller wiring input to world + tide, and the shot setup for screenshots.

import { createRenderer, render } from './render.js';
import { createWorld, addToTray, popTray, removeTrayAt, trayWord, submitTray, startRound, updateWorld, endRound } from './world.js';
import { createTide, updateTide, findTileByLetter, findTileAt, catchTile, releaseTile, spawnWave } from './tide.js';
import { setupInput, handleKey } from './input.js';
import { initAudio, setMuted, isMuted, playCatch, playValid, playInvalid, playWhoosh, playBeep, playFanfare } from './audio.js';
import { parseShotParams, setupShot } from './shots.js';
import { ARENA, TILE, MAX_TRAY, ROUND_SECONDS } from './config.js';

const canvas = document.getElementById('stage');
const renderer = createRenderer(canvas);

// The controller ties input to world + tide.
const controller = {
  canvas,
  world: null,
  tide: null,
  time: 0,
  lastBeep: -1,
  shot: null,
  shotSeed: 1,
  isShot: false,

  onKey(e) {
    handleKey(this, e);
  },

  onClick(px, py) {
    const w = this.world;
    if (w.state === 'title') {
      // Click PLAY button.
      const bx = ARENA.width / 2;
      const by = 250 + 300 + 50;
      if (Math.abs(px - bx) < 110 && Math.abs(py - by) < 30) {
        this.startGame();
      }
      return;
    }
    if (w.state === 'results') {
      this.startGame();
      return;
    }
    if (w.state !== 'playing') return;
    // Click a tile to catch it.
    const tile = findTileAt(this.tide, px, py);
    if (tile) {
      this.catchTile(tile);
      return;
    }
    // Click SPELL IT button.
    const cx = ARENA.width / 2;
    const ty = ARENA.height - 70;
    const btnX = cx + 340;
    if (Math.abs(px - btnX) < 70 && Math.abs(py - ty) < 26) {
      this.submit();
      return;
    }
    // Click a tray letter to remove it.
    const n = w.tray.length;
    const slotW = 58;
    const startX = cx - (n * slotW) / 2 + slotW / 2;
    for (let i = 0; i < n; i++) {
      const tx = startX + i * slotW;
      if (Math.abs(px - tx) < slotW / 2 && Math.abs(py - ty) < 40) {
        const tile = removeTrayAt(w, i);
        if (tile) releaseTile(this.tide, tile);
        return;
      }
    }
  },

  catchLetter(letter) {
    const w = this.world;
    if (w.state !== 'playing') return;
    if (w.tray.length >= MAX_TRAY) return;
    const tile = findTileByLetter(this.tide, letter);
    if (!tile) return;
    this.catchTile(tile);
  },

  catchTile(tile) {
    const w = this.world;
    if (w.tray.length >= MAX_TRAY) return;
    const cx = ARENA.width / 2;
    const ty = ARENA.height - 70;
    const n = w.tray.length;
    const slotW = 58;
    const tx = cx - ((n + 1) * slotW) / 2 + slotW / 2 + n * slotW;
    catchTile(this.tide, tile, tx, ty);
    addToTray(w, tile);
    playCatch(w.tray.length);
  },

  backspace() {
    const w = this.world;
    if (w.state !== 'playing') return;
    const tile = popTray(w);
    if (tile) releaseTile(this.tide, tile);
  },

  submit() {
    const w = this.world;
    if (w.state !== 'playing') return;
    if (w.tray.length < 3) return;
    const res = submitTray(w, this.time);
    if (res.valid) {
      playValid();
    } else {
      playInvalid();
    }
  },

  pause() {
    if (this.world.state === 'playing') this.world.state = 'paused';
  },

  resume() {
    if (this.world.state === 'paused') this.world.state = 'playing';
  },

  toggleMute() {
    setMuted(!isMuted());
  },

  startGame() {
    startRound(this.world);
    this.tide = createTide(this.tide.rng);
    spawnWave(this.tide);
    this.lastBeep = -1;
  },
};

// Set up the scene (shot or normal title).
function setup() {
  const params = parseShotParams();
  controller.shot = params.shot;
  controller.shotSeed = params.seed;
  controller.isShot = true;
  const scene = setupShot(params.shot, params.seed);
  controller.world = scene.world;
  controller.tide = scene.tide;
  controller.time = 0;
  document.body.dataset.shot = params.shot;
  document.body.dataset.state = scene.world.state;
}

// Main loop.
let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  controller.time += dt;

  const w = controller.world;
  const tide = controller.tide;

  if (w.state === 'playing') {
    updateTide(tide, dt);
    updateWorld(w, dt);
    // Countdown beeps under 10s.
    const secs = Math.ceil(w.timeLeft);
    if (secs <= 10 && secs > 0 && secs !== controller.lastBeep) {
      controller.lastBeep = secs;
      playBeep();
    }
    // Tide whoosh on each new wave.
    if (tide.waves.length > 0 && tide.waves[tide.waves.length - 1].born < dt + 0.01) {
      playWhoosh();
    }
    // End fanfare.
    if (w.state === 'results') {
      playFanfare();
    }
  } else if (w.state === 'paused') {
    // Nothing advances while paused.
  } else if (w.state === 'results') {
    // Keep the sea animating.
    updateTide(tide, dt);
  } else {
    // Title: animate the sea and tiles.
    updateTide(tide, dt);
  }

  render(renderer, w, tide, controller.time);

  // Mark ready after first successful render.
  if (!document.body.dataset.ready) {
    document.body.dataset.ready = 'true';
  }

  requestAnimationFrame(loop);
}

// Wire up input.
setupInput(controller);
setup();
initAudio();
requestAnimationFrame(loop);