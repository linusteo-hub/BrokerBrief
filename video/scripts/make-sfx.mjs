// Synthesises the three sound effects from maths, so no audio is downloaded.
// Writes 48 kHz mono 16-bit WAVs to public/sfx/. Run: npm run sfx
//
//   whoosh.wav  scene change: band-passed noise sweeping upward
//   ding.wav    notification: small bell (fundamental + inharmonic partials)
//   buzzer.wav  terms clash: low, slightly detuned buzz, softened by a low-pass
//
// Change the numbers below and re-run to retune a sound.

import {mkdirSync, writeFileSync} from 'node:fs';

const RATE = 48000;

// Deterministic noise (same file every run, so git diffs stay clean).
let seed = 12345;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2 ** 32;
};

// RBJ-cookbook biquad filters, processed sample by sample.
function biquad(type, freq, q) {
  const w = (2 * Math.PI * freq) / RATE;
  const alpha = Math.sin(w) / (2 * q);
  const cos = Math.cos(w);
  let b0, b1, b2;
  if (type === 'bandpass') [b0, b1, b2] = [alpha, 0, -alpha];
  else [b0, b1, b2] = [(1 - cos) / 2, 1 - cos, (1 - cos) / 2]; // lowpass
  const a0 = 1 + alpha;
  return {b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: (-2 * cos) / a0, a2: (1 - alpha) / a0};
}
const makeState = () => ({x1: 0, x2: 0, y1: 0, y2: 0});
function step(c, s, x) {
  const y = c.b0 * x + c.b1 * s.x1 + c.b2 * s.x2 - c.a1 * s.y1 - c.a2 * s.y2;
  s.x2 = s.x1;
  s.x1 = x;
  s.y2 = s.y1;
  s.y1 = y;
  return y;
}

const normalise = (buf, peak) => {
  const max = buf.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  return buf.map((v) => (v / max) * peak);
};

function whoosh() {
  const dur = 0.55;
  const n = Math.floor(dur * RATE);
  const out = new Float32Array(n);
  const s1 = makeState();
  const s2 = makeState();
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const p = t / dur;
    // Centre frequency rises exponentially 300 → 3,000 Hz.
    const fc = 300 * Math.pow(10, p);
    const c = biquad('bandpass', fc, 1.1);
    const x = rand() * 2 - 1;
    const y = step(c, s2, step(c, s1, x)); // two stages = smoother band
    // Envelope: swell for 40%, then exponential tail.
    const env = p < 0.4 ? Math.sin((p / 0.4) * (Math.PI / 2)) ** 2 : Math.exp(-(p - 0.4) * 9);
    out[i] = y * env;
  }
  return normalise(out, 0.8);
}

function ding() {
  const dur = 0.7;
  const n = Math.floor(dur * RATE);
  const out = new Float32Array(n);
  const f0 = 1568; // G6
  const partials = [
    [1, 1, 5.5],
    [2.76, 0.45, 8],
    [5.4, 0.22, 12],
    [8.93, 0.08, 16],
  ]; // [ratio, gain, decay rate]
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const attack = Math.min(1, t / 0.004);
    let v = 0;
    for (const [r, g, d] of partials) v += g * Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-d * t);
    out[i] = v * attack;
  }
  return normalise(out, 0.7);
}

function buzzer() {
  const dur = 0.45;
  const n = Math.floor(dur * RATE);
  const out = new Float32Array(n);
  const lp = biquad('lowpass', 1400, 0.7);
  const s = makeState();
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    let v = 0;
    // Band-limited square-ish tones: odd harmonics only, two detuned voices.
    for (const f of [110, 116]) {
      for (let h = 1; h <= 15; h += 2) v += Math.sin(2 * Math.PI * f * h * t) / h;
    }
    const tremolo = 0.8 + 0.2 * Math.sin(2 * Math.PI * 14 * t);
    const env = Math.min(1, t / 0.01) * (t > dur - 0.08 ? (dur - t) / 0.08 : 1);
    out[i] = step(lp, s, v) * tremolo * env;
  }
  return normalise(out, 0.75);
}

function writeWav(path, samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), i * 2));
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); // PCM
  h.writeUInt16LE(1, 22); // mono
  h.writeUInt32LE(RATE, 24);
  h.writeUInt32LE(RATE * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(data.length, 40);
  writeFileSync(path, Buffer.concat([h, data]));
}

mkdirSync('public/sfx', {recursive: true});
writeWav('public/sfx/whoosh.wav', whoosh());
writeWav('public/sfx/ding.wav', ding());
writeWav('public/sfx/buzzer.wav', buzzer());
console.log('Wrote public/sfx/whoosh.wav, ding.wav, buzzer.wav');
