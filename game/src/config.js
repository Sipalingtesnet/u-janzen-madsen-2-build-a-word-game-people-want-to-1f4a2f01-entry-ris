// Word Tide configuration: arena size, wave lanes, letter frequencies and values,
// scoring, timer length, colours and tuning. Pure data, no DOM.

export const ARENA = { width: 1280, height: 720 };

// Wave lanes: top slow, middle medium, bottom fast. y is the tile centre line.
export const LANES = [
  { y: 150, speed: 55, label: 'slow' },
  { y: 300, speed: 95, label: 'medium' },
  { y: 450, speed: 140, label: 'fast' },
];

// A new wave washes in every this many seconds.
export const WAVE_INTERVAL = 4.2;
// Tiles per wave (roughly; a little randomness).
export const TILES_PER_WAVE = 5;

// Timer length in seconds for one round.
export const ROUND_SECONDS = 90;

// Letter frequency (English-ish). Common letters appear often.
export const LETTER_FREQ = {
  a: 8.2, b: 1.5, c: 2.8, d: 4.3, e: 12.7, f: 2.2, g: 2.0, h: 6.1, i: 7.0,
  j: 0.15, k: 0.8, l: 4.0, m: 2.4, n: 6.7, o: 7.5, p: 1.9, q: 0.1, r: 6.0,
  s: 6.3, t: 9.1, u: 2.8, v: 1.0, w: 2.4, x: 0.15, y: 2.0, z: 0.07,
};

// Rare letters that ride the biggest waves as golden Tide Letters.
export const TIDE_LETTERS = ['j', 'q', 'x', 'z', 'k'];

// Base letter values (common 1, mid 2, rare 3-5). Golden Tide Letters count double.
export const LETTER_VALUES = {
  a: 1, e: 1, i: 1, o: 1, n: 1, r: 1, t: 1, s: 1, l: 1, u: 1,
  d: 2, g: 2, c: 2, m: 2, p: 2, b: 2, f: 2, h: 2, v: 2, w: 2, y: 2,
  k: 3, j: 4, x: 4, q: 5, z: 5,
};

// Length bonus: 3 letters x1, 4 letters x1.5 (rounded), 5+ letters x2.
export function lengthBonus(len) {
  if (len <= 3) return 1;
  if (len === 4) return 1.5;
  return 2;
}

// Combo: valid words within this many seconds of each other build the multiplier.
export const COMBO_WINDOW = 10;
// Combo multiplier caps at x4.
export const MAX_COMBO = 4;

// Max letters the tray can hold.
export const MAX_TRAY = 8;

// Ocean palette.
export const COLORS = {
  deepTeal: '#0b3a44',
  midTeal: '#0e4a56',
  sea: '#11606e',
  foam: '#eaf6f2',
  foamDim: '#bfe0d8',
  sand: '#e6c98a',
  sandDark: '#c9a35f',
  driftwood: '#e8dcc0',
  driftwoodDark: '#cbb98f',
  navy: '#123a4a',
  gold: '#f5c542',
  goldGlow: 'rgba(245,197,66,0.55)',
  white: '#ffffff',
  red: '#e05252',
  green: '#5fd07a',
  panel: 'rgba(10,40,48,0.92)',
  panelLine: 'rgba(234,246,242,0.25)',
};

// Tile geometry.
export const TILE = { w: 56, h: 64, radius: 12 };

// How long a caught tile flies to the tray (seconds).
export const CATCH_FLIGHT = 0.28;

// Feedback popup lifetime (seconds).
export const POPUP_TIME = 1.6;