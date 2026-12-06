// paint-lamp.js — the lamp room: the great Fresnel lens at the centre of the
// world, clockwork gears, and the storm pressing its face to the glass.

import { vGrad, glow, blob, poly, ellipse, dabs, rng, flicker } from './paint-kit.js';
import { drawCat } from './actors.js';
import { flag } from './state.js';

export function paintLampBackground(ctx) {
  // curved iron-and-glass room: night sea beyond the panes
  vGrad(ctx, 0, 0, 1280, 470, [[0, '#101a38'], [0.55, '#1d3050'], [0.85, '#2c4460'], [1, '#1a2c44']]);
  const r = rng(157);
  ctx.fillStyle = 'rgba(240,248,255,0.8)';
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.25 + r() * 0.7;
    ctx.fillRect(r() * 1280, r() * 210, 1.7, 1.7);
  }
  ctx.globalAlpha = 1;
  // storm clouds beyond the glass
  for (let i = 0; i < 16; i++) {
    const x = r() * 1280;
    const y = r() * 150;
    const w = 150 + r() * 260;
    ctx.fillStyle = 'rgba(20,28,52,0.55)';
    blob(ctx, [[x, y], [x + w * 0.4, y - 24], [x + w, y - 4], [x + w * 0.7, y + 26], [x + w * 0.2, y + 28]]);
    ctx.fill();
  }
  // sea far below, whitecaps
  vGrad(ctx, 0, 356, 1280, 120, [[0, '#33506b'], [1, '#14263e']]);
  ctx.strokeStyle = 'rgba(220,238,250,0.5)';
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 30; i++) {
    const x = r() * 1280;
    const y = 366 + r() * 96;
    ctx.beginPath();
    ctx.arc(x, y, 10 + r() * 24, Math.PI * 1.1, Math.PI * 1.7);
    ctx.stroke();
  }
  // the ferry's lights, out there waiting
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 6; i++) ctx.fillRect(252 + i * 15, 392 + (i % 2) * 3, 5, 4);
  glow(ctx, 290, 394, 60, 'rgba(255,200,110,0.5)', 0.45);
  ctx.fillStyle = 'rgba(16,24,42,0.9)';
  poly(ctx, [[238, 402], [352, 402], [336, 414], [254, 414]]);
  ctx.fill();

  // window mullions: the room's iron ribs
  ctx.fillStyle = '#1c2029';
  for (const x of [0, 300, 468, 812, 980, 1252]) ctx.fillRect(x, 0, 28, 470);
  ctx.fillRect(0, 0, 1280, 34);
  ctx.fillRect(0, 448, 1280, 26);
  ctx.strokeStyle = 'rgba(120,140,170,0.35)';
  ctx.lineWidth = 2;
  for (const x of [28, 328, 496, 840, 1008]) {
    ctx.beginPath(); ctx.moveTo(x, 34); ctx.lineTo(x, 448); ctx.stroke();
  }
  // rain streaks on the glass
  ctx.strokeStyle = 'rgba(190,215,240,0.28)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 46; i++) {
    const x = r() * 1280;
    const y = r() * 420;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3, y + 16 + r() * 26);
    ctx.stroke();
  }

  // floor: iron plates in a ring
  vGrad(ctx, 0, 470, 1280, 150, [[0, '#333a48'], [1, '#1e242f']]);
  ctx.strokeStyle = 'rgba(10,13,20,0.7)';
  for (let i = 0; i < 7; i++) {
    const y = 482 + i * i * 2.6 + i * 8;
    ctx.lineWidth = 2 + i * 0.3;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  for (let i = 0; i < 11; i++) {
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(640 + (i - 5) * 92, 472);
    ctx.lineTo(640 + (i - 5) * 150, 620);
    ctx.stroke();
  }
  dabs(ctx, 163, 0, 470, 1280, 150, ['#414a5c', '#262c38'], 130, 30, 0.18);
  // rivets
  ctx.fillStyle = 'rgba(170,182,200,0.5)';
  for (let i = 0; i < 26; i++) {
    ctx.beginPath();
    ctx.arc(30 + i * 50, 486 + (i % 3) * 44, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // balcony door, left
  ctx.fillStyle = '#22303e';
  ctx.fillRect(128, 198, 114, 276);
  ctx.strokeStyle = '#10161f';
  ctx.lineWidth = 7;
  ctx.strokeRect(128, 198, 114, 276);
  ctx.fillStyle = '#2c4460';
  ctx.fillRect(146, 218, 78, 120);
  ctx.strokeStyle = '#10161f';
  ctx.lineWidth = 4;
  ctx.strokeRect(146, 218, 78, 120);
  ctx.beginPath(); ctx.moveTo(185, 218); ctx.lineTo(185, 338); ctx.stroke();
  ctx.fillStyle = '#c8a24e';
  ctx.beginPath(); ctx.arc(228, 356, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BALCONY', 185, 384);

  // shelf of spare lenses and Gran's notebook, right
  ctx.fillStyle = '#3d2c22';
  ctx.fillRect(1006, 356, 164, 12);
  ctx.fillRect(1006, 262, 164, 10);
  for (let i = 0; i < 3; i++) {
    const x = 1040 + i * 52;
    const g = ctx.createRadialGradient(x - 8, 322, 4, x, 330, 30);
    g.addColorStop(0, 'rgba(190,225,250,0.9)');
    g.addColorStop(1, 'rgba(90,140,180,0.55)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, 326, 20, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(40,52,70,0.8)';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
  ctx.fillStyle = '#7a2f2c';
  ctx.fillRect(1024, 226, 16, 36);
  ctx.fillStyle = '#274d46';
  ctx.fillRect(1044, 220, 16, 42);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(1064, 230, 14, 32);
  ctx.fillStyle = '#e8dfc8';
  ctx.fillRect(1108, 234, 44, 28);
  ctx.strokeStyle = 'rgba(60,50,60,0.7)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(1114, 242 + i * 7); ctx.lineTo(1146, 242 + i * 7); ctx.stroke();
  }

  // stairs down, far right
  ctx.fillStyle = '#262c38';
  for (let i = 0; i < 6; i++) ctx.fillRect(1186 + i * 16, 486 - i * 28, 94 - i * 16, 28);
  ctx.strokeStyle = '#4a5468';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(1180, 456); ctx.lineTo(1278, 306); ctx.stroke();

  // lens pedestal
  ctx.fillStyle = '#2c3140';
  poly(ctx, [[556, 474], [724, 474], [700, 428], [580, 428]]);
  ctx.fill();
  ctx.fillStyle = '#39404f';
  ctx.fillRect(548, 462, 184, 14);
  ctx.fillStyle = '#c8a24e';
  ctx.beginPath(); ctx.arc(640, 452, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c3140';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('IX', 640, 457);
}

function gear(ctx, x, y, radius, teeth, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = a + (Math.PI / teeth) * 0.55;
    const a3 = a + (Math.PI / teeth);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.lineTo(Math.cos(a2) * radius * 1.16, Math.sin(a2) * radius * 1.16);
    ctx.lineTo(Math.cos(a3) * radius * 1.16, Math.sin(a3) * radius * 1.16);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1e242f';
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = radius * 0.16;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.3, Math.sin(a) * radius * 0.3);
    ctx.lineTo(Math.cos(a) * radius * 0.86, Math.sin(a) * radius * 0.86);
    ctx.stroke();
  }
  ctx.fillStyle = '#c8a24e';
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintLampAnimated(ctx, t) {
  const lit = flag('lampLit');
  const turning = flag('gearsWound');
  const cx = 640;
  const cy = 292;

  // beam sweeping out through the glass once lit and turning
  if (lit) {
    const a = turning ? Math.sin(t * 0.5) * 0.62 : 0.35;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    for (const dir of [-1, 1]) {
      const beam = ctx.createLinearGradient(0, 0, dir * 700, 0);
      beam.addColorStop(0, 'rgba(255,224,160,0.55)');
      beam.addColorStop(1, 'rgba(255,224,160,0)');
      ctx.fillStyle = beam;
      poly(ctx, [[0, -16], [dir * 700, -120], [dir * 700, 120], [0, 16]]);
      ctx.fill();
    }
    ctx.restore();
    glow(ctx, cx, cy, 330, 'rgba(255,205,120,0.55)', 0.65 * flicker(t, 1));
  }

  // the great Fresnel lens: concentric prism rings around the lamp
  const lensGrad = ctx.createRadialGradient(cx - 40, cy - 60, 20, cx, cy, 190);
  if (lit) {
    lensGrad.addColorStop(0, '#fff6da');
    lensGrad.addColorStop(0.4, '#ffd98a');
    lensGrad.addColorStop(0.8, '#e8a84e');
    lensGrad.addColorStop(1, '#b8742e');
  } else {
    lensGrad.addColorStop(0, '#5c7a96');
    lensGrad.addColorStop(0.5, '#33506b');
    lensGrad.addColorStop(1, '#1a2c44');
  }
  ctx.fillStyle = lensGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 128, 148, 0, 0, Math.PI * 2);
  ctx.fill();
  // prism rings
  for (let i = 1; i <= 6; i++) {
    ctx.strokeStyle = lit ? `rgba(255,246,218,${0.5 - i * 0.05})` : 'rgba(160,195,225,0.4)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 128 - i * 17, 148 - i * 20, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = lit ? 'rgba(150,90,30,0.45)' : 'rgba(10,18,32,0.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, 128 - i * 17, 148 - i * 20, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // vertical brass ribs
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 7;
  for (const dx of [-128, -64, 0, 64, 128]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx, cy - Math.sqrt(Math.max(0, 1 - (dx / 128) ** 2)) * 148);
    ctx.lineTo(cx + dx, cy + Math.sqrt(Math.max(0, 1 - (dx / 128) ** 2)) * 148);
    ctx.stroke();
  }
  ctx.strokeStyle = '#6a5220';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(cx, cy, 132, 152, 0, 0, Math.PI * 2); ctx.stroke();
  // crown and base rings
  ctx.fillStyle = '#39404f';
  ctx.fillRect(cx - 92, cy - 172, 184, 22);
  ctx.fillRect(cx - 92, cy + 150, 184, 22);
  ctx.fillStyle = '#c8a24e';
  ctx.beginPath(); ctx.arc(cx, cy - 184, 10, 0, Math.PI * 2); ctx.fill();

  // the lamp flame at the heart of it
  if (lit) {
    const fl = flicker(t, 4);
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 17 * fl, 34 * fl, Math.sin(t * 6) * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffb84e';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 16, 10 * fl, 20 * fl, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // cold wick, charred or trimmed
    ctx.fillStyle = '#2c2622';
    ctx.fillRect(cx - 16, cy + 26, 32, 20);
    ctx.fillStyle = flag('wickTrimmed') ? '#e8dfc8' : '#17120e';
    ctx.fillRect(cx - 4, cy + 2, 8, 26);
    if (flag('oilPoured')) {
      ellipse(ctx, cx, cy + 52, 44, 9, 'rgba(232,178,84,0.55)');
    }
  }
  // oil reservoir gauge
  ctx.fillStyle = '#1c2029';
  ctx.fillRect(cx - 52, cy + 118, 104, 16);
  ctx.fillStyle = flag('oilPoured') || lit ? '#e8b254' : '#39404f';
  ctx.fillRect(cx - 49, cy + 121, flag('oilPoured') || lit ? 98 : 14, 10);

  // clockwork gears beside the pedestal
  const spin = turning ? t * 0.55 : 0;
  gear(ctx, 876, 402, 52, 12, spin, '#8a6a2a');
  gear(ctx, 876, 402, 52, 12, spin, 'rgba(200,162,78,0.35)');
  gear(ctx, 800, 462, 34, 10, -spin * 1.5 + 0.3, '#6a7a8c');
  gear(ctx, 946, 466, 28, 9, -spin * 1.8, '#7a5c26');
  // winding crank
  ctx.strokeStyle = '#c8ccd4';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const crankA = turning ? t * 0.55 : 0.7;
  ctx.beginPath();
  ctx.moveTo(876, 402);
  ctx.lineTo(876 + Math.cos(crankA) * 40, 402 + Math.sin(crankA) * 40);
  ctx.stroke();
  ctx.fillStyle = '#7a3a2a';
  ctx.beginPath();
  ctx.arc(876 + Math.cos(crankA) * 46, 402 + Math.sin(crankA) * 46, 8, 0, Math.PI * 2);
  ctx.fill();
  // hanging weights
  ctx.strokeStyle = 'rgba(160,170,188,0.7)';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(812, 120); ctx.lineTo(812, 300); ctx.stroke();
  ctx.fillStyle = '#39404f';
  ctx.fillRect(798, 300, 28, 62);
  ctx.beginPath(); ctx.moveTo(968, 120); ctx.lineTo(968, 262); ctx.stroke();
  ctx.fillRect(954, 262, 28, 62);

  // Miso on the rail, if her tax was paid
  if (flag('catFed')) {
    ctx.fillStyle = '#2c3140';
    ctx.fillRect(300, 446, 180, 10);
    drawCat(ctx, 392, 448, 0.82, t, true);
  }

  // dust motes in the light
  if (lit) {
    const dr = rng(167);
    ctx.save();
    for (let i = 0; i < 30; i++) {
      const x = 340 + dr() * 600 + Math.sin(t * 0.5 + i * 2.2) * 18;
      const y = 120 + dr() * 380 + Math.cos(t * 0.4 + i) * 12;
      ctx.globalAlpha = 0.14 + 0.2 * Math.abs(Math.sin(t * 1.6 + i * 2.7));
      ctx.fillStyle = '#ffe9b8';
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}
