// input.js — mouse and keyboard, translated into game coordinates.
// Click to walk and use, right-click to examine, double-click to hurry;
// arrows walk, E interacts, Tab cycles hotspots, H hints, M mutes.

import { S, W, H } from './state.js';

export function attachInput(canvas, handlers) {
  function toGame(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * W,
      y: ((ev.clientY - rect.top) / rect.height) * H,
    };
  }

  canvas.addEventListener('mousemove', (ev) => {
    const p = toGame(ev);
    S.mouse.x = p.x;
    S.mouse.y = p.y;
    S.mouse.inside = true;
  });
  canvas.addEventListener('mouseleave', () => { S.mouse.inside = false; });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

  let lastClickAt = 0;
  canvas.addEventListener('mousedown', (ev) => {
    const p = toGame(ev);
    S.mouse.x = p.x;
    S.mouse.y = p.y;
    const now = performance.now();
    const double = now - lastClickAt < 340;
    lastClickAt = now;
    handlers.click(p.x, p.y, ev.button === 2, double);
  });

  canvas.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    const touch = ev.touches[0];
    const p = toGame(touch);
    S.mouse.x = p.x;
    S.mouse.y = p.y;
    S.mouse.inside = true;
    handlers.click(p.x, p.y, false, false);
  }, { passive: false });

  window.addEventListener('keydown', (ev) => {
    const key = ev.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) ev.preventDefault();
    handlers.key(key, ev);
  });
  window.addEventListener('keyup', (ev) => handlers.keyUp(ev.key.toLowerCase()));
}
