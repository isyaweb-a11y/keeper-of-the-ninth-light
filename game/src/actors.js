// actors.js — the cast, drawn as painted silhouettes with rim light so each
// character reads at a glance: Wren in her red keeper's coat with a lantern,
// Bram the ferryman in yellow oilskin, Miso the cat, and one judgmental gull.

import { glow, flicker } from './paint-kit.js';

// Wren: feet at (x, y), ~168px tall at scale 1. walkPhase advances while moving.
export function drawWren(ctx, x, y, scale, facing, walkPhase, moving, t) {
  const s = scale;
  const bob = moving ? Math.abs(Math.sin(walkPhase)) * 4 * s : Math.sin(t * 1.6) * 1.2 * s;
  const swing = moving ? Math.sin(walkPhase) * 17 * s : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * s, s);

  // soft shadow
  ctx.fillStyle = 'rgba(5,8,20,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs and boots
  ctx.strokeStyle = '#2c3550';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -58 - bob * 0.3); ctx.lineTo(-4 + swing, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -58 - bob * 0.3); ctx.lineTo(6 - swing, -6); ctx.stroke();
  ctx.fillStyle = '#1d2338';
  ctx.fillRect(-13 + swing, -9, 19, 8);
  ctx.fillRect(-3 - swing, -9, 19, 8);

  // red coat, flaring at the hem, swaying as she walks
  const sway = moving ? Math.sin(walkPhase) * 4 : Math.sin(t * 1.3) * 1.5;
  const coat = ctx.createLinearGradient(0, -140, 0, -40);
  coat.addColorStop(0, '#c63a2e');
  coat.addColorStop(0.6, '#a52a24');
  coat.addColorStop(1, '#7e1f22');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-15, -132 - bob);
  ctx.quadraticCurveTo(0, -142 - bob, 16, -132 - bob);
  ctx.quadraticCurveTo(22, -92 - bob, 27 + sway, -44 - bob * 0.4);
  ctx.quadraticCurveTo(0, -34 - bob * 0.4, -26 + sway, -44 - bob * 0.4);
  ctx.quadraticCurveTo(-21, -92 - bob, -15, -132 - bob);
  ctx.fill();
  // coat buttons and belt
  ctx.fillStyle = '#f2c14e';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(7, -116 + i * 17 - bob, 2.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(-19, -84 - bob, 40, 7);
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(2, -84 - bob, 9, 7);

  // far arm swinging, near arm carrying the lantern forward
  ctx.strokeStyle = '#8e2620';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-12, -126 - bob);
  ctx.quadraticCurveTo(-24, -102 - bob, -18 - swing * 0.7, -76 - bob);
  ctx.stroke();
  ctx.strokeStyle = '#b23327';
  ctx.beginPath();
  ctx.moveTo(13, -126 - bob);
  ctx.quadraticCurveTo(30, -108 - bob, 34, -88 - bob);
  ctx.stroke();

  // head, hair bun, teal scarf
  ctx.fillStyle = '#f0c297';
  ctx.beginPath(); ctx.arc(3, -152 - bob, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2418';
  ctx.beginPath(); ctx.arc(-1, -160 - bob, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.arc(-13, -166 - bob, 7.5, 0, Math.PI * 2); ctx.fill(); // bun
  ctx.fillRect(-16, -162 - bob, 7, 26); // hair down the back
  ctx.fillStyle = '#1f7a72';
  ctx.beginPath();
  ctx.moveTo(-13, -140 - bob);
  ctx.quadraticCurveTo(3, -132 - bob, 17, -140 - bob);
  ctx.quadraticCurveTo(19, -130 - bob, 8, -126 - bob);
  ctx.quadraticCurveTo(-8, -124 - bob, -14, -132 - bob);
  ctx.closePath(); ctx.fill();
  const scarfTail = Math.sin(t * 2.2) * 3 + (moving ? -7 : 0);
  ctx.beginPath();
  ctx.moveTo(-12, -134 - bob);
  ctx.quadraticCurveTo(-26 + scarfTail, -118 - bob, -22 + scarfTail, -100 - bob);
  ctx.lineTo(-12, -104 - bob);
  ctx.quadraticCurveTo(-14, -120 - bob, -6, -130 - bob);
  ctx.closePath(); ctx.fill();
  // eye
  ctx.fillStyle = '#26202a';
  ctx.beginPath(); ctx.arc(11, -152 - bob, 1.9, 0, Math.PI * 2); ctx.fill();

  ctx.restore();

  // lantern in her forward hand, with its warm pool of light
  const lx = x + facing * 36 * s;
  const ly = y - (86 + bob / s) * s + Math.sin(t * 2.4) * 1.6 * s;
  glow(ctx, lx, ly, 120 * s, 'rgba(255,176,72,0.55)', 0.5 * flicker(t, 3));
  ctx.save();
  ctx.translate(lx, ly);
  ctx.scale(s, s);
  ctx.strokeStyle = '#2a2f3a';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -8); ctx.stroke();
  ctx.fillStyle = '#39404f';
  ctx.fillRect(-8, -9, 16, 4);
  ctx.fillRect(-8, 9, 16, 4);
  const glass = ctx.createRadialGradient(0, 0, 1, 0, 0, 10);
  glass.addColorStop(0, '#fff3cf');
  glass.addColorStop(0.5, '#ffc45e');
  glass.addColorStop(1, '#e07f2e');
  ctx.fillStyle = glass;
  ctx.fillRect(-6.5, -5, 13, 14);
  ctx.strokeStyle = '#2a2f3a';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-6.5, -5, 13, 14);
  ctx.restore();
}

// Bram the ferryman: broad, bearded, yellow oilskin, arms folded until he trusts you.
export function drawBram(ctx, x, y, scale, t, armsOpen = false) {
  const s = scale;
  const breathe = Math.sin(t * 1.1) * 1.4;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(5,8,20,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2, 42, 9, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#33302e'; // waders
  ctx.fillRect(-24, -52, 19, 52);
  ctx.fillRect(6, -52, 19, 52);
  ctx.fillStyle = '#1e1c1a';
  ctx.fillRect(-28, -8, 26, 8);
  ctx.fillRect(4, -8, 26, 8);

  const oil = ctx.createLinearGradient(0, -150, 0, -40);
  oil.addColorStop(0, '#e3a81c');
  oil.addColorStop(1, '#b97e12');
  ctx.fillStyle = oil;
  ctx.beginPath();
  ctx.moveTo(-30, -138 - breathe);
  ctx.quadraticCurveTo(0, -152 - breathe, 30, -138 - breathe);
  ctx.quadraticCurveTo(36, -86, 33, -44);
  ctx.quadraticCurveTo(0, -34, -33, -44);
  ctx.quadraticCurveTo(-36, -86, -30, -138 - breathe);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,74,8,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -146 - breathe); ctx.lineTo(0, -42); ctx.stroke();

  if (armsOpen) {
    ctx.strokeStyle = '#c98f14';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, -128 - breathe); ctx.quadraticCurveTo(-46, -96, -38, -64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, -128 - breathe); ctx.quadraticCurveTo(46, -96, 38, -64); ctx.stroke();
    ctx.fillStyle = '#e8b088';
    ctx.beginPath(); ctx.arc(-38, -60, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(38, -60, 7, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = '#c98f14';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-28, -124 - breathe); ctx.quadraticCurveTo(-6, -96 - breathe, 24, -102 - breathe); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, -124 - breathe); ctx.quadraticCurveTo(6, -88 - breathe, -24, -94 - breathe); ctx.stroke();
  }

  // head, grey beard, sou'wester hat
  ctx.fillStyle = '#e8b088';
  ctx.beginPath(); ctx.arc(0, -162 - breathe, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd3d8';
  ctx.beginPath();
  ctx.moveTo(-15, -156 - breathe);
  ctx.quadraticCurveTo(-16, -118 - breathe, 0, -112 - breathe);
  ctx.quadraticCurveTo(16, -118 - breathe, 15, -156 - breathe);
  ctx.quadraticCurveTo(6, -146 - breathe, 0, -147 - breathe);
  ctx.quadraticCurveTo(-6, -146 - breathe, -15, -156 - breathe);
  ctx.fill();
  ctx.fillStyle = '#d99a16';
  ctx.beginPath(); ctx.ellipse(0, -176 - breathe, 27, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-16, -176 - breathe);
  ctx.quadraticCurveTo(-14, -196 - breathe, 0, -197 - breathe);
  ctx.quadraticCurveTo(14, -196 - breathe, 16, -176 - breathe);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26202a';
  ctx.beginPath(); ctx.arc(-6, -164 - breathe, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(6, -164 - breathe, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Miso the lighthouse cat: ginger, tail always commenting.
export function drawCat(ctx, x, y, scale, t, sitting = true) {
  const s = scale;
  const tail = Math.sin(t * 2.6) * 0.35;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(5,8,20,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d97e2b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, -8);
  ctx.quadraticCurveTo(-34, -14, -32 + tail * 16, -38);
  ctx.stroke();
  ctx.fillStyle = '#e8912f';
  if (sitting) {
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.quadraticCurveTo(-22, -34, -6, -44);
    ctx.quadraticCurveTo(14, -46, 18, -26);
    ctx.quadraticCurveTo(22, -6, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(2, -22, 7, 22);
    ctx.fillRect(11, -22, 7, 22);
  } else {
    ctx.beginPath(); ctx.ellipse(0, -16, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-22, -14, 7, 14);
    ctx.fillRect(14, -14, 7, 14);
  }
  ctx.beginPath(); ctx.arc(sitting ? 4 : 30, sitting ? -52 : -28, 13, 0, Math.PI * 2); ctx.fill();
  const hx = sitting ? 4 : 30;
  const hy = sitting ? -52 : -28;
  ctx.beginPath(); // ears
  ctx.moveTo(hx - 11, hy - 8); ctx.lineTo(hx - 12, hy - 20); ctx.lineTo(hx - 2, hy - 12);
  ctx.moveTo(hx + 11, hy - 8); ctx.lineTo(hx + 12, hy - 20); ctx.lineTo(hx + 2, hy - 12);
  ctx.fill();
  ctx.fillStyle = '#f6c177'; // chest
  ctx.beginPath(); ctx.ellipse(hx - 2, hy + 22, 8, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(146,74,18,0.6)'; // stripes
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-14 + i * 3, -34 + i * 9);
    ctx.quadraticCurveTo(-4, -30 + i * 9, 4, -33 + i * 9);
    ctx.stroke();
  }
  ctx.fillStyle = '#2a2018'; // eyes, slow blink
  const blink = (t % 4.2) > 4.0 ? 0.4 : 2.2;
  ctx.beginPath(); ctx.ellipse(hx - 5, hy - 1, 2.2, blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hx + 6, hy - 1, 2.2, blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// The gull. It has seen things. It will not elaborate.
export function drawGull(ctx, x, y, scale, t) {
  const s = scale;
  const headTilt = Math.sin(t * 0.9) > 0.92 ? 0.5 : Math.sin(t * 1.7) * 0.08;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#eef1f4';
  ctx.beginPath(); ctx.ellipse(0, -14, 24, 13, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9d2dc';
  ctx.beginPath(); ctx.ellipse(-4, -17, 19, 9, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#39404f';
  ctx.beginPath();
  ctx.moveTo(-24, -16); ctx.lineTo(-38, -10); ctx.lineTo(-23, -7);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.translate(18, -26);
  ctx.rotate(headTilt);
  ctx.fillStyle = '#f7f9fb';
  ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2a81c';
  ctx.beginPath();
  ctx.moveTo(8, -2); ctx.lineTo(24, 1); ctx.lineTo(8, 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.arc(19, 1.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath(); ctx.arc(3, -3, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#e08a3c';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(-2, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(6, 0); ctx.stroke();
  ctx.restore();
}
