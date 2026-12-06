// ui.js — the frame around the painting: inventory strip, sentence line,
// speech bubbles, the verb cursor, title and epilogue cards.

import { S, W, H, HUD_TOP, flag } from './state.js';
import { ITEMS, objectiveText, epilogueLines } from './story.js';
import { roundRect, glow } from './paint-kit.js';
import { drawOilCan, drawKettle } from './paint-quarters.js';

export const SLOT = 82;
export const SLOT_X = 150;
export const BUTTONS = [
  { id: 'hint', x: 1186, y: 20, r: 24, label: '?' },
  { id: 'sound', x: 1236, y: 20, r: 24, label: '\u266A' },
];

export function slotRect(i) {
  return { x: SLOT_X + i * (SLOT + 8), y: HUD_TOP + 14, w: SLOT, h: SLOT };
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = trial;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawInventoryStrip(ctx, t) {
  // dark wood strip with a brass rule
  const g = ctx.createLinearGradient(0, HUD_TOP, 0, H);
  g.addColorStop(0, '#2c2119');
  g.addColorStop(1, '#191008');
  ctx.fillStyle = g;
  ctx.fillRect(0, HUD_TOP, W, H - HUD_TOP);
  ctx.fillStyle = '#c8a24e';
  ctx.fillRect(0, HUD_TOP, W, 3);
  ctx.fillStyle = 'rgba(240,226,196,0.85)';
  ctx.font = 'italic 700 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Wren\u2019s', 26, HUD_TOP + 46);
  ctx.fillText('satchel', 26, HUD_TOP + 72);

  S.inventory.forEach((item, i) => {
    const r = slotRect(i);
    const held = S.selected === item;
    const hovered = S.hoverItem === item;
    ctx.fillStyle = held ? '#5c4630' : hovered ? '#43331f' : '#33261a';
    roundRect(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.fill();
    ctx.strokeStyle = held ? '#ffd98a' : 'rgba(200,162,78,0.55)';
    ctx.lineWidth = held ? 3.4 : 2;
    roundRect(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.stroke();
    drawItemIcon(ctx, item, r.x + r.w / 2, r.y + r.h / 2 + 4, 0.92);
  });
  if (S.inventory.length === 0) {
    ctx.fillStyle = 'rgba(240,226,196,0.45)';
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText('empty, for now', SLOT_X + 6, HUD_TOP + 62);
  }

  // controls reminder, right side of the strip
  ctx.fillStyle = 'rgba(240,226,196,0.55)';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click: walk / use    right-click: examine', W - 24, HUD_TOP + 42);
  ctx.fillText('H: hint    M: sound    double-click: hurry', W - 24, HUD_TOP + 68);
  ctx.textAlign = 'left';
}

// Painted inventory icons, one per item.
export function drawItemIcon(ctx, item, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  switch (item) {
    case 'oil-can-empty': drawOilCan(ctx, 0, 34, 0.82, false); break;
    case 'oil-can-full': drawOilCan(ctx, 0, 34, 0.82, true); break;
    case 'kettle': drawKettle(ctx, 0, 34, 1); break;
    case 'matches': {
      ctx.fillStyle = '#a52a24';
      ctx.fillRect(-30, -16, 60, 40);
      ctx.fillStyle = '#e8dfc8';
      ctx.fillRect(-30, -4, 60, 14);
      ctx.fillStyle = '#4a2016';
      ctx.font = '700 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('MATCHES', 0, 6);
      ctx.strokeStyle = '#e8c898';
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(14, -16); ctx.lineTo(26, -34); ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath(); ctx.arc(27, -36, 4.6, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'scissors': {
      ctx.strokeStyle = '#c8ccd4';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, -34); ctx.lineTo(14, 14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, -34); ctx.lineTo(-14, 14); ctx.stroke();
      ctx.strokeStyle = '#c8a24e';
      ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(-19, 26, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, 26, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#39404f';
      ctx.beginPath(); ctx.arc(0, -8, 4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'net': {
      ctx.strokeStyle = '#8a7350';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(0, -22, 27, 10, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(220,228,238,0.85)';
      ctx.lineWidth = 1.7;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 8, -22);
        ctx.quadraticCurveTo(i * 6, 8, i * 3.4, 34);
        ctx.stroke();
      }
      for (let j = 0; j < 4; j++) {
        ctx.beginPath();
        ctx.moveTo(-24 + j * 3, -12 + j * 13);
        ctx.quadraticCurveTo(0, -4 + j * 13, 24 - j * 3, -12 + j * 13);
        ctx.stroke();
      }
      ctx.strokeStyle = '#6a563e';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(24, -26); ctx.lineTo(38, -40); ctx.stroke();
      break;
    }
    case 'spectacles': {
      ctx.strokeStyle = '#c8a24e';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-17, 0, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(17, 0, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-2, -4); ctx.quadraticCurveTo(0, -9, 2, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-32, -2); ctx.lineTo(-42, -12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(32, -2); ctx.quadraticCurveTo(42, -8, 40, 4); ctx.stroke();
      ctx.fillStyle = 'rgba(190,225,250,0.35)';
      ctx.beginPath(); ctx.arc(-17, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(17, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8e0cc';
      ctx.beginPath(); ctx.arc(30, 12, 5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'wrench': {
      ctx.save();
      ctx.rotate(-0.6);
      ctx.fillStyle = '#c8a24e';
      ctx.fillRect(-6, -6, 12, 44);
      ctx.beginPath(); ctx.arc(0, -18, 16, 0.7, Math.PI * 2 - 0.7); ctx.lineTo(0, -18); ctx.fill();
      ctx.fillStyle = '#33261a';
      ctx.beginPath(); ctx.arc(0, -18, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      break;
    }
    case 'mint': {
      ctx.strokeStyle = '#2c5c3e';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 34); ctx.quadraticCurveTo(-2, 0, 0, -30); ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const y = 20 - i * 13;
        ctx.fillStyle = i % 2 ? '#3f7a52' : '#57a06a';
        ctx.beginPath(); ctx.ellipse(-15, y, 15, 7.5, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(15, y - 6, 15, 7.5, 0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#b8a8e8';
      ctx.beginPath(); ctx.arc(0, -34, 6, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'tea': {
      ctx.fillStyle = '#e8e0cc';
      ctx.beginPath();
      ctx.moveTo(-24, -8);
      ctx.quadraticCurveTo(-22, 22, 0, 24);
      ctx.quadraticCurveTo(22, 22, 24, -8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b8742e';
      ctx.beginPath(); ctx.ellipse(0, -8, 24, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e8e0cc';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(30, 4, 11, -1.2, 1.2); ctx.stroke();
      ctx.strokeStyle = 'rgba(232,236,242,0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-8, -18);
      ctx.quadraticCurveTo(-14, -28, -7, -36);
      ctx.moveTo(8, -18);
      ctx.quadraticCurveTo(2, -28, 9, -36);
      ctx.stroke();
      ctx.fillStyle = '#3f7a52';
      ctx.beginPath(); ctx.ellipse(10, -10, 8, 4, 0.4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'fish': {
      ctx.fillStyle = '#9fc2d8';
      ctx.beginPath(); ctx.ellipse(-4, 0, 32, 13, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7fa8c8';
      ctx.beginPath();
      ctx.moveTo(24, -2); ctx.lineTo(42, -15); ctx.lineTo(40, 9);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5c8ab0';
      ctx.beginPath(); ctx.ellipse(-2, -11, 13, 6, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c2432';
      ctx.beginPath(); ctx.arc(-26, -3, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(60,90,120,0.7)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(-16, 0, 9, -1.1, 1.1); ctx.stroke();
      break;
    }
    default: break;
  }
  ctx.restore();
}

// The sentence line: what a click will do, in plain words.
export function drawSentence(ctx) {
  if (!S.sentence) return;
  ctx.font = '700 24px Georgia, serif';
  const w = ctx.measureText(S.sentence).width + 44;
  const x = (W - w) / 2;
  const y = HUD_TOP - 52;
  ctx.fillStyle = 'rgba(16,12,8,0.78)';
  roundRect(ctx, x, y, w, 42, 21);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,162,78,0.7)';
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, 42, 21);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.textAlign = 'center';
  ctx.fillText(S.sentence, W / 2, y + 29);
  ctx.textAlign = 'left';
}

export function drawLocationAndObjective(ctx, sceneName) {
  ctx.textAlign = 'left';
  ctx.font = 'italic 16.5px Georgia, serif';
  const lines = wrapText(ctx, objectiveText(), 488);
  const boxH = 52 + lines.length * 22;
  ctx.fillStyle = 'rgba(10,14,28,0.55)';
  roundRect(ctx, 18, 16, 520, boxH, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,162,78,0.4)';
  ctx.lineWidth = 1.6;
  roundRect(ctx, 18, 16, 520, boxH, 14);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = '700 23px Georgia, serif';
  ctx.fillText(sceneName, 36, 48);
  ctx.fillStyle = 'rgba(240,226,196,0.88)';
  ctx.font = 'italic 16.5px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, 36, 74 + i * 22));
}

export function drawButtons(ctx) {
  for (const b of BUTTONS) {
    ctx.fillStyle = 'rgba(16,20,36,0.72)';
    ctx.beginPath(); ctx.arc(b.x, b.y + 14, b.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,162,78,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(b.x, b.y + 14, b.r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffe9b8';
    ctx.font = '700 22px Georgia, serif';
    ctx.textAlign = 'center';
    const label = b.id === 'sound' && S.muted ? '\u2715' : b.label;
    ctx.fillText(label, b.x, b.y + 22);
    ctx.textAlign = 'left';
  }
}

// Speech bubble above the speaker. Returns nothing; input advances on click.
export function drawDialogue(ctx, entry, speakerPos, shownChars) {
  if (!entry || entry.choices) return;
  const text = entry.text.slice(0, shownChars);
  ctx.font = '24px Georgia, serif';
  const lines = wrapText(ctx, text, 470);
  const textW = Math.max(...lines.map((l) => ctx.measureText(l).width), 120);
  const bw = textW + 40;
  const bh = lines.length * 31 + 46;
  let bx = speakerPos.x - bw / 2;
  bx = Math.min(Math.max(bx, 14), W - bw - 14);
  let by = speakerPos.y - bh - 26;
  if (by < 104) by = speakerPos.y + 30;
  ctx.fillStyle = 'rgba(250,244,226,0.97)';
  roundRect(ctx, bx, by, bw, bh, 16);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 2.6;
  roundRect(ctx, bx, by, bw, bh, 16);
  ctx.stroke();
  // tail toward the speaker
  ctx.fillStyle = 'rgba(250,244,226,0.97)';
  ctx.beginPath();
  const tailX = Math.min(Math.max(speakerPos.x, bx + 30), bx + bw - 30);
  if (by < speakerPos.y) {
    ctx.moveTo(tailX - 12, by + bh - 2);
    ctx.lineTo(tailX + 12, by + bh - 2);
    ctx.lineTo(speakerPos.x, speakerPos.y - 6);
  } else {
    ctx.moveTo(tailX - 12, by + 2);
    ctx.lineTo(tailX + 12, by + 2);
    ctx.lineTo(speakerPos.x, speakerPos.y + 6);
  }
  ctx.closePath();
  ctx.fill();
  // name tag
  if (entry.who) {
    ctx.font = '700 17px Georgia, serif';
    const nw = ctx.measureText(entry.who).width + 22;
    ctx.fillStyle = entry.who === 'Wren' ? '#a52a24' : entry.who === 'Bram' ? '#b97e12' : '#37506e';
    roundRect(ctx, bx + 14, by - 13, nw, 26, 13);
    ctx.fill();
    ctx.fillStyle = '#fff6da';
    ctx.fillText(entry.who, bx + 25, by + 5);
  }
  ctx.fillStyle = '#2c2419';
  ctx.font = entry.who ? '24px Georgia, serif' : 'italic 23px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, bx + 20, by + 38 + i * 31));
  // "click to continue" pulse once fully shown
  if (shownChars >= entry.text.length) {
    ctx.fillStyle = 'rgba(138,106,42,0.9)';
    ctx.font = '700 17px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('\u25BC', bx + bw - 14, by + bh - 12);
    ctx.textAlign = 'left';
  }
}

export function choiceRects(entry) {
  const rects = [];
  const w = 620;
  const h = 46;
  const totalH = entry.choices.length * (h + 10);
  let y = HUD_TOP - 70 - totalH;
  for (const choice of entry.choices) {
    rects.push({ x: (W - w) / 2, y, w, h, choice });
    y += h + 10;
  }
  return rects;
}

export function drawChoices(ctx, entry) {
  ctx.fillStyle = 'rgba(10,14,28,0.45)';
  ctx.fillRect(0, 0, W, HUD_TOP);
  for (const r of choiceRects(entry)) {
    const hovered = S.mouse.x >= r.x && S.mouse.x <= r.x + r.w && S.mouse.y >= r.y && S.mouse.y <= r.y + r.h;
    ctx.fillStyle = hovered ? 'rgba(92,70,48,0.97)' : 'rgba(250,244,226,0.97)';
    roundRect(ctx, r.x, r.y, r.w, r.h, 23);
    ctx.fill();
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 2.4;
    roundRect(ctx, r.x, r.y, r.w, r.h, 23);
    ctx.stroke();
    ctx.fillStyle = hovered ? '#ffe9b8' : '#2c2419';
    ctx.font = '700 21px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(r.choice.text, W / 2, r.y + 30);
    ctx.textAlign = 'left';
  }
}

export function drawToast(ctx, t) {
  if (!S.toast || t > S.toast.until) return;
  const remain = S.toast.until - t;
  const alpha = Math.min(1, remain / 0.5);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '700 22px Georgia, serif';
  const w = ctx.measureText(S.toast.text).width + 48;
  ctx.fillStyle = 'rgba(24,36,28,0.92)';
  roundRect(ctx, (W - w) / 2, 108, w, 44, 22);
  ctx.fill();
  ctx.strokeStyle = '#7fc98a';
  ctx.lineWidth = 2.2;
  roundRect(ctx, (W - w) / 2, 108, w, 44, 22);
  ctx.stroke();
  ctx.fillStyle = '#dff2d8';
  ctx.textAlign = 'center';
  ctx.fillText(S.toast.text, W / 2, 137);
  ctx.textAlign = 'left';
  ctx.restore();
}

// Hotspot highlight: a soft brass outline that says "this answers back".
export function drawHotspotHighlight(ctx, hotspot, t) {
  if (!hotspot) return;
  const pulse = 0.55 + 0.3 * Math.sin(t * 4);
  ctx.save();
  ctx.strokeStyle = `rgba(255,217,138,${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 26;
  roundRect(ctx, hotspot.x - 4, hotspot.y - 4, hotspot.w + 8, hotspot.h + 8, 14);
  ctx.stroke();
  ctx.restore();
}

// The verb cursor: arrow, hand, eye, speech bubble or footprints.
export function drawCursor(ctx) {
  if (!S.mouse.inside) return;
  const { x, y } = S.mouse;
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  if (S.selected) {
    drawItemIcon(ctx, S.selected, 16, 20, 0.62);
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(0, 24); ctx.lineTo(7, 18); ctx.lineTo(11, 28);
    ctx.lineTo(15, 26); ctx.lineTo(11, 16); ctx.lineTo(19, 16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5c4416';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
    return;
  }
  const verb = S.hover ? S.hover.verb : '';
  ctx.fillStyle = '#ffe9b8';
  ctx.strokeStyle = '#5c4416';
  ctx.lineWidth = 2;
  if (verb.startsWith('Talk')) {
    roundRect(ctx, -4, -26, 34, 24, 9);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -3); ctx.lineTo(2, 8); ctx.lineTo(14, -3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5c4416';
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(4 + i * 9, -14, 2.6, 0, Math.PI * 2); ctx.fill(); }
  } else if (verb.startsWith('Look') || verb.startsWith('Read')) {
    ctx.beginPath(); ctx.ellipse(11, -8, 17, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#37506e';
    ctx.beginPath(); ctx.arc(11, -8, 5.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10141f';
    ctx.beginPath(); ctx.arc(11, -8, 2.6, 0, Math.PI * 2); ctx.fill();
  } else if (verb.startsWith('Walk') || verb.startsWith('Enter') || verb.startsWith('Leave') || verb.startsWith('Climb') || verb.startsWith('Descend')) {
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath(); ctx.ellipse(4, -4, 6, 10, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(17, 8, 6, 10, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (verb) {
    // a reaching hand
    ctx.beginPath();
    ctx.moveTo(2, 12);
    ctx.quadraticCurveTo(-4, -6, 2, -16);
    ctx.quadraticCurveTo(6, -22, 9, -15);
    ctx.lineTo(10, -24);
    ctx.quadraticCurveTo(14, -27, 15, -20);
    ctx.lineTo(16, -26);
    ctx.quadraticCurveTo(20, -28, 20, -20);
    ctx.lineTo(21, -12);
    ctx.quadraticCurveTo(28, -14, 27, -6);
    ctx.quadraticCurveTo(26, 8, 18, 14);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(0, 27); ctx.lineTo(8, 20); ctx.lineTo(12.5, 31);
    ctx.lineTo(17, 29); ctx.lineTo(12.5, 18); ctx.lineTo(21, 18);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawTitleCard(ctx, t) {
  ctx.fillStyle = 'rgba(8,12,26,0.42)';
  ctx.fillRect(0, 0, W, H);
  glow(ctx, W / 2, 252, 420, 'rgba(255,190,100,0.4)', 0.5);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0e2c4';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('Gullharbour, the last evening of autumn', W / 2, 168);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = '700 84px Georgia, serif';
  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = 18;
  ctx.fillText('Keeper of the', W / 2, 258);
  ctx.fillText('Ninth Light', W / 2, 348);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#f0e2c4';
  ctx.font = '24px Georgia, serif';
  ctx.fillText('The lamp is dark. The storm is coming. The ferry is due at midnight.', W / 2, 408);
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillStyle = 'rgba(240,226,196,0.85)';
  ctx.fillText('A point and click adventure in four rooms and one small harbour', W / 2, 442);
  const pulse = 0.72 + 0.28 * Math.sin(t * 2.6);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd98a';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText('— click to begin —', W / 2, 540);
  ctx.restore();
  ctx.fillStyle = 'rgba(240,226,196,0.7)';
  ctx.font = '18px Georgia, serif';
  ctx.fillText('mouse: walk & use · right-click: examine · H: hint · M: sound', W / 2, 592);
  ctx.textAlign = 'left';
}

export function drawEpilogueCard(ctx, t) {
  ctx.fillStyle = 'rgba(8,12,26,0.55)';
  ctx.fillRect(0, 0, W, H);
  const lines = epilogueLines();
  const bw = 760;
  const bh = lines.length * 36 + 120;
  const bx = (W - bw) / 2;
  const by = (H - bh) / 2 - 30;
  ctx.fillStyle = 'rgba(250,244,226,0.97)';
  roundRect(ctx, bx, by, bw, bh, 22);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 3;
  roundRect(ctx, bx, by, bw, bh, 22);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#a52a24';
  ctx.font = '700 40px Georgia, serif';
  ctx.fillText('The Ninth Light Burns', W / 2, by + 62);
  ctx.fillStyle = '#2c2419';
  ctx.font = '23px Georgia, serif';
  lines.forEach((line, i) => {
    if (line.startsWith('—')) ctx.font = 'italic 700 26px Georgia, serif';
    else ctx.font = '23px Georgia, serif';
    ctx.fillText(line, W / 2, by + 116 + i * 36);
  });
  const pulse = 0.72 + 0.28 * Math.sin(t * 2.6);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#37506e';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('click to play again', W / 2, by + bh + 44);
  ctx.restore();
  ctx.textAlign = 'left';
}

export { ITEMS, flag };
