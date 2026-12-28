// Every sound is made here: a kitchen that hurries, food that complains, and
// a shout built from a buzzing throat and three mouth shapes. No words, but
// nobody will mistake the tone.
import type { Kit } from '../platform/kit/types';
import type { DishKind } from './rules';

export interface Sound {
  update(state: { playing: boolean; through: number; rage: number; course: number }): void;
  /** Shouts the text as so many angry syllables. */
  shout(text: string, rage: number): void;
  cry(kind: DishKind): void;
  slap(combo: number, close: boolean): void;
  whiff(): void;
  splat(): void;
  /** The ceiling is not happy. */
  rumble(): void;
  /** One cow, from a height. */
  boom(): void;
  /** The last order complains, lower than any steak. */
  moan(): void;
  crash(): void;
  ding(): void;
  end(won: boolean): void;
}

const VOWELS: Array<[number, number, number]> = [[730, 1150, 2500], [570, 850, 2400], [530, 1840, 2480], [640, 1190, 2390], [400, 1950, 2550]];
const BASS: number[] = [41.2, 41.2, 49, 41.2, 55, 49, 41.2, 36.7];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const squash = ctx.createDynamicsCompressor();
  squash.threshold.value = -16;
  squash.ratio.value = 5;
  squash.connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  const envelope = (at: number, attack: number, length: number, peak: number): GainNode => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    gain.connect(squash);
    return gain;
  };
  const tone = (type: OscillatorType, from: number, to: number, at: number, length: number, peak: number, attack = 0.005): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    osc.connect(envelope(at, attack, length, peak));
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const hiss = (kind: BiquadFilterType, from: number, to: number, at: number, length: number, peak: number, attack = 0.003): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + length);
    source.connect(filter).connect(envelope(at, attack, length, peak));
    source.start(at, Math.random() * 0.8);
    source.stop(at + length + 0.05);
  };

  // The bed: frying, always.
  const fry = ctx.createBufferSource();
  fry.buffer = noise;
  fry.loop = true;
  const fryBand = ctx.createBiquadFilter();
  fryBand.type = 'bandpass';
  fryBand.frequency.value = 3600;
  fryBand.Q.value = 0.5;
  const fryGain = ctx.createGain();
  fryGain.gain.value = 0.02;
  fry.connect(fryBand).connect(fryGain).connect(squash);
  fry.start();

  // His throat: a buzz driven hard, then three bands for the vowel.
  const drive = ctx.createWaveShaper();
  const curve = new Float32Array(257);
  for (let i = 0; i < curve.length; i += 1) curve[i] = Math.tanh(((i - 128) / 128) * 3.2);
  drive.curve = curve;
  const voiceOut = ctx.createGain();
  voiceOut.gain.value = 0.85;
  const bands = [6, 8, 9].map((q, i) => {
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = q;
    const level = ctx.createGain();
    level.gain.value = [1.5, 1.2, 0.7][i];
    drive.connect(band).connect(level).connect(voiceOut);
    return band;
  });
  voiceOut.connect(squash);
  let throat: AudioBufferSourceNode | OscillatorNode | null = null;

  const syllables = (text: string): number => Math.max(1, Math.min(7, text.split(/[^A-Z]*[AEIOUY]+[^AEIOUY]*/).length - 1));

  let step = 0;
  let beatAt = 0;
  return {
    update({ playing, through, rage, course }) {
      const now = ctx.currentTime;
      fryGain.gain.setTargetAtTime(0.018 + rage * 0.04, now, 0.3);
      const gap = 60 / (126 + through * 40 + course * 9) / 2;
      if (!playing) { beatAt = now + 0.05; step = 0; return; }
      if (beatAt < now - 0.5) beatAt = now;
      // Pots, pans and a double bass, quicker as the round goes on.
      while (beatAt < now + 0.12) {
        const beat = step % 8;
        if (beat % 2 === 0) {
          const note = BASS[Math.floor(step / 2) % BASS.length] * 2;
          tone('triangle', note, note * 0.985, beatAt, gap * 1.6, 0.26);
        }
        if (beat === 0 || beat === 5) tone('sine', 130, 42, beatAt, 0.16, 0.42);
        if (beat === 2 || beat === 6) hiss('bandpass', 1900, 1300, beatAt, 0.11, 0.24);
        if (through > 0.3 || beat % 2 === 1) hiss('highpass', 7500, 7000, beatAt, 0.035, 0.09);
        if (beat === 3 || beat === 7 || (through > 0.6 && beat % 2 === 1)) tone('square', beat === 3 ? 1240 : 1660, beat === 3 ? 1230 : 1650, beatAt, 0.06, 0.028);
        // The farm joins in: somebody clucking off the beat, then a cowbell, then something heavy overhead.
        if (course >= 1 && (beat === 3 || beat === 6)) tone('square', 700, 1050, beatAt, 0.05, 0.03);
        if (course >= 2 && beat % 2 === 0) { tone('square', 562, 556, beatAt, 0.11, 0.05); tone('square', 845, 838, beatAt, 0.09, 0.035); }
        if (course >= 3 && beat % 4 === 0) tone('sine', 82, 34, beatAt, 0.3, 0.5);
        step += 1;
        beatAt += gap;
      }
    },
    shout(text, rage) {
      const now = ctx.currentTime + 0.01;
      const count = syllables(text);
      const each = 0.13 + rage * 0.03;
      const pitch = 150 + rage * 110;
      if (throat) { try { throat.stop(now); } catch { /* already over */ } }
      const buzz = ctx.createOscillator();
      buzz.type = 'sawtooth';
      const level = ctx.createGain();
      level.gain.setValueAtTime(0.0001, now);
      for (let i = 0; i < count; i += 1) {
        const at = now + i * each;
        const last = i === count - 1;
        const hold = last ? each * 2.2 : each;
        const rise = 1 + (i / Math.max(1, count - 1)) * 0.35 + (Math.random() - 0.5) * 0.12;
        buzz.frequency.setValueAtTime(pitch * rise * 0.86, at);
        buzz.frequency.linearRampToValueAtTime(pitch * rise * 1.18, at + hold * 0.35);
        buzz.frequency.linearRampToValueAtTime(pitch * rise * (last ? 0.72 : 0.95), at + hold);
        const vowel = VOWELS[Math.floor(Math.random() * VOWELS.length)];
        bands.forEach((band, k) => band.frequency.setTargetAtTime(vowel[k], at, 0.018));
        level.gain.setTargetAtTime(0.75 + rage * 0.35, at, 0.01);
        level.gain.setTargetAtTime(0.0001, at + hold * 0.72, 0.022);
        hiss('bandpass', 2600, 1700, at, 0.045, 0.1 + rage * 0.08);
      }
      buzz.connect(level).connect(drive);
      buzz.start(now);
      buzz.stop(now + each * (count + 1.4) + 0.1);
      throat = buzz;
    },
    cry(kind) {
      const now = ctx.currentTime + 0.01;
      if (kind === 'flock') {
        // Three of them, not together.
        for (let i = 0; i < 6; i += 1) { const up = 560 + Math.random() * 500; tone('square', up, up * 1.6, now + i * 0.06 + Math.random() * 0.03, 0.07, 0.05); }
      } else if (kind === 'shark') {
        tone('sawtooth', 92, 58, now, 0.34, 0.24, 0.05);
        for (let i = 0; i < 3; i += 1) hiss('bandpass', 2400, 900, now + 0.12 + i * 0.11, 0.05, 0.4);
      } else if (kind === 'chicken') {
        for (let i = 0; i < 3; i += 1) tone('square', 620 + i * 60, 980 + i * 160, now + i * 0.09, 0.07, 0.055);
        tone('square', 780, 1500, now + 0.29, 0.16, 0.065);
      } else if (kind === 'fish') {
        for (let i = 0; i < 3; i += 1) { tone('sine', 260 + i * 90, 760 + i * 80, now + i * 0.1, 0.09, 0.14); hiss('lowpass', 1500, 400, now + i * 0.1, 0.06, 0.16); }
      } else {
        const buzz = ctx.createOscillator();
        buzz.type = 'sawtooth';
        buzz.frequency.setValueAtTime(118, now);
        buzz.frequency.linearRampToValueAtTime(172, now + 0.25);
        buzz.frequency.linearRampToValueAtTime(104, now + 0.85);
        const mouth = ctx.createBiquadFilter();
        mouth.type = 'lowpass';
        mouth.Q.value = 5;
        mouth.frequency.setValueAtTime(260, now);
        mouth.frequency.linearRampToValueAtTime(900, now + 0.3);
        mouth.frequency.linearRampToValueAtTime(320, now + 0.85);
        buzz.connect(mouth).connect(envelope(now, 0.08, 0.9, 0.3));
        buzz.start(now);
        buzz.stop(now + 1);
      }
    },
    slap(combo, close) {
      const now = ctx.currentTime + 0.002;
      hiss('bandpass', 1500, 700, now, 0.09, 1.0, 0.001);
      hiss('highpass', 3200, 2400, now, 0.035, 0.55, 0.001);
      tone('sine', 210, 65, now, 0.13, 0.65, 0.002);
      const up = 392 * Math.pow(2, Math.min(12, combo) / 12);
      tone('triangle', up, up, now + 0.02, 0.14, 0.12);
      if (close) tone('triangle', up * 1.5, up * 1.5, now + 0.08, 0.2, 0.14);
    },
    whiff() { hiss('bandpass', 500, 1700, ctx.currentTime + 0.002, 0.16, 0.28, 0.05); },
    splat() {
      const now = ctx.currentTime + 0.002;
      hiss('lowpass', 1300, 180, now, 0.2, 0.7);
      tone('sine', 340, 90, now, 0.14, 0.3);
      tone('square', 1900, 1880, now + 0.03, 0.05, 0.03);
    },
    rumble() {
      const now = ctx.currentTime + 0.01;
      hiss('lowpass', 90, 320, now, 1.9, 0.9, 1.2);
      for (let i = 0; i < 9; i += 1) tone('sine', 70 + i * 6, 40, now + i * 0.2, 0.22, 0.2 + i * 0.03);
      tone('triangle', 1500, 260, now + 1.3, 0.75, 0.12, 0.2);
    },
    boom() {
      const now = ctx.currentTime + 0.002;
      tone('sine', 120, 24, now, 0.7, 1.0, 0.002);
      hiss('lowpass', 900, 70, now, 0.5, 1.0, 0.002);
      for (let i = 0; i < 6; i += 1) tone('triangle', 1400 + Math.random() * 2600, 1200, now + 0.03 + Math.random() * 0.25, 0.2, 0.07);
    },
    moan() {
      const now = ctx.currentTime + 0.01;
      for (const [pitch, loud] of [[74, 0.34], [111, 0.2]]) {
        const buzz = ctx.createOscillator();
        buzz.type = 'sawtooth';
        buzz.frequency.setValueAtTime(pitch * 0.85, now);
        buzz.frequency.linearRampToValueAtTime(pitch * 1.3, now + 0.35);
        buzz.frequency.linearRampToValueAtTime(pitch * 0.7, now + 1.3);
        const mouth = ctx.createBiquadFilter();
        mouth.type = 'lowpass';
        mouth.Q.value = 6;
        mouth.frequency.setValueAtTime(220, now);
        mouth.frequency.linearRampToValueAtTime(1000, now + 0.4);
        mouth.frequency.linearRampToValueAtTime(240, now + 1.3);
        buzz.connect(mouth).connect(envelope(now, 0.1, 1.4, loud));
        buzz.start(now);
        buzz.stop(now + 1.5);
      }
    },
    crash() {
      const now = ctx.currentTime + 0.002;
      for (let i = 0; i < 7; i += 1) {
        const pitch = 1800 + Math.random() * 3600;
        tone('triangle', pitch, pitch * 0.96, now + Math.random() * 0.16, 0.12 + Math.random() * 0.18, 0.09);
      }
      hiss('highpass', 2600, 4200, now, 0.3, 0.32);
      tone('sawtooth', 196, 98, now + 0.05, 0.5, 0.16);
    },
    ding() { const now = ctx.currentTime + 0.002; tone('sine', 2093, 2090, now, 0.6, 0.16); tone('sine', 4190, 4180, now, 0.25, 0.05); },
    end(won) {
      const now = ctx.currentTime + 0.25;
      if (won) [523, 659, 784, 1047, 1319].forEach((pitch, i) => tone('square', pitch, pitch, now + i * 0.1, i === 4 ? 0.7 : 0.14, 0.09));
      else [311, 294, 277, 196].forEach((pitch, i) => tone('sawtooth', pitch, pitch * (i === 3 ? 0.8 : 0.98), now + i * 0.24, i === 3 ? 0.9 : 0.24, 0.13));
    },
  };
}
