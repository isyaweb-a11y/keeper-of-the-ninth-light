// paint-dock.js — Gullharbour at dusk: storm stacking up, ferry boat bobbing,
// the dark lighthouse over the cottage, and Bram holding court by his crates.

import { vGrad, glow, blob, poly, ellipse, dabs, ridge, stars, rng, flicker } from './paint-kit.js';
import { drawBram, drawGull } from './actors.js';
import { flag, has } from './state.js';

export function paintDockBackground(ctx) {
  // sky: indigo storm over a last band of amber
  vGrad(ctx, 0, 0, 1280, 330, [
    [0, '#101a38'], [0.45, '#1d2c52'], [0.75, '#37506e'], [0.92, '#8a6a58'], [1, '#c98a4e'],
  ]);
  stars(ctx, 41, 130, 190, 0.75);
  // crescent moon, top left
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(150, 78, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16224a';
  ctx.beginPath(); ctx.arc(166, 70, 23, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 150, 78, 90, 'rgba(240,230,200,0.35)', 0.35);
  // storm clouds rolling in from the right
  const r = rng(7);
  for (let i = 0; i < 26; i++) {
    const x = 560 + r() * 760;
    const y = 6 + r() * 120;
    const w = 130 + r() * 240;
    ctx.fillStyle = i % 3 ? 'rgba(24,32,58,0.55)' : 'rgba(38,48,80,0.5)';
    blob(ctx, [[x, y], [x + w * 0.4, y - 26 - r() * 22], [x + w, y - 8], [x + w * 0.8, y + 26], [x + w * 0.25, y + 30]]);
    ctx.fill();
  }
  dabs(ctx, 11, 0, 0, 1280, 300, ['#2a3c66', '#46587e', '#c98a4e'], 130, 46, 0.1);

  // sea
  vGrad(ctx, 0, 318, 1280, 150, [[0, '#7a6248'], [0.12, '#33506b'], [0.55, '#1d3a55'], [1, '#16283f']]);
  ridge(ctx, 23, 316, 26, '#22354f'); // distant headland
  ridge(ctx, 29, 330, 16, '#182a42');
  // far-off ferry silhouette with lit windows, feeling for the harbour
  ctx.fillStyle = '#101c30';
  poly(ctx, [[96, 330], [196, 330], [182, 344], [110, 344]]);
  ctx.fill();
  ctx.fillRect(126, 316, 44, 15);
  ctx.fillRect(160, 302, 6, 16);
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 5; i++) ctx.fillRect(112 + i * 17, 334, 5, 4);
  glow(ctx, 150, 334, 46, 'rgba(255,200,110,0.5)', 0.4);

  // lighthouse rock and tower, right side; lamp dark (until it isn't)
  ctx.fillStyle = '#232c42';
  blob(ctx, [[880, 470], [920, 380], [1010, 350], [1110, 372], [1160, 470]]);
  ctx.fill();
  dabs(ctx, 31, 880, 360, 280, 120, ['#2e3a58', '#1a2238', '#3d4c70'], 90, 30, 0.2);
  const tower = ctx.createLinearGradient(968, 0, 1072, 0);
  tower.addColorStop(0, '#8d94a8');
  tower.addColorStop(0.5, '#e8e4da');
  tower.addColorStop(1, '#6d7488');
  ctx.fillStyle = tower;
  poly(ctx, [[972, 392], [984, 118], [1056, 118], [1068, 392]]);
  ctx.fill();
  // red bands
  ctx.fillStyle = '#a52a24';
  poly(ctx, [[978, 316], [1062, 316], [1065, 356], [975, 356]]); ctx.fill();
  poly(ctx, [[984, 196], [1056, 196], [1058, 234], [982, 234]]); ctx.fill();
  // gallery and lamp room
  ctx.fillStyle = '#2c3140';
  ctx.fillRect(966, 104, 108, 14);
  ctx.fillRect(982, 58, 76, 48);
  ctx.fillStyle = '#39404f';
  poly(ctx, [[976, 60], [1020, 30], [1064, 60]]); ctx.fill();
  ctx.fillStyle = flag('lampLit') ? '#ffd98a' : '#141b2c';
  ctx.fillRect(990, 66, 60, 34);
  ctx.strokeStyle = '#2c3140';
  ctx.lineWidth = 4;
  ctx.strokeRect(990, 66, 60, 34);
  ctx.beginPath(); ctx.moveTo(1020, 66); ctx.lineTo(1020, 100); ctx.stroke();
  // tower window
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(1012, 262, 15, 22);
  glow(ctx, 1020, 273, 40, 'rgba(255,190,100,0.5)', 0.45);

  // keeper's cottage at the tower's foot
  ctx.fillStyle = '#4a3a30';
  ctx.fillRect(862, 386, 238, 104);
  dabs(ctx, 37, 862, 386, 238, 104, ['#5a4636', '#3c2f26', '#6a5240'], 110, 24, 0.22);
  ctx.fillStyle = '#2e2622'; // slate roof
  poly(ctx, [[846, 392], [981, 322], [1116, 392]]);
  ctx.fill();
  dabs(ctx, 39, 860, 330, 240, 60, ['#3d3430', '#241e1c'], 60, 22, 0.25);
  ctx.fillStyle = '#5a4a3a'; // chimney with a thread of smoke
  ctx.fillRect(1052, 318, 24, 44);
  // door (hotspot: cottage-door) and warm window
  ctx.fillStyle = '#274d46';
  ctx.fillRect(920, 396, 66, 94);
  ctx.strokeStyle = '#17332e';
  ctx.lineWidth = 4;
  ctx.strokeRect(920, 396, 66, 94);
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath(); ctx.arc(974, 446, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffca72';
  ctx.fillRect(1016, 404, 54, 48);
  ctx.strokeStyle = '#3c2f26';
  ctx.lineWidth = 5;
  ctx.strokeRect(1016, 404, 54, 48);
  ctx.beginPath();
  ctx.moveTo(1043, 404); ctx.lineTo(1043, 452);
  ctx.moveTo(1016, 428); ctx.lineTo(1070, 428);
  ctx.stroke();
  glow(ctx, 1043, 428, 84, 'rgba(255,180,90,0.5)', 0.5);
  // window box flowers
  ctx.fillStyle = '#c64a3a';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(1022 + i * 9, 458, 4, 0, Math.PI * 2); ctx.fill(); }

  // dock planks in perspective
  vGrad(ctx, 0, 452, 1280, 168, [[0, '#4c3d2f'], [0.4, '#3d3026'], [1, '#2a2019']]);
  const pr = rng(53);
  ctx.strokeStyle = 'rgba(16,11,7,0.65)';
  for (let i = 0; i < 9; i++) {
    const y = 460 + i * i * 2.1 + i * 8;
    ctx.lineWidth = 2 + i * 0.35;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y - 6); ctx.stroke();
  }
  for (let i = 0; i < 15; i++) {
    const x = i * 92 + pr() * 30;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, 456); ctx.lineTo(x - 60 + i * 9, 620); ctx.stroke();
  }
  dabs(ctx, 59, 0, 452, 1280, 168, ['#5c4a36', '#33281e', '#6a563e'], 170, 34, 0.18);
  // puddles catching the last light
  ellipse(ctx, 470, 578, 96, 13, 'rgba(120,150,190,0.28)');
  ellipse(ctx, 880, 592, 120, 14, 'rgba(255,190,110,0.16)');
  ellipse(ctx, 180, 596, 80, 11, 'rgba(120,150,190,0.22)');

  // crates under the toolbox
  crate(ctx, 548, 452, 118, 66);
  crate(ctx, 566, 402, 88, 54);
  crate(ctx, 660, 468, 74, 52);
  // barrels and rope coils as set dressing
  barrelShape(ctx, 846, 470, 54, 74, '#5a4632');
  ctx.strokeStyle = '#8a7350';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(420, 540, 34, 11, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(420, 534, 26, 8, 0, 0, Math.PI * 2); ctx.stroke();

  // signpost to the tide pools
  ctx.fillStyle = '#3d3026';
  ctx.fillRect(64, 452, 12, 96);
  ctx.fillStyle = '#6a563e';
  poly(ctx, [[40, 458], [150, 458], [168, 472], [150, 486], [40, 486]]);
  ctx.fill();
  ctx.fillStyle = '#f0e2c4';
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE POOLS', 98, 478);
}

function crate(ctx, x, y, w, h) {
  ctx.fillStyle = '#6a5238';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#46351f';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + h);
  ctx.moveTo(x + w, y); ctx.lineTo(x, y + h);
  ctx.stroke();
  dabs(ctx, x, x, y, w, h, ['#7a5f40', '#54402a'], 26, 18, 0.25);
}

export function barrelShape(ctx, x, y, w, h, color) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#3c2f22');
  g.addColorStop(0.45, color);
  g.addColorStop(1, '#2e2318');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x + 6, y);
  ctx.quadraticCurveTo(x - 4, y + h / 2, x + 6, y + h);
  ctx.lineTo(x + w - 6, y + h);
  ctx.quadraticCurveTo(x + w + 4, y + h / 2, x + w - 6, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#57452e';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + 3, w / 2 - 5, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,12,0.8)';
  ctx.lineWidth = 5;
  for (const t of [0.22, 0.55, 0.86]) {
    ctx.beginPath();
    ctx.moveTo(x - 1, y + h * t);
    ctx.quadraticCurveTo(x + w / 2, y + h * t + 7, x + w + 1, y + h * t);
    ctx.stroke();
  }
}

export function paintDockAnimated(ctx, t) {
  // water shimmer
  const r = rng(97);
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const x = r() * 1280;
    const y = 326 + r() * 118;
    const w = 14 + r() * 44;
    const ph = Math.sin(t * 1.7 + i * 1.93);
    ctx.globalAlpha = 0.1 + 0.14 * Math.abs(ph);
    ctx.fillStyle = y < 356 ? '#e8b478' : '#9fc2e0';
    ctx.fillRect(x + ph * 7, y, w, 2.2);
  }
  ctx.restore();
  // chimney smoke drifting
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.14 + i / 7) % 1;
    ctx.globalAlpha = 0.28 * (1 - ph);
    ctx.fillStyle = '#c8d2e2';
    ctx.beginPath();
    ctx.arc(1064 + ph * 66 + Math.sin(t + i) * 4, 312 - ph * 74, 7 + ph * 17, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // lit lamp beam sweeping, once the lamp is lit
  if (flag('lampLit')) {
    const a = Math.sin(t * 0.45) * 0.5;
    ctx.save();
    ctx.translate(1020, 83);
    ctx.rotate(a);
    const beam = ctx.createLinearGradient(0, 0, -620, 0);
    beam.addColorStop(0, 'rgba(255,220,150,0.5)');
    beam.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = beam;
    poly(ctx, [[0, -12], [-620, -86], [-620, 86], [0, 12]]);
    ctx.fill();
    ctx.restore();
    glow(ctx, 1020, 83, 130, 'rgba(255,205,120,0.65)', 0.7);
  }

  // ferry boat bobbing at its mooring
  const bob = Math.sin(t * 1.15) * 4;
  const tilt = Math.sin(t * 0.9) * 0.012;
  ctx.save();
  ctx.translate(200, 408 + bob);
  ctx.rotate(tilt);
  ctx.fillStyle = '#274d46';
  poly(ctx, [[-148, 0], [148, 0], [112, 46], [-104, 46]]);
  ctx.fill();
  ctx.fillStyle = '#c63a2e';
  ctx.fillRect(-148, -7, 296, 9);
  ctx.fillStyle = '#e8e0cc';
  ctx.fillRect(-58, -52, 104, 46);
  ctx.fillStyle = '#8a4a34';
  poly(ctx, [[-66, -52], [54, -52], [40, -68], [-52, -68]]);
  ctx.fill();
  ctx.fillStyle = '#ffca72';
  ctx.fillRect(-44, -42, 26, 24);
  ctx.fillRect(2, -42, 26, 24);
  glow(ctx, -6, -30, 70, 'rgba(255,190,100,0.45)', 0.45 * flicker(t, 5));
  ctx.strokeStyle = '#3d3026';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(84, 0); ctx.lineTo(84, -118); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(84, -124, 7, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 84, -124, 44, 'rgba(255,200,110,0.55)', 0.55 * flicker(t, 8));
  ctx.fillStyle = '#f0e2c4';
  ctx.font = 'italic 700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Marrow Maid', -6, 30);
  ctx.restore();
  // mooring rope to the dock
  ctx.strokeStyle = 'rgba(160,135,95,0.8)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(338, 404 + bob);
  ctx.quadraticCurveTo(392, 452, 428, 486);
  ctx.stroke();

  // gull on its post
  ctx.fillStyle = '#3d3026';
  ctx.fillRect(226, 322, 15, 132);
  ctx.fillRect(214, 316, 39, 12);
  drawGull(ctx, 234, 318, 1.05, t);

  // bucket of mackerel
  if (!has('fish') && !flag('catFed')) {
    ctx.fillStyle = '#5c6672';
    poly(ctx, [[320, 478], [374, 478], [366, 522], [328, 522]]);
    ctx.fill();
    ctx.fillStyle = '#39404f';
    ctx.beginPath(); ctx.ellipse(347, 478, 27, 7, 0, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(334 + i * 13, 472);
      ctx.rotate(-0.5 + i * 0.42);
      ctx.fillStyle = '#9fc2d8';
      ctx.beginPath(); ctx.ellipse(0, -12, 6, 17, 0, 0, Math.PI * 2); ctx.fill();
      poly(ctx, [[-6, -26], [6, -26], [0, -38]]);
      ctx.fill();
      ctx.restore();
    }
  }

  // Bram, holding court
  drawBram(ctx, 453, 524, 0.94, t, flag('toolboxOpen') || flag('teaGiven'));

  // toolbox on the crates, lid open once Bram trusts you
  ctx.fillStyle = '#7a3a2a';
  ctx.fillRect(562, 446, 92, 44);
  ctx.strokeStyle = '#4a2016';
  ctx.lineWidth = 3.4;
  ctx.strokeRect(562, 446, 92, 44);
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(598, 462, 20, 14);
  if (flag('toolboxOpen')) {
    ctx.save();
    ctx.translate(562, 446);
    ctx.rotate(-0.9);
    ctx.fillStyle = '#8a4432';
    ctx.fillRect(0, -16, 92, 16);
    ctx.restore();
    if (!has('wrench') && !flag('tapOpen')) {
      ctx.strokeStyle = '#c8ccd4';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(588, 448); ctx.lineTo(626, 434); ctx.stroke();
      ctx.beginPath(); ctx.arc(632, 432, 8, 0.6, 5.4); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#8a4432';
    ctx.fillRect(562, 430, 92, 17);
    ctx.fillStyle = '#e8e0cc';
    ctx.font = '700 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('4 · 7 · 2', 608, 442);
  }

  // the oil barrel and its famous tap
  barrelShape(ctx, 712, 398, 86, 122, '#6a563e');
  ctx.fillStyle = '#2e2622';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAMP OIL', 755, 446);
  ctx.strokeStyle = '#8a8f98';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(755, 478); ctx.lineTo(755, 500); ctx.stroke();
  ctx.strokeStyle = flag('tapOpen') ? '#c8ccd4' : '#a86a3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(738, 472); ctx.lineTo(772, 472);
  ctx.moveTo(755, 460); ctx.lineTo(755, 484);
  ctx.stroke();
  if (flag('tapOpen')) {
    ctx.fillStyle = 'rgba(232,178,84,0.85)';
    const drip = (t * 0.9) % 1;
    ctx.beginPath(); ctx.arc(755, 502 + drip * 16, 3, 0, Math.PI * 2); ctx.fill();
    ellipse(ctx, 755, 524, 17, 4, 'rgba(232,178,84,0.35)');
  }

  // fishing net on its post
  ctx.fillStyle = '#3d3026';
  ctx.fillRect(856, 336, 13, 158);
  ctx.fillRect(826, 336, 72, 11);
  if (!has('net') && !flag('spectaclesFound')) {
    ctx.strokeStyle = 'rgba(220,228,238,0.75)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(832 + i * 10, 348);
      ctx.quadraticCurveTo(836 + i * 9, 420, 844 + i * 7, 478);
      ctx.stroke();
    }
    for (let j = 0; j <= 6; j++) {
      ctx.beginPath();
      ctx.moveTo(830, 352 + j * 21);
      ctx.quadraticCurveTo(862, 362 + j * 21, 894, 352 + j * 21);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a7350';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(862, 348, 33, 9, 0, 0, Math.PI * 2); ctx.stroke();
  }

  // harbour bell on its frame
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(1012, 474); ctx.lineTo(1012, 322);
  ctx.moveTo(1064, 474); ctx.lineTo(1064, 322);
  ctx.moveTo(998, 322); ctx.lineTo(1078, 322);
  ctx.stroke();
  const sway = Math.sin(t * 1.3) * 0.03;
  ctx.save();
  ctx.translate(1038, 326);
  ctx.rotate(sway);
  const bellGrad = ctx.createLinearGradient(-30, 0, 30, 0);
  bellGrad.addColorStop(0, '#8a6a2a');
  bellGrad.addColorStop(0.5, '#f2d06e');
  bellGrad.addColorStop(1, '#7a5a22');
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-11, 0);
  ctx.quadraticCurveTo(-30, 42, -34, 72);
  ctx.lineTo(34, 72);
  ctx.quadraticCurveTo(30, 42, 11, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,68,22,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-32, 60); ctx.lineTo(32, 60); ctx.stroke();
  ctx.fillStyle = '#5a4416';
  ctx.beginPath(); ctx.arc(0, 79, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  glow(ctx, 1038, 368, 62, 'rgba(255,205,110,0.4)', 0.35);

  // notice board
  ctx.fillStyle = '#3d3026';
  ctx.fillRect(1104, 462, 12, 66);
  ctx.fillRect(1172, 462, 12, 66);
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(1096, 356, 96, 118);
  ctx.strokeStyle = '#33281e';
  ctx.lineWidth = 5;
  ctx.strokeRect(1096, 356, 96, 118);
  ctx.fillStyle = '#e8dfc8';
  ctx.fillRect(1106, 366, 76, 44);
  ctx.fillRect(1106, 418, 34, 44);
  ctx.fillStyle = '#f2e3b8';
  ctx.fillRect(1148, 418, 34, 44);
  ctx.fillStyle = '#4a3a30';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('FERRY', 1144, 384);
  ctx.fillText('MIDNIGHT', 1144, 400);
  ctx.font = '700 10px Georgia, serif';
  ctx.fillText('LOST:', 1123, 434);
  ctx.fillText('SPECS', 1123, 447);
  ctx.fillText('GULL', 1165, 434);
  ctx.fillText('PROMOTED', 1165, 447);
}
