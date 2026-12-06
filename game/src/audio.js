// audio.js — every sound is synthesized with WebAudio: waves, a music-box
// waltz, gull cries, the ship's horn. No audio files, nothing to download.

let ctx = null;
let master = null;
let musicTimer = null;
let muted = false;

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch { return; }
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  master.connect(ctx.destination);
  startWaves();
  startMusicBox();
}

export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.9;
}

function noiseBuffer(seconds = 2) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// Slow surf: filtered noise breathing in and out.
function startWaves() {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(4);
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = ctx.createGain();
  gain.gain.value = 0.05;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.032;
  lfo.connect(lfoGain).connect(gain.gain);
  const lfo2 = ctx.createOscillator();
  lfo2.frequency.value = 0.061;
  const lfo2Gain = ctx.createGain();
  lfo2Gain.gain.value = 160;
  lfo2.connect(lfo2Gain).connect(filter.frequency);
  src.connect(filter).connect(gain).connect(master);
  src.start();
  lfo.start();
  lfo2.start();
}

// A gentle original waltz on a music box: keeper's hours, kept in 3/4.
const WALTZ = [
  [523.25, 0], [659.25, 1], [783.99, 2],
  [880.0, 3], [783.99, 4], [659.25, 5],
  [587.33, 6], [659.25, 7], [523.25, 8],
  [440.0, 9], [523.25, 10], [392.0, 11],
  [523.25, 12], [659.25, 13], [783.99, 14],
  [1046.5, 15], [880.0, 16], [783.99, 17],
  [659.25, 18], [587.33, 19], [523.25, 20],
  [392.0, 21], [440.0, 22], [493.88, 23],
];
const BASS = [[130.81, 0], [174.61, 3], [196.0, 6], [146.83, 9],
              [130.81, 12], [174.61, 15], [196.0, 18], [130.81, 21]];

function pluck(freq, when, vol = 0.11, decay = 1.6) {
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const harm = ctx.createOscillator();
  harm.type = 'sine';
  harm.frequency.value = freq * 3.01;
  const harmGain = ctx.createGain();
  harmGain.gain.value = 0.18;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(vol, when + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);
  osc.connect(gain);
  harm.connect(harmGain).connect(gain);
  gain.connect(master);
  osc.start(when);
  harm.start(when);
  osc.stop(when + decay + 0.1);
  harm.stop(when + decay + 0.1);
}

function startMusicBox() {
  const beat = 0.52;
  let bar = 0;
  const schedule = () => {
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.1;
    for (const [freq, step] of WALTZ) pluck(freq, t0 + step * beat, 0.085);
    for (const [freq, step] of BASS) pluck(freq, t0 + step * beat, 0.13, 2.4);
    bar++;
    musicTimer = setTimeout(schedule, 24 * beat * 1000);
  };
  schedule();
}

function tone(freq, dur, type = 'sine', vol = 0.15, slideTo = null, delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, filterFreq, vol = 0.12, type = 'bandpass', delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(1);
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = filterFreq;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(gain).connect(master);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

export const sfx = {
  step() { noiseBurst(0.07, 300 + Math.random() * 120, 0.035, 'lowpass'); },
  pickup() { tone(740, 0.12, 'sine', 0.12); tone(1108, 0.18, 'sine', 0.1, null, 0.07); },
  blip() { tone(880 + Math.random() * 120, 0.05, 'triangle', 0.045); },
  talk() { tone(330 + Math.random() * 60, 0.07, 'triangle', 0.05); },
  splash() { noiseBurst(0.5, 900, 0.14); noiseBurst(0.35, 1600, 0.07, 'bandpass', 0.08); },
  clank() { tone(1244, 0.22, 'square', 0.045); tone(1866, 0.16, 'square', 0.03); noiseBurst(0.06, 3200, 0.05, 'highpass'); },
  creak() { tone(140, 0.4, 'sawtooth', 0.035, 210); },
  pour() { noiseBurst(0.9, 700, 0.1, 'bandpass'); noiseBurst(0.7, 1100, 0.06, 'bandpass', 0.15); },
  match() { noiseBurst(0.18, 2600, 0.12, 'highpass'); noiseBurst(0.5, 500, 0.05, 'lowpass', 0.12); },
  bell() { tone(1567, 1.6, 'sine', 0.13); tone(2093, 1.1, 'sine', 0.06); tone(2637, 0.7, 'sine', 0.035); },
  gull() { tone(1350, 0.34, 'sawtooth', 0.028, 880); tone(1250, 0.28, 'sawtooth', 0.022, 820, 0.38); },
  cat() { tone(620, 0.22, 'sine', 0.07, 840); tone(840, 0.3, 'sine', 0.06, 560, 0.2); },
  gears() { for (let i = 0; i < 6; i++) noiseBurst(0.05, 1800, 0.07, 'bandpass', i * 0.14); },
  unlock() { tone(520, 0.09, 'square', 0.05); tone(780, 0.14, 'square', 0.05, null, 0.09); },
  deny() { tone(220, 0.16, 'triangle', 0.07, 185); },
  horn() {
    tone(98, 2.6, 'sawtooth', 0.11);
    tone(147, 2.6, 'sawtooth', 0.07);
    tone(196, 2.6, 'triangle', 0.09);
    noiseBurst(2.4, 300, 0.03, 'lowpass');
  },
  lampWhoosh() { noiseBurst(1.1, 480, 0.13, 'lowpass'); tone(392, 1.4, 'sine', 0.06, 587); },
};
