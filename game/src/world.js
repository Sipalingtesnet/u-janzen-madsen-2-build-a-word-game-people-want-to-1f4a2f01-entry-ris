// Word Tide game state: tray word, caught words, score, streak/combo, timer,
// round end, results, feedback messages. Pure logic, no DOM.

import { ROUND_SECONDS, COMBO_WINDOW, MAX_COMBO, MAX_TRAY, lengthBonus, LETTER_VALUES } from './config.js';
import { isWord } from './words.js';
import { tileValue } from './tide.js';

export function createWorld() {
  return {
    state: 'title', // title | playing | paused | results
    timeLeft: ROUND_SECONDS,
    score: 0,
    bestWord: '',
    bestWordScore: 0,
    wordsCaught: 0,
    streak: 0,
    combo: 1,
    lastWordTime: -Infinity,
    tray: [], // array of tile objects currently in the tray
    caughtWords: [], // last 8 scored words {word, points}
    longestWord: '',
    bestCombo: 1,
    feedback: null, // {text, kind, t}
    shake: 0,
    flash: null, // {kind, t}
    results: null,
    elapsed: 0,
  };
}

// Add a tile to the tray (returns false if tray full).
export function addToTray(world, tile) {
  if (world.tray.length >= MAX_TRAY) return false;
  world.tray.push(tile);
  return true;
}

// Remove the last tile from the tray and return it.
export function popTray(world) {
  return world.tray.pop() ?? null;
}

// Remove a specific tray tile (by index) and return it.
export function removeTrayAt(world, index) {
  if (index < 0 || index >= world.tray.length) return null;
  return world.tray.splice(index, 1)[0];
}

// The current tray word as a string.
export function trayWord(world) {
  return world.tray.map((t) => t.letter).join('');
}

// Compute the base score of the tray word (sum of letter values x length bonus).
export function trayBaseScore(world) {
  const word = trayWord(world);
  if (word.length < 3) return 0;
  let sum = 0;
  for (const t of world.tray) sum += tileValue(t);
  return Math.round(sum * lengthBonus(word.length));
}

// Submit the tray word. Returns {valid, points, combo, word}.
export function submitTray(world, now) {
  const word = trayWord(world);
  const valid = word.length >= 3 && isWord(word);
  if (!valid) {
    world.streak = 0;
    world.combo = 1;
    world.feedback = { text: 'Not a word — try again', kind: 'bad', t: 0 };
    world.shake = 1;
    clearTray(world);
    return { valid: false, points: 0, combo: 1, word };
  }
  // Valid word.
  const base = trayBaseScore(world);
  // Combo: if within window of last word, bump multiplier (cap x4).
  let combo = 1;
  if (now - world.lastWordTime <= COMBO_WINDOW && world.lastWordTime !== -Infinity) {
    combo = Math.min(MAX_COMBO, world.combo + 1);
  }
  const points = base * combo;
  world.score += points;
  world.wordsCaught += 1;
  world.streak += 1;
  world.combo = combo;
  if (combo > world.bestCombo) world.bestCombo = combo;
  world.lastWordTime = now;
  if (word.length > world.longestWord.length) world.longestWord = word;
  if (points > world.bestWordScore) {
    world.bestWordScore = points;
    world.bestWord = word;
  }
  world.caughtWords.unshift({ word, points });
  if (world.caughtWords.length > 8) world.caughtWords.pop();
  world.feedback = {
    text: `${word.toUpperCase()} +${points}${combo > 1 ? `  x${combo} COMBO` : ''}`,
    kind: 'good',
    t: 0,
  };
  world.flash = { kind: 'good', t: 0 };
  clearTray(world);
  return { valid: true, points, combo, word };
}

// Clear the tray (tiles are gone for good on a valid word; on invalid they are lost).
export function clearTray(world) {
  world.tray = [];
}

// Advance the world by dt seconds.
export function updateWorld(world, dt) {
  world.elapsed += dt;
  if (world.state === 'playing') {
    world.timeLeft -= dt;
    if (world.timeLeft <= 0) {
      world.timeLeft = 0;
      endRound(world);
    }
  }
  if (world.feedback) {
    world.feedback.t += dt;
    if (world.feedback.t > 1.6) world.feedback = null;
  }
  if (world.flash) {
    world.flash.t += dt;
    if (world.flash.t > 0.9) world.flash = null;
  }
  if (world.shake > 0) world.shake = Math.max(0, world.shake - dt * 3);
}

// End the round and build results.
export function endRound(world) {
  world.state = 'results';
  world.results = {
    score: world.score,
    wordsCaught: world.wordsCaught,
    bestWord: world.bestWord || '—',
    longestWord: world.longestWord || '—',
    bestCombo: world.bestCombo,
  };
}

// Start a fresh round.
export function startRound(world) {
  world.state = 'playing';
  world.timeLeft = ROUND_SECONDS;
  world.score = 0;
  world.bestWord = '';
  world.bestWordScore = 0;
  world.wordsCaught = 0;
  world.streak = 0;
  world.combo = 1;
  world.lastWordTime = -Infinity;
  world.tray = [];
  world.caughtWords = [];
  world.longestWord = '';
  world.bestCombo = 1;
  world.feedback = null;
  world.shake = 0;
  world.flash = null;
  world.results = null;
  world.elapsed = 0;
}