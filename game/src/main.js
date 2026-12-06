// main.js — the engine room: game loop, walking, dialogue, interaction
// dispatch, scene rendering and the hand-off between story and painting.

import { S, W, H, HUD_TOP, flag, setFlag, has, give, remove, scaleAt, resetGame } from './state.js';
import { SCENES, ITEMS, COMBINES, objectiveText } from './story.js';
import { paintDockBackground, paintDockAnimated } from './paint-dock.js';
import { paintQuartersBackground, paintQuartersAnimated } from './paint-quarters.js';
import { paintPoolsBackground, paintPoolsAnimated } from './paint-pools.js';
import { paintLampBackground, paintLampAnimated } from './paint-lamp.js';
import { drawWren } from './actors.js';
import {
  drawInventoryStrip, drawSentence, drawLocationAndObjective, drawButtons,
  drawDialogue, drawChoices, choiceRects, drawToast, drawHotspotHighlight,
  drawCursor, drawTitleCard, drawEpilogueCard, slotRect, BUTTONS,
} from './ui.js';
import { finishFrame, clamp } from './paint-kit.js';
import { initAudio, setMuted, sfx } from './audio.js';
import { attachInput } from './input.js';
import { installTestHooks } from './test-hooks.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const PAINTERS = {
  dock: [paintDockBackground, paintDockAnimated],
  quarters: [paintQuartersBackground, paintQuartersAnimated],
  pools: [paintPoolsBackground, paintPoolsAnimated],
  lamp: [paintLampBackground, paintLampAnimated],
};
const bgCache = new Map();

function backgroundFor(sceneId) {
  const key = `${sceneId}:${flag('lampLit') ? 'lit' : 'dark'}`;
  if (!bgCache.has(key)) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    PAINTERS[sceneId][0](off.getContext('2d'));
    bgCache.set(key, off);
  }
  return bgCache.get(key);
}

// ---------- the api story handlers talk to ----------
let dialogueStartedAt = 0;
const api = {
  say(who, text) { S.dialogue.push({ who, text }); },
  think(text) { S.dialogue.push({ who: 'Wren', text }); },
  narrate(text) { S.dialogue.push({ who: '', text }); },
  choices(list) { S.dialogue.push({ choices: list }); },
  give, remove, has, flag, setFlag,
  sfx(name) { if (sfx[name]) sfx[name](); },
  toast(text) { S.toast = { text, until: S.time + 2.6 }; },
  goto(sceneId, x, y) {
    S.scene = sceneId;
    S.wren.x = x; S.wren.y = y; S.wren.tx = x; S.wren.ty = y;
    S.wren.moving = false; S.wren.onArrive = null;
    S.hover = null;
    S.fade = 1;
    announce(SCENES[sceneId].name);
  },
  endGame() {
    S.endingAt = S.time + 3.4;
    setTimeout(() => { if (!S.muted) sfx.horn(); }, 900);
  },
};

function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

function currentScene() { return SCENES[S.scene]; }

function visibleHotspots() {
  return currentScene().hotspots.filter((h) => !h.visible || h.visible());
}

function hotspotAt(x, y) {
  if (y > HUD_TOP) return null;
  const list = visibleHotspots();
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function itemAt(x, y) {
  for (let i = 0; i < S.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return S.inventory[i];
  }
  return null;
}

function walkTo(x, y, run, onArrive) {
  const band = currentScene().walkBand;
  S.wren.tx = clamp(x, 36, W - 36);
  S.wren.ty = clamp(y, band.top, band.bottom);
  S.wren.running = !!run;
  S.wren.moving = true;
  S.wren.onArrive = onArrive || null;
  if (S.testMode) {
    S.wren.x = S.wren.tx;
    S.wren.y = S.wren.ty;
    S.wren.moving = false;
    const fn = S.wren.onArrive;
    S.wren.onArrive = null;
    if (fn) fn();
  }
}

function interactWith(hotspot, itemId) {
  const run = () => {
    if (itemId) {
      const handler = hotspot.useItem && hotspot.useItem[itemId];
      if (handler) { handler(api); return; }
      api.think(`The ${ITEMS[itemId].name} and the ${hotspot.name} have nothing to say to each other.`);
      sfx.deny();
      return;
    }
    hotspot.use(api);
  };
  const [sx, sy] = hotspot.stand;
  const near = Math.abs(S.wren.x - sx) < 26 && Math.abs(S.wren.y - sy) < 30;
  if (near || S.testMode) {
    S.wren.facing = hotspot.x + hotspot.w / 2 >= S.wren.x ? 1 : -1;
    walkTo(sx, sy, false, run);
  } else {
    walkTo(sx, sy, S.wren.running, run);
  }
}

function advanceDialogue() {
  const entry = S.dialogue[0];
  if (!entry || entry.choices) return;
  const shown = shownChars(entry);
  if (shown < entry.text.length && !S.testMode) {
    dialogueStartedAt = S.time - 99; // reveal the rest at once
    return;
  }
  S.dialogue.shift();
  dialogueStartedAt = S.time;
  if (entry.who === 'Bram') sfx.talk();
  else if (entry.who === 'Wren') sfx.blip();
}

function shownChars(entry) {
  if (S.testMode) return entry.text.length;
  return Math.min(entry.text.length, Math.floor((S.time - dialogueStartedAt) * 46));
}

function speakerPos(entry) {
  if (entry.who === 'Bram' && S.scene === 'dock') return { x: 453, y: 338 };
  if (entry.who === 'Wren') {
    return { x: S.wren.x, y: S.wren.y - 176 * S.wren.scale };
  }
  return { x: W / 2, y: 210 };
}

function startGame() {
  resetGame();
  initAudio();
  api.narrate('Gullharbour, dusk. The Ninth Light is dark, the storm is stacking its clouds, and the midnight ferry is already on the water.');
  api.think('Oil, trim, light. In that order. Gran underlined it twice, so it must be important.');
  announce('Keeper of the Ninth Light. ' + objectiveText());
}

function handleClick(x, y, right, double) {
  initAudio();
  if (S.mode === 'title') { startGame(); return; }
  if (S.mode === 'ending') { S.mode = 'title'; return; }

  // dialogue first: a click reads on
  const entry = S.dialogue[0];
  if (entry) {
    if (entry.choices) {
      for (const r of choiceRects(entry)) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          S.dialogue.shift();
          dialogueStartedAt = S.time;
          r.choice.run(api);
          return;
        }
      }
      return;
    }
    advanceDialogue();
    return;
  }

  // top-right buttons
  for (const b of BUTTONS) {
    if (Math.hypot(x - b.x, y - (b.y + 14)) <= b.r + 4) {
      if (b.id === 'hint') showHint();
      else toggleMute();
      return;
    }
  }

  // inventory
  const item = itemAt(x, y);
  if (item) {
    if (right) {
      api.think(ITEMS[item].look);
      return;
    }
    if (S.selected && S.selected !== item) {
      const key = [S.selected, item].sort().join('+');
      const combine = COMBINES[key] || COMBINES[`${S.selected}+${item}`] || COMBINES[`${item}+${S.selected}`];
      const held = S.selected;
      S.selected = null;
      if (combine) combine(api);
      else {
        sfx.deny();
        api.think(`The ${ITEMS[held].name} plus the ${ITEMS[item].name} equals a mess, not a solution.`);
      }
      return;
    }
    S.selected = S.selected === item ? null : item;
    sfx.blip();
    return;
  }

  const hotspot = hotspotAt(x, y);
  if (right) {
    if (S.selected) { S.selected = null; return; }
    if (hotspot) hotspot.look(api);
    return;
  }
  if (hotspot) {
    const held = S.selected;
    S.selected = null;
    S.wren.running = double;
    interactWith(hotspot, held);
    return;
  }
  if (y < HUD_TOP) {
    S.wren.running = double;
    walkTo(x, Math.max(y, currentScene().walkBand.top), double);
  }
}

function showHint() {
  api.think(objectiveText());
  sfx.blip();
}

function toggleMute() {
  S.muted = !S.muted;
  setMuted(S.muted);
  api.toast(S.muted ? 'Sound off' : 'Sound on');
}

const keysDown = new Set();
let tabIndex = -1;
function handleKey(key) {
  initAudio();
  if (S.mode === 'title' && (key === ' ' || key === 'enter')) { startGame(); return; }
  if (S.mode !== 'play') return;
  keysDown.add(key);
  const entry = S.dialogue[0];
  if (entry && entry.choices && /^[1-9]$/.test(key)) {
    const choice = entry.choices[Number(key) - 1];
    if (choice) {
      S.dialogue.shift();
      dialogueStartedAt = S.time;
      choice.run(api);
    }
    return;
  }
  if ((key === ' ' || key === 'enter') && entry && !entry.choices) { advanceDialogue(); return; }
  if (key === 'h') showHint();
  else if (key === 'm') toggleMute();
  else if (key === 'escape') { S.selected = null; }
  else if (key === 'tab') {
    const list = visibleHotspots();
    tabIndex = (tabIndex + 1) % list.length;
    const h = list[tabIndex];
    S.mouse.x = h.x + h.w / 2;
    S.mouse.y = h.y + h.h / 2;
    S.mouse.inside = true;
  } else if (key === 'e' && S.hover && !entry) {
    const held = S.selected;
    S.selected = null;
    interactWith(S.hover, held);
  }
}

attachInput(canvas, {
  click: handleClick,
  key: (key, ev) => { if (key === 'tab') ev.preventDefault(); handleKey(key); },
  keyUp: (key) => keysDown.delete(key),
});

function updateKeyboardWalk(dt) {
  if (S.mode !== 'play' || S.dialogue.length > 0) return;
  let dx = 0;
  let dy = 0;
  if (keysDown.has('arrowleft') || keysDown.has('a')) dx -= 1;
  if (keysDown.has('arrowright') || keysDown.has('d')) dx += 1;
  if (keysDown.has('arrowup') || keysDown.has('w')) dy -= 1;
  if (keysDown.has('arrowdown') || keysDown.has('s')) dy += 1;
  if (dx || dy) {
    const band = currentScene().walkBand;
    walkTo(S.wren.x + dx * 60, clamp(S.wren.y + dy * 34, band.top, band.bottom), keysDown.has('shift'));
  }
}

let stepAcc = 0;
function updateWren(dt) {
  const w = S.wren;
  w.scale = scaleAt(currentScene(), w.y);
  if (!w.moving) return;
  const dx = w.tx - w.x;
  const dy = w.ty - w.y;
  const dist = Math.hypot(dx, dy);
  const speed = (w.running ? 460 : 252) * (0.72 + w.scale * 0.34);
  if (dist < 4) {
    w.x = w.tx; w.y = w.ty;
    w.moving = false;
    const fn = w.onArrive;
    w.onArrive = null;
    if (fn) fn();
    return;
  }
  const step = Math.min(dist, speed * dt);
  w.x += (dx / dist) * step;
  w.y += (dy / dist) * step;
  if (Math.abs(dx) > 6) w.facing = dx > 0 ? 1 : -1;
  w.walkPhase += step / 24;
  stepAcc += step;
  if (stepAcc > 64) { stepAcc = 0; sfx.step(); }
}

function updateHoverAndSentence() {
  S.hoverItem = itemAt(S.mouse.x, S.mouse.y);
  S.hover = hotspotAt(S.mouse.x, S.mouse.y);
  if (S.mode !== 'play') { S.sentence = ''; return; }
  if (S.hoverItem) {
    S.sentence = S.selected && S.selected !== S.hoverItem
      ? `Use ${ITEMS[S.selected].name} with ${ITEMS[S.hoverItem].name}`
      : ITEMS[S.hoverItem].name;
  } else if (S.hover) {
    S.sentence = S.selected
      ? `Use ${ITEMS[S.selected].name} with ${S.hover.name}`
      : `${S.hover.verb} ${S.hover.name}`;
  } else if (S.selected) {
    S.sentence = `Use ${ITEMS[S.selected].name} with\u2026`;
  } else {
    S.sentence = '';
  }
}

function render() {
  const t = S.time;
  const sceneId = S.mode === 'title' ? 'dock' : S.scene;
  ctx.drawImage(backgroundFor(sceneId), 0, 0);
  PAINTERS[sceneId][1](ctx, t);
  if (S.mode !== 'title') {
    drawHotspotHighlight(ctx, S.hover, t);
    drawWren(ctx, S.wren.x, S.wren.y, S.wren.scale, S.wren.facing, S.wren.walkPhase, S.wren.moving, t);
  } else {
    drawWren(ctx, 560, 548, 0.98, 1, 0, false, t);
  }
  finishFrame(ctx, W, H, S.mode === 'title' ? 0.42 : 0.3);

  if (S.mode === 'title') {
    drawTitleCard(ctx, t);
    drawCursor(ctx);
    return;
  }
  drawLocationAndObjective(ctx, currentScene().name);
  drawButtons(ctx);
  drawInventoryStrip(ctx, t);
  drawSentence(ctx);
  const entry = S.dialogue[0];
  if (entry && entry.choices) drawChoices(ctx, entry);
  else if (entry) drawDialogue(ctx, entry, speakerPos(entry), shownChars(entry));
  drawToast(ctx, t);
  if (S.fade > 0) {
    ctx.fillStyle = `rgba(6,8,18,${S.fade})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (S.mode === 'ending') drawEpilogueCard(ctx, t);
  drawCursor(ctx);
}

let lastNow = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  S.time += dt;
  if (S.fade > 0) S.fade = Math.max(0, S.fade - dt * 2.6);
  updateKeyboardWalk(dt);
  updateWren(dt);
  updateHoverAndSentence();
  if (S.endingAt && S.time >= S.endingAt && S.dialogue.length === 0 && S.mode === 'play') {
    S.mode = 'ending';
    S.endingAt = null;
    announce('The Ninth Light burns. The end.');
  }
  render();
  requestAnimationFrame(frame);
}

function fitCanvas() {
  // CSS keeps the canvas at 16:9 inside the window; nothing to measure here.
}
fitCanvas();
S.wren.scale = scaleAt(currentScene(), S.wren.y);
requestAnimationFrame(frame);

installTestHooks(api, {
  startGame,
  handleClick,
  interactWith,
  hotspotAt,
  visibleHotspots,
  advanceDialogue,
  backgroundFor,
});
