// Word Tide input: keyboard + mouse. Handles catching letters, backspace, submit,
// pause, menus, restart. Pure event wiring; calls into world/tide via a controller.

import { MAX_TRAY } from './config.js';

export function setupInput(controller) {
  const canvas = controller.canvas;

  // Keyboard.
  window.addEventListener('keydown', (e) => {
    controller.onKey(e);
  });

  // Mouse click on canvas.
  canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;
    controller.onClick(px, py);
  });

  // Prevent context menu on right-click.
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Shared key handling used by the controller.
export function handleKey(controller, e) {
  const k = e.key;
  const world = controller.world;
  const tide = controller.tide;

  // M mute (always).
  if (k === 'm' || k === 'M') {
    controller.toggleMute();
    return;
  }

  // P pause (playing only).
  if (k === 'p' || k === 'P') {
    if (world.state === 'playing') {
      controller.pause();
    } else if (world.state === 'paused') {
      controller.resume();
    }
    return;
  }

  // R restart (results or paused).
  if (k === 'r' || k === 'R') {
    if (world.state === 'results' || world.state === 'paused') {
      controller.startGame();
    }
    return;
  }

  // Enter submit.
  if (k === 'Enter') {
    if (world.state === 'title') {
      controller.startGame();
      return;
    }
    if (world.state === 'results') {
      controller.startGame();
      return;
    }
    if (world.state === 'playing') {
      controller.submit();
    }
    return;
  }

  // Space on title starts.
  if (k === ' ' && world.state === 'title') {
    controller.startGame();
    return;
  }

  // Backspace removes last tray letter.
  if (k === 'Backspace') {
    if (world.state === 'playing') {
      controller.backspace();
    }
    return;
  }

  // A letter key catches the nearest matching tile.
  if (/^[a-zA-Z]$/.test(k)) {
    if (world.state === 'playing') {
      controller.catchLetter(k.toLowerCase());
    }
    return;
  }
}