// paint-pools.js — the cliff garden and tide pools at dusk: glassy water,
// anemones, Gran's sea-mint, and one crab of unusual confidence.

import { vGrad, glow, blob, poly, ellipse, dabs, ridge, stars, rng } from './paint-kit.js';
import { flag, has } from './state.js';

export function paintPoolsBackground(ctx) {
  vGrad(ctx, 0, 0, 1280, 320, [
    [0, '#121e3e'], [0.5, '#21355c'], [0.82, '#47607c'], [1, '#b07a4e'],
  ]);
  stars(ctx, 83, 110, 170, 0.7);
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(1128, 84, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#18284c';
  ctx.beginPath(); ctx.arc(1143, 76, 21, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 1128, 84, 84, 'rgba(240,230,200,0.35)', 0.35);
  const r = rng(89);
  for (let i = 0; i < 18; i++) {
    const x = 500 + r() * 820;
    const y = 4 + r() * 104;
    const w = 120 + r() * 220;
    ctx.fillStyle = i % 3 ? 'rgba(24,32,58,0.5)' : 'rgba(40,52,84,0.45)';
    blob(ctx, [[x, y], [x + w * 0.4, y - 22], [x + w, y - 6], [x + w * 0.75, y + 24], [x + w * 0.2, y + 26]]);
    ctx.fill();
  }

  // sea beyond the cliff edge
  vGrad(ctx, 0, 296, 1280, 120, [[0, '#8a6a4e'], [0.18, '#33506b'], [1, '#1a3049']]);
  ridge(ctx, 97, 300, 20, '#22354f');
  // whitecaps where the swell meets the rocks
  ctx.strokeStyle = 'rgba(230,240,248,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 22; i++) {
    const x = r() * 1280;
    const y = 352 + r() * 52;
    ctx.beginPath();
    ctx.arc(x, y, 12 + r() * 26, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  // lighthouse far behind, left — dark, waiting
  ctx.fillStyle = '#2a3350';
  poly(ctx, [[118, 356], [128, 190], [168, 190], [178, 356]]);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  poly(ctx, [[122, 300], [174, 300], [176, 330], [120, 330]]);
  ctx.fill();
  ctx.fillStyle = flag('lampLit') ? '#ffd98a' : '#141b2c';
  ctx.fillRect(132, 162, 32, 26);
  ctx.fillStyle = '#2c3140';
  poly(ctx, [[126, 164], [148, 142], [170, 164]]);
  ctx.fill();
  if (flag('lampLit')) glow(ctx, 148, 175, 110, 'rgba(255,205,120,0.6)', 0.65);

  // cliff-top ground: turf, stone, worn path
  vGrad(ctx, 0, 404, 1280, 216, [[0, '#3c4c3a'], [0.4, '#33402f'], [1, '#232d22']]);
  dabs(ctx, 101, 0, 404, 1280, 216, ['#4c6248', '#2c3a2c', '#5c7050'], 260, 30, 0.2);
  // path back to the dock, right side
  ctx.fillStyle = '#6a5c48';
  poly(ctx, [[1130, 620], [1210, 452], [1280, 440], [1280, 620]]);
  ctx.fill();
  dabs(ctx, 103, 1130, 440, 150, 180, ['#7a6c54', '#574a38'], 70, 22, 0.3);
  // scattered boulders
  for (const [x, y, w, h, seed] of [[300, 452, 120, 54, 1], [880, 440, 96, 46, 2], [60, 512, 90, 44, 3], [952, 512, 110, 50, 4]]) {
    ctx.fillStyle = '#39445c';
    blob(ctx, [[x, y], [x + w * 0.3, y - h], [x + w * 0.75, y - h * 0.8], [x + w, y]]);
    ctx.fill();
    dabs(ctx, seed * 17, x, y - h, w, h, ['#4a5878', '#2c3648', '#5c6c8c'], 40, 20, 0.28);
    ctx.fillStyle = 'rgba(240,230,210,0.16)';
    blob(ctx, [[x + w * 0.28, y - h * 0.92], [x + w * 0.55, y - h], [x + w * 0.7, y - h * 0.7], [x + w * 0.4, y - h * 0.62]]);
    ctx.fill();
  }
  // grass tufts and sea-pinks
  const gr = rng(107);
  ctx.strokeStyle = '#55704c';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = gr() * 1280;
    const y = 424 + gr() * 186;
    if (x > 400 && x < 840 && y > 440) continue; // keep the pool clear
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 3, y - 12, x + (gr() - 0.5) * 16, y - 18 - gr() * 10);
    ctx.stroke();
  }
  ctx.fillStyle = '#e88aa8';
  for (let i = 0; i < 40; i++) {
    const x = gr() * 1280;
    const y = 430 + gr() * 170;
    if (x > 400 && x < 840 && y > 440) continue;
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  // Gran's sea-mint patch, left
  ctx.fillStyle = '#2c3a2a';
  blob(ctx, [[92, 478], [130, 408], [226, 396], [272, 448], [252, 482]]);
  ctx.fill();
  dabs(ctx, 109, 96, 396, 176, 86, ['#3f7a52', '#2c5c3e', '#57a06a'], 150, 20, 0.4);
  ctx.fillStyle = '#b8a8e8';
  const mr = rng(113);
  for (let i = 0; i < 26; i++) {
    ctx.beginPath();
    ctx.arc(112 + mr() * 148, 408 + mr() * 62, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // little garden sign
  ctx.fillStyle = '#3d3026';
  ctx.fillRect(176, 462, 8, 34);
  ctx.fillStyle = '#6a563e';
  ctx.fillRect(128, 438, 104, 28);
  ctx.fillStyle = '#f0e2c4';
  ctx.font = '700 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SEA-MINT', 180, 457);

  // standing stone with the old carving
  ctx.fillStyle = '#46526e';
  blob(ctx, [[1012, 476], [1018, 300], [1042, 244], [1082, 252], [1102, 330], [1106, 476]]);
  ctx.fill();
  dabs(ctx, 127, 1012, 244, 96, 232, ['#57678a', '#39445c', '#6a7a9c'], 120, 24, 0.3);
  ctx.strokeStyle = 'rgba(20,26,42,0.75)';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(1058, 330, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(1058, 330, 7, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(1058 + Math.cos(a) * 32, 330 + Math.sin(a) * 32);
    ctx.lineTo(1058 + Math.cos(a) * 42, 330 + Math.sin(a) * 42);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(232,240,248,0.8)';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('IX', 1058, 410);
  // moss at its foot
  dabs(ctx, 131, 1000, 440, 120, 44, ['#3f7a52', '#2c5c3e'], 60, 18, 0.4);
}

function poolWater(ctx, cx, cy, rx, ry, t, seed) {
  const g = ctx.createRadialGradient(cx, cy - ry * 0.4, 10, cx, cy, rx);
  g.addColorStop(0, '#7fa8c8');
  g.addColorStop(0.45, '#3d6a8c');
  g.addColorStop(1, '#1d3a55');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  // sky reflection streaks
  const r = rng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 26; i++) {
    const x = cx - rx + r() * rx * 2;
    const y = cy - ry + r() * ry * 2;
    const ph = Math.sin(t * 1.4 + i * 2.1);
    ctx.globalAlpha = 0.12 + 0.16 * Math.abs(ph);
    ctx.fillStyle = i % 4 ? '#cfe4f4' : '#f0c890';
    ctx.fillRect(x + ph * 5, y, 16 + r() * 40, 2.4);
  }
  // moon glade
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.ellipse(cx + rx * 0.42, cy - ry * 0.3, rx * 0.16, ry * 0.4, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // wet rock rim
  ctx.strokeStyle = 'rgba(24,32,48,0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 3, ry + 3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(190,215,235,0.35)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 2, rx - 4, ry - 4, 0, Math.PI * 1.05, Math.PI * 1.75);
  ctx.stroke();
}

export function paintPoolsAnimated(ctx, t) {
  // small pool, left foreground
  poolWater(ctx, 196, 562, 128, 38, t, 137);
  // the deep pool, centre — where the spectacles glint
  poolWater(ctx, 620, 524, 206, 62, t, 139);
  // anemones waving under the surface
  const ar = rng(149);
  for (let i = 0; i < 14; i++) {
    const x = 470 + ar() * 300;
    const y = 500 + ar() * 44;
    const sway = Math.sin(t * 2 + i * 1.7) * 3;
    ctx.strokeStyle = i % 3 ? 'rgba(232,138,168,0.75)' : 'rgba(120,210,190,0.75)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + k * 4 + sway, y - 9, x + k * 6 + sway * 1.6, y - 15);
      ctx.stroke();
    }
  }
  // the glint of Bram's spectacles
  if (!flag('spectaclesFound')) {
    const gx = 612;
    const gy = 518 + Math.sin(t * 1.8) * 2;
    ctx.strokeStyle = 'rgba(220,230,240,0.9)';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(gx - 13, gy, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 13, gy, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - 2, gy - 3); ctx.lineTo(gx + 2, gy - 3); ctx.stroke();
    const sparkle = 0.5 + 0.5 * Math.sin(t * 3.2);
    glow(ctx, gx, gy, 34, 'rgba(220,238,255,0.7)', 0.35 + 0.4 * sparkle);
    ctx.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * sparkle})`;
    ctx.lineWidth = 2;
    const sr = 7 + sparkle * 6;
    ctx.beginPath();
    ctx.moveTo(gx - sr, gy - 12); ctx.lineTo(gx + sr, gy - 12);
    ctx.moveTo(gx, gy - 12 - sr); ctx.lineTo(gx, gy - 12 + sr);
    ctx.stroke();
  }

  // the crab, holding its position
  const cx = 894;
  const cy = 566;
  const clawWave = Math.sin(t * 1.6) > 0.86 ? -14 : 0;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#b84a2e';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-18, -8 + i * 4);
    ctx.quadraticCurveTo(-36, -12 + i * 7, -42, 2 + i * 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(18, -8 + i * 4);
    ctx.quadraticCurveTo(36, -12 + i * 7, 42, 2 + i * 3);
    ctx.stroke();
  }
  const shell = ctx.createRadialGradient(-6, -18, 4, 0, -10, 34);
  shell.addColorStop(0, '#e07a4a');
  shell.addColorStop(1, '#a83e24');
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.ellipse(0, -12, 27, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // claws
  ctx.fillStyle = '#c65430';
  ctx.beginPath(); ctx.ellipse(-30, -24, 12, 9, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(30, -24 + clawWave, 12, 9, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8c341e';
  poly(ctx, [[-40, -30], [-30, -24], [-42, -20]]);
  ctx.fill();
  poly(ctx, [[40, -30 + clawWave], [30, -24 + clawWave], [42, -20 + clawWave]]);
  ctx.fill();
  // eye stalks, unimpressed
  ctx.strokeStyle = '#8c341e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-7, -24); ctx.lineTo(-9, -36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -24); ctx.lineTo(9, -36); ctx.stroke();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath(); ctx.arc(-9, -38, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, -38, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // fireflies / sea-spray motes drifting
  const fr = rng(151);
  ctx.save();
  for (let i = 0; i < 22; i++) {
    const x = (fr() * 1280 + Math.sin(t * 0.4 + i * 2.4) * 26 + 1280) % 1280;
    const y = 380 + fr() * 200 + Math.cos(t * 0.6 + i) * 9;
    ctx.globalAlpha = 0.16 + 0.2 * Math.abs(Math.sin(t * 1.8 + i * 3.1));
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath(); ctx.arc(x, y, 2.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (has('mint')) {
    // picked patch looks a little thinner — handled by sign staying put
  }
}
