// Word Tide rendering: all canvas drawing — sea, waves, foam, lighthouse, sun,
// letter tiles, golden glow, HUD, feedback popups, banners, title/how-to/pause/results.

import { ARENA, COLORS, LANES, TILE, ROUND_SECONDS } from './config.js';
import { trayWord, trayBaseScore } from './world.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return { ctx, canvas };
}

// Draw the whole scene for a given world + tide.
export function render(renderer, world, tide, time) {
  const { ctx, canvas } = renderer;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSky(ctx, time);
  drawSun(ctx, time);
  drawSea(ctx, time);
  drawWaves(ctx, tide, time);
  drawLighthouse(ctx);
  drawTiles(ctx, tide, time);
  drawTray(ctx, world, time);
  drawHUD(ctx, world, time);
  drawCaughtWords(ctx, world);
  drawFeedback(ctx, world, time);
  drawFlash(ctx, world, time);
  if (world.state === 'title') drawTitle(ctx, world, time);
  else if (world.state === 'paused') drawPause(ctx);
  else if (world.state === 'results') drawResults(ctx, world, time);
}

function drawSky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 260);
  g.addColorStop(0, '#f7e6c0');
  g.addColorStop(1, '#f0c98a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, ARENA.width, 260);
}

function drawSun(ctx, time) {
  const x = 980;
  const y = 120;
  const r = 46;
  const glow = ctx.createRadialGradient(x, y, 10, x, y, 110);
  glow.addColorStop(0, 'rgba(255,220,140,0.9)');
  glow.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 110, y - 110, 220, 220);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, time) {
  const g = ctx.createLinearGradient(0, 240, 0, ARENA.height);
  g.addColorStop(0, '#0e4a56');
  g.addColorStop(0.4, '#11606e');
  g.addColorStop(1, '#0b3a44');
  ctx.fillStyle = g;
  ctx.fillRect(0, 240, ARENA.width, ARENA.height - 240);
}

// Layered teal waves with foam crests.
function drawWaves(ctx, tide, time) {
  const layers = [
    { y: 250, amp: 14, freq: 0.008, speed: 0.6, color: '#1a6a78', foam: true },
    { y: 330, amp: 20, freq: 0.006, speed: 0.4, color: '#155a68', foam: true },
    { y: 420, amp: 26, freq: 0.005, speed: 0.3, color: '#114f5c', foam: true },
    { y: 520, amp: 30, freq: 0.004, speed: 0.2, color: '#0e4652', foam: false },
  ];
  for (const layer of layers) {
    ctx.beginPath();
    ctx.moveTo(0, ARENA.height);
    for (let x = 0; x <= ARENA.width; x += 8) {
      const y = layer.y + Math.sin(x * layer.freq + time * layer.speed) * layer.amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(ARENA.width, ARENA.height);
    ctx.closePath();
    ctx.fillStyle = layer.color;
    ctx.fill();
    if (layer.foam) {
      ctx.strokeStyle = COLORS.foamDim;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= ARENA.width; x += 8) {
        const y = layer.y + Math.sin(x * layer.freq + time * layer.speed) * layer.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
}

function drawLighthouse(ctx) {
  const x = 70;
  const baseY = 250;
  // Tower.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x - 22, baseY);
  ctx.lineTo(x - 12, baseY - 110);
  ctx.lineTo(x + 12, baseY - 110);
  ctx.lineTo(x + 22, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#cbb98f';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Red stripes.
  ctx.fillStyle = '#d05a4a';
  ctx.fillRect(x - 15, baseY - 70, 30, 12);
  ctx.fillRect(x - 18, baseY - 40, 36, 12);
  // Lantern room.
  ctx.fillStyle = '#f5c542';
  ctx.beginPath();
  ctx.arc(x, baseY - 122, 10, 0, Math.PI * 2);
  ctx.fill();
  // Light beam.
  const glow = ctx.createRadialGradient(x, baseY - 122, 4, x, baseY - 122, 60);
  glow.addColorStop(0, 'rgba(245,197,66,0.5)');
  glow.addColorStop(1, 'rgba(245,197,66,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 60, baseY - 182, 120, 120);
}

// Draw letter tiles drifting on the waves.
function drawTiles(ctx, tide, time) {
  for (const t of tide.tiles) {
    if (t.lost) continue;
    drawTile(ctx, t, time);
  }
}

function drawTile(ctx, t, time) {
  const x = t.x;
  const y = t.y;
  const w = TILE.w;
  const h = TILE.h;
  const r = TILE.radius | 0;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  roundRect(ctx, x - w / 2 + 3, y - h / 2 + 4, w, h, r);
  ctx.fill();
  // Body.
  ctx.fillStyle = t.golden ? '#f7e08a' : COLORS.driftwood;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, r);
  ctx.fill();
  // Border.
  ctx.strokeStyle = t.golden ? COLORS.gold : COLORS.driftwoodDark;
  ctx.lineWidth = 2;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, r);
  ctx.stroke();
  // Golden glow.
  if (t.golden) {
    const glow = ctx.createRadialGradient(x, y, 6, x, y, 34);
    glow.addColorStop(0, COLORS.goldGlow);
    glow.addColorStop(1, 'rgba(245,197,66,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 34, y - 34, 68, 68);
  }
  // Letter.
  ctx.fillStyle = COLORS.navy;
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t.letter.toUpperCase(), x, y + 2);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Draw the word tray at the bottom centre.
function drawTray(ctx, world, time) {
  const cx = ARENA.width / 2;
  const ty = ARENA.height - 70;
  const word = trayWord(world);
  const n = Math.max(1, world.tray.length);
  const slotW = 58;
  const totalW = n * slotW;
  const startX = cx - totalW / 2 + slotW / 2;
  // Tray background bar.
  ctx.fillStyle = 'rgba(10,40,48,0.85)';
  roundRect(ctx, cx - 320, ty - 44, 640, 84, 16);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelLine;
  ctx.lineWidth = 2;
  roundRect(ctx, cx - 320, ty - 44, 640, 84, 16);
  ctx.stroke();
  // Tray letters.
  for (let i = 0; i < world.tray.length; i++) {
    const t = world.tray[i];
    const x = startX + i * slotW;
    drawTile(ctx, { ...t, x, y: ty }, time);
  }
  // Placeholder text when empty.
  if (world.tray.length === 0) {
    ctx.fillStyle = 'rgba(234,246,242,0.5)';
    ctx.font = 'italic 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Catch letters to spell a word…', cx, ty);
  }
  // SPELL IT button.
  const btnX = cx + 340;
  const btnY = ty;
  ctx.fillStyle = world.tray.length >= 3 ? COLORS.gold : 'rgba(120,120,120,0.6)';
  roundRect(ctx, btnX - 70, btnY - 26, 140, 52, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.navy;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SPELL IT', btnX, btnY + 2);
}

// Draw the HUD: time top centre, score top-left, best word, words caught, combo.
function drawHUD(ctx, world, time) {
  // Score top-left.
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`SCORE ${world.score}`, 24, 16);
  // Best word under score.
  ctx.font = '18px sans-serif';
  ctx.fillStyle = 'rgba(234,246,242,0.85)';
  ctx.fillText(`BEST ${world.bestWord || '—'}`, 26, 54);
  // Combo meter near score.
  ctx.font = 'bold 20px sans-serif';
  ctx.fillStyle = world.combo > 1 ? COLORS.gold : 'rgba(234,246,242,0.6)';
  ctx.fillText(`COMBO x${world.combo}`, 26, 84);
  // Time top centre.
  const t = Math.max(0, world.timeLeft);
  const mins = Math.floor(t / 60);
  const secs = Math.floor(t % 60);
  const timeStr = `${mins}:${secs.toString().padStart(2, '0')}`;
  ctx.fillStyle = t < 15 ? COLORS.red : COLORS.white;
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(timeStr, ARENA.width / 2, 14);
  // Words caught top-right.
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`WORDS ${world.wordsCaught}`, ARENA.width - 24, 18);
}

// Draw the caught-words list on the right side.
function drawCaughtWords(ctx, world) {
  const x = ARENA.width - 24;
  let y = 60;
  ctx.font = '16px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(234,246,242,0.9)';
  ctx.fillText('CAUGHT', x, y);
  y += 24;
  for (const c of world.caughtWords) {
    ctx.fillStyle = 'rgba(234,246,242,0.85)';
    ctx.fillText(`${c.word.toUpperCase()} +${c.points}`, x, y);
    y += 22;
  }
}

// Draw feedback popup (valid/invalid).
function drawFeedback(ctx, world, time) {
  if (!world.feedback) return;
  const cx = ARENA.width / 2;
  const cy = ARENA.height - 170;
  const alpha = Math.max(0, 1 - world.feedback.t / 1.6);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = world.feedback.kind === 'good' ? COLORS.green : COLORS.red;
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(world.feedback.text, cx, cy);
  ctx.globalAlpha = 1;
}

// Draw the green/red flash overlay.
function drawFlash(ctx, world, time) {
  if (!world.flash) return;
  const alpha = Math.max(0, 0.35 * (1 - world.flash.t / 0.9));
  ctx.fillStyle = world.flash.kind === 'good' ? `rgba(95,208,122,${alpha})` : `rgba(224,82,82,${alpha})`;
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);
}

// Title / how-to-play screen.
function drawTitle(ctx, world, time) {
  // Dim panel.
  ctx.fillStyle = 'rgba(10,40,48,0.82)';
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);
  // Title.
  ctx.fillStyle = COLORS.foam;
  ctx.font = 'bold 84px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('WORD TIDE', ARENA.width / 2, 70);
  // Twist line.
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'italic 26px sans-serif';
  ctx.fillText('Catch letters riding the waves — spell words before the tide takes them', ARENA.width / 2, 175);
  // How to play panel.
  const px = 240;
  const py = 250;
  const pw = 800;
  const ph = 300;
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, px, py, pw, ph, 16);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelLine;
  ctx.lineWidth = 2;
  roundRect(ctx, px, py, pw, ph, 16);
  ctx.stroke();
  ctx.fillStyle = COLORS.foam;
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('HOW TO PLAY', px + 30, py + 24);
  ctx.font = '20px sans-serif';
  ctx.fillStyle = 'rgba(234,246,242,0.92)';
  const lines = [
    'Letters drift in on three waves. Click a tile or type its letter to catch it.',
    'Caught letters land in the tray below, in the order you catch them.',
    'Spell a real word (3+ letters) and hit SPELL IT (or Enter) to score it.',
    'Golden Tide Letters (J Q X Z K) ride the biggest waves and double a word\'s score.',
    'Catch words within 10 seconds of each other to build a COMBO (x2, x3, x4).',
    'Backspace removes the last letter. The tide goes out at 0:00 — score big!',
  ];
  let ly = py + 70;
  for (const line of lines) {
    ctx.fillText(line, px + 30, ly);
    ly += 34;
  }
  // Controls.
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('CONTROLS:  Click / type a letter to catch · Backspace remove · Enter spell · P pause · M mute · R restart', px + 30, py + ph - 34);
  // Play button.
  const bx = ARENA.width / 2;
  const by = py + ph + 50;
  ctx.fillStyle = COLORS.gold;
  roundRect(ctx, bx - 110, by - 30, 220, 60, 14);
  ctx.fill();
  ctx.fillStyle = COLORS.navy;
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PLAY', bx, by + 2);
  // Hint.
  ctx.fillStyle = 'rgba(234,246,242,0.7)';
  ctx.font = '18px sans-serif';
  ctx.fillText('Press Enter or click PLAY to start', bx, by + 48);
}

// Pause screen.
function drawPause(ctx) {
  ctx.fillStyle = 'rgba(10,40,48,0.7)';
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);
  ctx.fillStyle = COLORS.foam;
  ctx.font = 'bold 60px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PAUSED', ARENA.width / 2, ARENA.height / 2 - 20);
  ctx.font = '24px sans-serif';
  ctx.fillStyle = 'rgba(234,246,242,0.85)';
  ctx.fillText('Press P to resume · R to restart', ARENA.width / 2, ARENA.height / 2 + 40);
}

// Results screen.
function drawResults(ctx, world, time) {
  ctx.fillStyle = 'rgba(10,40,48,0.85)';
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);
  ctx.fillStyle = COLORS.foam;
  ctx.font = 'bold 52px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText("TIME'S UP — THE TIDE WENT OUT", ARENA.width / 2, 60);
  // Final score.
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 96px sans-serif';
  ctx.fillText(`${world.results.score}`, ARENA.width / 2, 150);
  ctx.fillStyle = 'rgba(234,246,242,0.85)';
  ctx.font = '28px sans-serif';
  ctx.fillText('FINAL SCORE', ARENA.width / 2, 260);
  // Stats.
  const stats = [
    `Words caught: ${world.results.wordsCaught}`,
    `Best word: ${world.results.bestWord}`,
    `Longest word: ${world.results.longestWord}`,
    `Best combo: x${world.results.bestCombo}`,
  ];
  ctx.font = '26px sans-serif';
  let sy = 330;
  for (const s of stats) {
    ctx.fillStyle = COLORS.foam;
    ctx.fillText(s, ARENA.width / 2, sy);
    sy += 40;
  }
  // Play again prompt.
  ctx.fillStyle = COLORS.gold;
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('PLAY AGAIN (R)', ARENA.width / 2, sy + 30);
}