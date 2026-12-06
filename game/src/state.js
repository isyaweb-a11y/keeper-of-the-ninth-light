// state.js — everything the game remembers: where Wren is, what she carries,
// which puzzles are solved, and the small kindnesses the ending remembers back.

export const W = 1280;
export const H = 720;
export const HUD_TOP = 612; // inventory strip starts here; the scene plays above it

export const S = {
  mode: 'title', // title | play | ending
  scene: 'dock',
  time: 0,
  flags: {},
  inventory: [],
  selected: null, // item id held in the cursor, ready to use on something
  hover: null, // hotspot under the cursor
  hoverItem: null,
  mouse: { x: W / 2, y: H / 2, inside: false },
  sentence: '', // the classic action line: "Use wrench with oil tap"
  dialogue: [], // queue of { who, text, choices }
  dialogueShownAt: 0,
  thought: '', // Wren's current objective line, shown when nobody is speaking
  toast: null, // { text, until } small floating confirmation, e.g. "Taken: fishing net"
  muted: false,
  testMode: false, // autopilot: instant walking, dialogue auto-advances
  wren: {
    x: 640, y: 560, tx: 640, ty: 560,
    facing: 1, moving: false, running: false,
    walkPhase: 0, onArrive: null, scale: 1,
  },
};

export function flag(name) { return !!S.flags[name]; }
export function setFlag(name, value = true) { S.flags[name] = value; }

export function has(item) { return S.inventory.includes(item); }

export function give(item) {
  if (!has(item)) S.inventory.push(item);
}

export function remove(item) {
  S.inventory = S.inventory.filter((i) => i !== item);
  if (S.selected === item) S.selected = null;
}

// How tall Wren stands at a given floor depth: nearer the camera, bigger.
// Each scene sets its own walk band; this maps y inside the band to a scale.
export function scaleAt(scene, y) {
  const { top, bottom } = scene.walkBand;
  const t = Math.min(1, Math.max(0, (y - top) / (bottom - top)));
  return scene.scaleFar + (scene.scaleNear - scene.scaleFar) * t;
}

export function resetGame() {
  S.mode = 'play';
  S.scene = 'dock';
  S.flags = {};
  S.inventory = [];
  S.selected = null;
  S.hover = null;
  S.dialogue = [];
  S.thought = '';
  S.toast = null;
  S.wren.x = 560; S.wren.y = 548; S.wren.tx = 560; S.wren.ty = 548;
  S.wren.facing = 1; S.wren.moving = false; S.wren.onArrive = null;
}
