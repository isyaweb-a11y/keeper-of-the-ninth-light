// paint-quarters.js — the keeper's cottage: woodsmoke, lamplight, a logbook
// in Gran's hand, and Miso supervising from the rug.

import { vGrad, glow, blob, poly, ellipse, dabs, rng, flicker } from './paint-kit.js';
import { drawCat } from './actors.js';
import { flag, has } from './state.js';

export function paintQuartersBackground(ctx) {
  // plaster wall, warm from the stove
  vGrad(ctx, 0, 0, 1280, 486, [[0, '#3a2e33'], [0.5, '#54403a'], [1, '#6a4c3c']]);
  dabs(ctx, 61, 0, 0, 1280, 486, ['#6a5244', '#46363a', '#7a5c48'], 220, 40, 0.14);
  // ceiling beams
  ctx.fillStyle = '#2c2019';
  for (const x of [60, 420, 780, 1140]) ctx.fillRect(x, 0, 34, 486);
  ctx.fillRect(0, 0, 1280, 26);
  // wainscot line
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(0, 452, 1280, 10);

  // floorboards
  vGrad(ctx, 0, 462, 1280, 158, [[0, '#5c4230'], [1, '#3a281c']]);
  ctx.strokeStyle = 'rgba(20,12,6,0.6)';
  for (let i = 0; i < 8; i++) {
    const y = 472 + i * i * 2.4 + i * 7;
    ctx.lineWidth = 2 + i * 0.3;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  for (let i = 0; i < 13; i++) {
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(i * 104, 464); ctx.lineTo(i * 104 - 44 + i * 7, 620); ctx.stroke();
  }
  dabs(ctx, 67, 0, 462, 1280, 158, ['#6f4f36', '#46301f'], 150, 32, 0.16);
  // rug under Miso
  ellipse(ctx, 688, 556, 168, 34, '#7e2f2c');
  ellipse(ctx, 688, 556, 138, 26, '#96603a');
  ellipse(ctx, 688, 556, 104, 19, '#7e2f2c');
  ctx.strokeStyle = 'rgba(240,210,160,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(688, 556, 152, 30, 0, 0, Math.PI * 2); ctx.stroke();

  // window with the storm stacking up outside
  ctx.fillStyle = '#141e36';
  ctx.fillRect(116, 92, 216, 210);
  vGrad(ctx, 116, 92, 216, 210, [[0, '#1d2c52'], [0.7, '#37506e'], [1, '#5c5a52']]);
  const r = rng(71);
  for (let i = 0; i < 12; i++) {
    const x = 110 + r() * 230;
    const y = 92 + r() * 90;
    ctx.fillStyle = 'rgba(24,32,58,0.6)';
    blob(ctx, [[x, y], [x + 60, y - 16], [x + 120, y], [x + 70, y + 18], [x + 20, y + 16]]);
    ctx.fill();
  }
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(282, 132, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#24365c';
  ctx.beginPath(); ctx.arc(292, 126, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16283f'; // sea strip
  ctx.fillRect(116, 252, 216, 50);
  ctx.fillStyle = 'rgba(159,194,224,0.5)';
  for (let i = 0; i < 16; i++) ctx.fillRect(124 + r() * 196, 258 + r() * 36, 12 + r() * 22, 2);
  // frame, sill, curtains
  ctx.strokeStyle = '#2c2019';
  ctx.lineWidth = 12;
  ctx.strokeRect(116, 92, 216, 210);
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(224, 92); ctx.lineTo(224, 302);
  ctx.moveTo(116, 197); ctx.lineTo(332, 197);
  ctx.stroke();
  ctx.fillStyle = '#8e3a34';
  poly(ctx, [[108, 84], [158, 84], [146, 250], [112, 268]]);
  ctx.fill();
  poly(ctx, [[340, 84], [292, 84], [302, 250], [336, 268]]);
  ctx.fill();
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(104, 302, 240, 14);
  // plant on the sill
  ctx.fillStyle = '#a85a34';
  poly(ctx, [[196, 302], [232, 302], [226, 278], [202, 278]]);
  ctx.fill();
  ctx.strokeStyle = '#3f7a4a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(214, 280);
    ctx.quadraticCurveTo(196 + i * 8, 252 - (i % 3) * 8, 190 + i * 11, 240 - (i % 2) * 12);
    ctx.stroke();
  }

  // cottage door with a round window
  ctx.fillStyle = '#274d46';
  ctx.fillRect(388, 220, 76, 254);
  ctx.strokeStyle = '#17332e';
  ctx.lineWidth = 6;
  ctx.strokeRect(388, 220, 76, 254);
  ctx.beginPath(); ctx.moveTo(388, 330); ctx.lineTo(464, 330); ctx.stroke();
  ctx.fillStyle = '#1d2c52';
  ctx.beginPath(); ctx.arc(426, 272, 21, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c8a24e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(426, 272, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath(); ctx.arc(452, 356, 5, 0, Math.PI * 2); ctx.fill();
  // coat hooks with Gran's oilskin
  ctx.fillStyle = '#d99a16';
  poly(ctx, [[492, 236], [528, 236], [538, 356], [482, 356]]);
  ctx.fill();
  dabs(ctx, 73, 484, 236, 52, 120, ['#e8b02a', '#b97e12'], 30, 16, 0.25);
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(476, 224, 64, 10);

  // table with the logbook, a candle and supper things
  ctx.fillStyle = '#4c3524';
  ctx.fillRect(532, 446, 196, 16);
  ctx.fillRect(548, 462, 14, 76);
  ctx.fillRect(698, 462, 14, 76);
  dabs(ctx, 79, 532, 446, 196, 16, ['#5f4430', '#3c2a1c'], 40, 20, 0.3);
  // logbook, open
  ctx.fillStyle = '#e8dfc8';
  poly(ctx, [[560, 446], [604, 434], [604, 402], [560, 412]]);
  ctx.fill();
  poly(ctx, [[604, 434], [650, 446], [650, 412], [604, 402]]);
  ctx.fill();
  ctx.strokeStyle = '#7a2f2c';
  ctx.lineWidth = 3;
  ctx.strokeRect(556, 400, 98, 48);
  ctx.strokeStyle = 'rgba(60,50,60,0.75)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(568, 414 + i * 8); ctx.lineTo(596, 410 + i * 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(614, 410 + i * 8); ctx.lineTo(642, 414 + i * 8); ctx.stroke();
  }
  // candle
  ctx.fillStyle = '#e8e0cc';
  ctx.fillRect(676, 414, 12, 32);
  glow(ctx, 682, 404, 66, 'rgba(255,190,100,0.55)', 0.55);
  // bowl and bread
  ctx.fillStyle = '#7a8a9a';
  ctx.beginPath(); ctx.ellipse(548, 440, 20, 9, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#c8924e';
  ctx.beginPath(); ctx.ellipse(700, 440, 17, 9, 0, 0, Math.PI * 2); ctx.fill();

  // framed picture: eight lights, one dark
  ctx.fillStyle = '#2c2019';
  ctx.fillRect(756, 128, 150, 108);
  vGrad(ctx, 764, 136, 134, 92, [[0, '#1d2c52'], [1, '#37506e']]);
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(782 + i * 15, 168 + (i % 2) * 22, 4, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#10141f';
  ctx.beginPath(); ctx.arc(782 + 8 * 15 - 15, 190, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('the nine lights', 831, 222);

  // mantel shelf with jars
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(1052, 282, 176, 12);
  const jarCols = ['#7a8a6a', '#a85a34', '#5c7a8a'];
  jarCols.forEach((c, i) => roundJar(ctx, 1184 - i * 40, 282, c));
  function roundJar(c2, x, baseY, color) {
    c2.fillStyle = color;
    c2.beginPath();
    c2.moveTo(x - 13, baseY);
    c2.quadraticCurveTo(x - 17, baseY - 30, x - 8, baseY - 40);
    c2.lineTo(x + 8, baseY - 40);
    c2.quadraticCurveTo(x + 17, baseY - 30, x + 13, baseY);
    c2.closePath();
    c2.fill();
  }

  // stairs up to the lamp room, right edge
  ctx.fillStyle = '#33241a';
  for (let i = 0; i < 7; i++) {
    ctx.fillRect(1180 + i * 15, 486 - i * 30, 100 - i * 15, 30);
  }
  ctx.strokeStyle = '#54382a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(1172, 452);
  ctx.lineTo(1276, 268);
  ctx.stroke();
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(1186 + i * 28, 440 - i * 48);
    ctx.lineTo(1186 + i * 28, 486 - i * 30);
    ctx.stroke();
  }
  glow(ctx, 1246, 300, 90, 'rgba(255,190,110,0.35)', 0.4);
}

export function paintQuartersAnimated(ctx, t) {
  // stove with embers and the kettle
  const sx = 896;
  ctx.fillStyle = '#26262c';
  ctx.fillRect(sx, 392, 140, 124);
  ctx.fillRect(sx + 52, 300, 36, 96); // flue
  ctx.fillStyle = '#17171c';
  ctx.fillRect(sx - 8, 384, 156, 14);
  ctx.strokeStyle = '#3c3c46';
  ctx.lineWidth = 4;
  ctx.strokeRect(sx + 26, 424, 88, 66);
  const ember = 0.65 + 0.35 * Math.sin(t * 2.3) * Math.sin(t * 0.9);
  const eg = ctx.createRadialGradient(sx + 70, 462, 4, sx + 70, 462, 52);
  eg.addColorStop(0, `rgba(255,190,90,${0.95 * ember})`);
  eg.addColorStop(0.55, `rgba(230,110,40,${0.8 * ember})`);
  eg.addColorStop(1, 'rgba(90,30,16,0.9)');
  ctx.fillStyle = eg;
  ctx.fillRect(sx + 30, 428, 80, 58);
  ctx.strokeStyle = '#101014';
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(sx + 48 + i * 22, 428); ctx.lineTo(sx + 48 + i * 22, 486); ctx.stroke();
  }
  glow(ctx, sx + 70, 458, 150, 'rgba(255,150,70,0.5)', 0.42 * flicker(t, 2));
  // kettle on top (until taken)
  if (!has('kettle') && !has('tea') && !flag('teaGiven')) {
    drawKettle(ctx, 980, 384, 1.15);
    // steam curls
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.22 + i / 4) % 1;
      ctx.globalAlpha = 0.35 * (1 - ph);
      ctx.fillStyle = '#e8ecf2';
      ctx.beginPath();
      ctx.arc(1012 + Math.sin(t * 2 + i * 2) * 6 + ph * 10, 336 - ph * 44, 4 + ph * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  // wood pile beside the stove
  ctx.fillStyle = '#5c4230';
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.translate(858, 502 - (i % 2) * 17);
    ctx.rotate((i - 1.5) * 0.06);
    ctx.fillRect(-34, -8, 68, 16);
    ctx.fillStyle = '#c8a878';
    ctx.beginPath(); ctx.ellipse(34, 0, 6, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c4230';
    ctx.restore();
  }

  // candle flame
  const fl = flicker(t, 6);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.ellipse(682, 404, 4.6 * fl, 9 * fl, Math.sin(t * 7) * 0.12, 0, Math.PI * 2);
  ctx.fill();
  glow(ctx, 682, 404, 58, 'rgba(255,190,100,0.5)', 0.4 * fl);

  // oil can by the door (until taken)
  if (!has('oil-can-empty') && !has('oil-can-full') && !flag('oilPoured')) {
    drawOilCan(ctx, 506, 562, 1, false);
  }

  // matches tin and scissors on the shelf hooks
  if (!has('matches')) {
    ctx.fillStyle = '#a52a24';
    ctx.fillRect(1086, 248, 44, 34);
    ctx.fillStyle = '#e8dfc8';
    ctx.fillRect(1092, 256, 32, 12);
    ctx.fillStyle = '#4a2016';
    ctx.font = '700 9px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 1108, 265);
  }
  if (!has('scissors') && !flag('wickTrimmed')) {
    ctx.strokeStyle = '#c8ccd4';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1162, 244); ctx.lineTo(1186, 292); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1186, 244); ctx.lineTo(1162, 292); ctx.stroke();
    ctx.strokeStyle = '#c8a24e';
    ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(1158, 300, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(1190, 300, 8, 0, Math.PI * 2); ctx.stroke();
  }

  // Miso on the rug, supervising
  drawCat(ctx, 688, 556, 1.02, t, true);
}

export function drawKettle(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(-30, 0, 30, 0);
  g.addColorStop(0, '#4a505c');
  g.addColorStop(0.5, '#9aa4b2');
  g.addColorStop(1, '#3c424c');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-30, 0);
  ctx.quadraticCurveTo(-34, -34, -16, -44);
  ctx.lineTo(16, -44);
  ctx.quadraticCurveTo(34, -34, 30, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c3038';
  ctx.fillRect(-12, -52, 24, 9);
  ctx.beginPath(); ctx.arc(0, -56, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c3038';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-26, -38);
  ctx.quadraticCurveTo(-46, -34, -50, -16);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -46, 26, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.restore();
}

export function drawOilCan(ctx, x, y, s, full) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(-22, 0, 22, 0);
  g.addColorStop(0, '#5c6672');
  g.addColorStop(0.5, '#aeb8c4');
  g.addColorStop(1, '#4a525e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.lineTo(-19, -44);
  ctx.quadraticCurveTo(0, -54, 19, -44);
  ctx.lineTo(22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#39404f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(14, -46);
  ctx.quadraticCurveTo(34, -62, 40, -78);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-24, -30, 11, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.fillStyle = full ? '#e8b254' : '#39404f';
  ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f0e2c4';
  ctx.font = '700 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', 0, -20);
  ctx.restore();
}
