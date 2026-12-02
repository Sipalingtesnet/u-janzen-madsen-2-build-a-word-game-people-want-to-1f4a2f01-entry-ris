// Word Tide shots: deterministic staged scenes for screenshots. Reads ?shot= and &seed=
// from the URL and sets up the exact scene. Pure setup; called by main.js.

import { createTide, spawnWave, catchTile } from './tide.js';
import { createWorld, addToTray, startRound, submitTray } from './world.js';
import { mulberry32 } from './random.js';
import { ARENA, LANES, ROUND_SECONDS } from './config.js';

export function parseShotParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    shot: params.get('shot') || 'start',
    seed: Number(params.get('seed') || '1'),
  };
}

// Build a deterministic scene for a given shot.
export function setupShot(shot, seed) {
  const rng = mulberry32(seed);
  const world = createWorld();
  const tide = createTide(rng);

  if (shot === 'start') {
    // Title screen: a few tiles drifting behind the panel.
    world.state = 'title';
    spawnWave(tide);
    spawnWave(tide);
    // Position some tiles visibly.
    tide.tiles.forEach((t, i) => {
      t.x = 150 + i * 160;
      t.y = LANES[i % 3].y;
      t.golden = i === 2;
    });
    return { world, tide };
  }

  if (shot === 'play') {
    // Mid-round action: several tiles drifting, tray half-built.
    startRound(world);
    world.timeLeft = 65;
    world.score = 42;
    world.wordsCaught = 2;
    world.caughtWords = [
      { word: 'wave', points: 18 },
      { word: 'sea', points: 9 },
    ];
    world.bestWord = 'wave';
    world.bestWordScore = 18;
    world.combo = 2;
    world.streak = 2;
    // Build tray "TIDE".
    const letters = ['t', 'i', 'd', 'e'];
    const trayTiles = letters.map((ch, i) => ({
      id: 100 + i,
      letter: ch,
      golden: false,
      x: 0,
      y: 0,
      caught: true,
    }));
    world.tray = trayTiles;
    // Spawn drifting tiles.
    spawnWave(tide);
    spawnWave(tide);
    const driftLetters = ['o', 'c', 'e', 'a', 'n', 's', 'w', 'a', 'v', 'e'];
    tide.tiles.forEach((t, i) => {
      t.letter = driftLetters[i % driftLetters.length];
      t.x = 120 + i * 110;
      t.y = LANES[i % 3].y;
      t.golden = i === 3;
    });
    return { world, tide };
  }

  if (shot === 'word') {
    // Feedback moment: a just-submitted valid word "OCEAN".
    startRound(world);
    world.timeLeft = 55;
    world.score = 74;
    world.wordsCaught = 3;
    world.caughtWords = [
      { word: 'ocean', points: 32 },
      { word: 'wave', points: 18 },
      { word: 'sea', points: 9 },
    ];
    world.bestWord = 'ocean';
    world.bestWordScore = 32;
    world.combo = 2;
    world.streak = 3;
    world.feedback = { text: 'OCEAN +32  x2 COMBO', kind: 'good', t: 0.2 };
    world.flash = { kind: 'good', t: 0.2 };
    // Tray cleared and ready.
    world.tray = [];
    // A new wave washing in.
    spawnWave(tide);
    spawnWave(tide);
    const driftLetters = ['s', 'h', 'o', 'r', 'e', 't', 'i', 'd', 'e', 'w'];
    tide.tiles.forEach((t, i) => {
      t.letter = driftLetters[i % driftLetters.length];
      t.x = 100 + i * 115;
      t.y = LANES[i % 3].y;
      t.golden = i === 4;
    });
    return { world, tide };
  }

  if (shot === 'end') {
    // Results screen.
    startRound(world);
    world.timeLeft = 0;
    world.score = 214;
    world.wordsCaught = 12;
    world.bestWord = 'ocean';
    world.bestWordScore = 32;
    world.longestWord = 'island';
    world.bestCombo = 4;
    world.caughtWords = [
      { word: 'island', points: 48 },
      { word: 'ocean', points: 32 },
      { word: 'shore', points: 26 },
      { word: 'tide', points: 20 },
    ];
    world.state = 'results';
    world.results = {
      score: 214,
      wordsCaught: 12,
      bestWord: 'ocean',
      longestWord: 'island',
      bestCombo: 4,
    };
    // Calm sea behind the panel.
    spawnWave(tide);
    tide.tiles.forEach((t, i) => {
      t.x = 200 + i * 180;
      t.y = LANES[i % 3].y;
      t.golden = false;
    });
    return { world, tide };
  }

  // Default: title.
  world.state = 'title';
  spawnWave(tide);
  return { world, tide };
}