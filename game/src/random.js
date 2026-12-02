// Seeded RNG (mulberry32). Deterministic across runs for the same seed.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A small helper: pick an integer in [0, n).
export function randInt(rng, n) {
  return Math.floor(rng() * n);
}

// Pick a random element of an array.
export function pick(rng, arr) {
  return arr[randInt(rng, arr.length)];
}