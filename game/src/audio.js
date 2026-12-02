// Word Tide audio: WebAudio synthesized sounds only, no files, no network.

let ctx = null;
let muted = false;

export function initAudio() {
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
}

export function setMuted(m) {
  muted = m;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type, vol, when = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

// Catch plip, rising with tray length.
export function playCatch(trayLen) {
  const base = 380 + trayLen * 40;
  tone(base, 0.12, 'sine', 0.25);
  tone(base * 1.5, 0.1, 'triangle', 0.12, 0.02);
}

// Valid word chime.
export function playValid() {
  tone(523, 0.14, 'sine', 0.3);
  tone(659, 0.14, 'sine', 0.3, 0.09);
  tone(784, 0.2, 'sine', 0.3, 0.18);
}

// Invalid buzz.
export function playInvalid() {
  tone(160, 0.2, 'sawtooth', 0.2);
  tone(120, 0.25, 'sawtooth', 0.18, 0.12);
}

// Tide whoosh on each new wave.
export function playWhoosh() {
  if (!ctx || muted) return;
  const t = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(t);
}

// Countdown beep under 10s.
export function playBeep() {
  tone(880, 0.08, 'square', 0.12);
}

// Finish fanfare.
export function playFanfare() {
  tone(392, 0.16, 'triangle', 0.3);
  tone(523, 0.16, 'triangle', 0.3, 0.14);
  tone(659, 0.16, 'triangle', 0.3, 0.28);
  tone(784, 0.3, 'triangle', 0.32, 0.42);
}