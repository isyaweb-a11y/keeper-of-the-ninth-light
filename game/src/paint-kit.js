// paint-kit.js — the brushes. Every background is painted with these at runtime:
// layered gradients, soft silhouettes, rim light, grain and vignette, so the game
// ships no image files and still looks hand-painted rather than flat-vector.

export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

// Deterministic pseudo-random from a seed, so painted texture is stable per scene.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function vGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [t, c] of stops) g.addColorStop(t, c);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function glow(ctx, x, y, r, color, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

// A soft-edged blob path through points — rocks, clouds, hills, bushes.
export function blob(ctx, pts, close = true) {
  ctx.beginPath();
  const n = pts.length;
  ctx.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  if (close) ctx.closePath();
}

export function poly(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Painterly dabs: hundreds of short translucent strokes inside a region, the
// cheap trick that makes flat shapes read as gouache.
export function dabs(ctx, seed, x, y, w, h, colors, count, len = 26, alpha = 0.16) {
  const r = rng(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = x + r() * w;
    const py = y + r() * h;
    const a = (r() - 0.5) * 0.9;
    ctx.strokeStyle = colors[(r() * colors.length) | 0];
    ctx.globalAlpha = alpha * (0.5 + r());
    ctx.lineWidth = 3 + r() * 7;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(a) * len * (0.5 + r()), py + Math.sin(a) * len * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}

// Silhouette ridge: a jagged horizon filled with one colour, for distant land.
export function ridge(ctx, seed, baseY, amp, color, w = 1280) {
  const r = rng(seed);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, baseY + amp);
  let y = baseY;
  for (let x = -20; x <= w + 20; x += 46) {
    y = baseY + (r() - 0.5) * amp;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w + 20, baseY + amp + 60);
  ctx.lineTo(-20, baseY + amp + 60);
  ctx.closePath();
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, alpha = 0.8) {
  const r = rng(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = r() * 1280;
    const y = r() * maxY;
    const s = r();
    ctx.globalAlpha = alpha * (0.25 + s * 0.75) * (1 - y / (maxY * 1.6));
    ctx.fillStyle = s > 0.85 ? '#ffe9c4' : '#dfe8ff';
    ctx.fillRect(x, y, s > 0.9 ? 2.4 : 1.4, s > 0.9 ? 2.4 : 1.4);
  }
  ctx.restore();
}

// Film grain + vignette over the finished frame; sells the painted look.
let grainCanvas = null;
export function finishFrame(ctx, w, h, vignette = 0.32) {
  if (!grainCanvas) {
    grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const g = grainCanvas.getContext('2d');
    const img = g.createImageData(256, 256);
    const r = rng(1234567);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 118 + ((r() * 90) | 0);
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.globalCompositeOperation = 'overlay';
  const pat = ctx.createPattern(grainCanvas, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, `rgba(4,6,16,${vignette})`);
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
}

// Warm light pool with a flicker, for lanterns, stoves and the great lamp.
export function flicker(t, seed = 0) {
  return 0.86 + 0.14 * Math.sin(t * 11 + seed) * Math.sin(t * 5.3 + seed * 2);
}
