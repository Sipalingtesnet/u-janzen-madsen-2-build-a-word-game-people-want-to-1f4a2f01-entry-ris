// Word Tide wave/tile logic: spawning waves, tile drift, catching a tile by letter,
// tiles lost off-screen, golden Tide Letters, wave timing. Pure logic, no DOM.

import { LANES, WAVE_INTERVAL, TILES_PER_WAVE, TIDE_LETTERS, LETTER_FREQ, LETTER_VALUES, ARENA, TILE, CATCH_FLIGHT } from './config.js';
import { randInt } from './random.js';

// Build a weighted letter table from LETTER_FREQ.
const LETTER_POOL = [];
for (const [ch, w] of Object.entries(LETTER_FREQ)) {
  const n = Math.max(1, Math.round(w * 10));
  for (let i = 0; i < n; i++) LETTER_POOL.push(ch);
}

// Pick a random letter, weighted by frequency.
export function randomLetter(rng) {
  return LETTER_POOL[randInt(rng, LETTER_POOL.length)];
}

// Create a new tide state.
export function createTide(rng) {
  return {
    tiles: [],
    waves: [],
    nextWaveIn: washInDelay(rng),
    rng,
  };
}

// A short delay before the first wave washes in.
function washInDelay(rng) {
  return 0.8 + rng() * 1.2;
}

// Spawn a new wave of tiles on random lanes.
export function spawnWave(tide) {
  const rng = tide.rng;
  const count = TILES_PER_WAVE + (rng() < 0.4 ? 1 : 0);
  const wave = { tiles: [], born: 0 };
  for (let i = 0; i < count; i++) {
    const lane = LANES[randInt(rng, LANES.length)];
    const isTide = rng() < 0.18; // chance of a golden Tide Letter
    let letter;
    if (isTide) {
      letter = TIDE_LETTERS[randInt(rng, TIDE_LETTERS.length)];
    } else {
      letter = randomLetter(rng);
    }
    const tile = {
      id: nextTileId(),
      letter,
      lane: lane.label,
      x: -TILE.w - rng() * 60,
      y: lane.y,
      speed: lane.speed * (0.9 + rng() * 0.25),
      golden: isTide,
      caught: false,
      flying: null,
      lost: false,
    };
    wave.tiles.push(tile);
    tide.tiles.push(tile);
  }
  tide.waves.push(wave);
  tide.nextWaveIn = WAVE_INTERVAL * (0.85 + rng() * 0.3);
  return wave;
}

let tileIdCounter = 1;
function nextTileId() {
  return tileIdCounter++;
}

// Advance the tide by dt seconds.
export function updateTide(tide, dt) {
  tide.nextWaveIn -= dt;
  if (tide.nextWaveIn <= 0) {
    spawnWave(tide);
  }
  for (const wave of tide.waves) wave.born += dt;
  for (const tile of tide.tiles) {
    if (tile.caught) continue;
    if (tile.flying) {
      // A caught tile flying to the tray.
      tile.flying.t += dt;
      const f = tile.flying;
      const k = Math.min(1, f.t / CATCH_FLIGHT);
      tile.x = f.x0 + (f.x1 - f.x0) * k;
      tile.y = f.y0 + (f.y1 - f.y0) * k - Math.sin(k * Math.PI) * 60;
      if (k >= 1) {
        tile.x = f.x1;
        tile.y = f.y1;
        tile.flying = null;
        tile.caught = true;
      }
      continue;
    }
    tile.x += tile.speed * dt;
    if (tile.x - TILE.w > ARENA.width) {
      tile.lost = true;
    }
  }
  // Remove lost tiles.
  tide.tiles = tide.tiles.filter((t) => !t.lost);
  // Remove empty waves.
  tide.waves = tide.waves.filter((w) => w.tiles.some((t) => !t.lost && !t.caught));
}

// Find the nearest on-screen tile with the given letter (not caught, not flying).
export function findTileByLetter(tide, letter) {
  let best = null;
  let bestDist = Infinity;
  for (const t of tide.tiles) {
    if (t.caught || t.flying || t.lost) continue;
    if (t.letter !== letter) continue;
    if (t.x < -TILE.w || t.x > ARENA.width) continue;
    const dist = Math.abs(t.x);
    if (dist < bestDist) {
      bestDist = dist;
      best = t;
    }
  }
  return best;
}

// Find the tile under a screen point (for mouse clicks).
export function findTileAt(tide, px, py) {
  for (const t of tide.tiles) {
    if (t.caught || t.flying || t.lost) continue;
    if (Math.abs(px - t.x) <= TILE.w / 2 + 6 && Math.abs(py - t.y) <= TILE.h / 2 + 6) {
      return t;
    }
  }
  return null;
}

// Begin flying a tile to the tray slot at (tx, ty).
export function catchTile(tide, tile, tx, ty) {
  tile.flying = { x0: tile.x, y0: tile.y, x1: tx, y1: ty, t: 0 };
}

// Return a caught tile to the sea (it drifts off again from the tray).
export function releaseTile(tide, tile) {
  tile.caught = false;
  tile.flying = null;
  tile.x = ARENA.width + TILE.w + 10;
  tile.y = LANES[randInt(tide.rng, LANES.length)].y;
  tile.speed = LANES[0].speed * (0.9 + tide.rng() * 0.3);
  tile.golden = false;
  tile.letter = randomLetter(tide.rng);
}

// Letter value for a tile (golden doubles).
export function tileValue(tile) {
  const base = LETTER_VALUES[tile.letter] ?? 1;
  return tile.golden ? base * 2 : base;
}