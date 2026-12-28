// Every sound is made here: a kitchen galop that hurries, food that complains,
// and a shout built from a buzzing throat and three mouth shapes. No words, but
// nobody will mistake the tone.
import type { Kit } from '../platform/kit/types';
import type { DishKind } from './rules';

/** What the band is playing for: the menu, a round, or how the last one went. */
export type Mood = 'menu' | 'play' | 'won' | 'lost';

export interface Sound {
  update(state: { mood: Mood; through: number; rage: number; course: number }): void;
  /** Shouts the text as so many angry syllables. */
  shout(text: string, rage: number): void;
  cry(kind: DishKind): void;
  slap(combo: number, close: boolean): void;
  whiff(): void;
  splat(): void;
  /** Clogs on a wet floor. */
  skid(): void;
  /** A diner has found out. */
  retch(): void;
  /** What a donkey says. */
  bray(): void;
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

/** For the show behind the title, which is seen and not heard. */
export const SILENT: Sound = {
  update() {}, shout() {}, cry() {}, slap() {}, whiff() {}, splat() {}, skid() {}, retch() {}, bray() {}, rumble() {}, boom() {}, moan() {}, crash() {}, ding() {}, end() {},
};

/** The kitchen galop, written for this game: eight bars of eight, in semitones over a low E. 99 is a rest. */
const TUNE: number[][] = [
  [48, 99, 43, 44, 43, 99, 39, 99],
  [36, 39, 43, 99, 47, 48, 99, 99],
  [44, 99, 41, 43, 44, 99, 48, 99],
  [47, 99, 43, 99, 38, 41, 43, 99],
  [51, 99, 50, 51, 48, 99, 43, 99],
  [44, 99, 48, 99, 51, 50, 48, 99],
  [47, 50, 53, 99, 50, 47, 44, 43],
  [36, 99, 43, 99, 36, 99, 99, 43],
];
/** The note under each bar, and the two the band answers it with. */
const ROOTS: number[] = [12, 12, 17, 19, 12, 8, 19, 12];
const CHORDS: Array<[number, number]> = [[27, 31], [27, 31], [29, 32], [27, 30], [27, 31], [27, 32], [26, 30], [27, 31]];
const REST = 99;
const pitchOf = (steps: number): number => 41.2 * Math.pow(2, steps / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const squash = ctx.createDynamicsCompressor();
  squash.threshold.value = -16;
  squash.ratio.value = 5;
  // The last thing before the kit: loud things lean on this instead of breaking up.
  const ceiling = ctx.createWaveShaper();
  const bend = new Float32Array(1025);
  for (let i = 0; i < bend.length; i += 1) bend[i] = Math.tanh(((i - 512) / 512) * 1.5) / Math.tanh(1.5) * 0.95;
  ceiling.curve = bend;
  squash.connect(ceiling).connect(out);
  /** How loud the next sounds are against the numbers below. Every kind of sound sets its own before it plays. */
  let boost = 1;

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  const envelope = (at: number, attack: number, length: number, peak: number): GainNode => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak * boost, at + attack);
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
  voiceOut.gain.value = 1.15;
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

  // His temper has a kettle in it: nothing while he is calm, a thin whistle after the second miss.
  const kettle = ctx.createOscillator();
  kettle.frequency.value = 2300;
  const kettleGain = ctx.createGain();
  kettleGain.gain.value = 0;
  kettle.connect(kettleGain).connect(squash);
  kettle.start();

  let step = 0;
  let beatAt = 0;
  let mood: Mood = 'menu';

  /** Behind a menu the band plays the same tune with its feet up. After a lost round, with its head down. */
  const lounge = (beat: number, bar: number, at: number, gap: number): void => {
    const down = mood === 'lost' ? -5 : mood === 'won' ? 2 : 0;
    if (beat === 0 || beat === 4) tone('triangle', pitchOf(ROOTS[bar] + down), pitchOf(ROOTS[bar] + down), at, gap * 3, 0.2, 0.02);
    if (beat === 2 || beat === 6) for (const note of CHORDS[bar]) tone('triangle', pitchOf(note + down), pitchOf(note + down), at, gap * 1.4, 0.05, 0.01);
    const note = TUNE[bar][beat];
    if (note !== REST) tone('sine', pitchOf(note + down), pitchOf(note + down - (mood === 'lost' ? 0.6 : 0)), at, gap * 2.2, 0.1, 0.012);
    if (beat % 2 === 1) hiss('highpass', 6500, 6000, at, 0.05, 0.025);
  };

  return {
    update({ mood: next, through, rage, course }) {
      const now = ctx.currentTime;
      const playing = next === 'play';
      if (next !== mood) { mood = next; step = 0; beatAt = now + (next === 'won' || next === 'lost' ? 1.6 : 0.05); }
      fryGain.gain.setTargetAtTime(0.018 + rage * 0.04, now, 0.3);
      kettleGain.gain.setTargetAtTime(playing && rage > 0.5 ? 0.014 : 0, now, 0.4);
      kettle.frequency.setTargetAtTime(2200 + rage * 700 + Math.sin(now * 31) * 60, now, 0.05);
      const gap = 60 / (playing ? 132 + through * 38 + course * 9 : mood === 'lost' ? 78 : 104) / 2;
      if (beatAt < now - 0.5) beatAt = now;
      // Pots, pans, a tuba and a rack of spoons. Quicker as the round goes on, and up a key with every plate he lets through.
      const key = Math.round(rage * 3);
      boost = playing ? 1.9 : 1.5;
      while (beatAt < now + 0.12) {
        const beat = step % 8;
        const bar = Math.floor(step / 8) % TUNE.length;
        if (!playing) { lounge(beat, bar, beatAt, gap); step += 1; beatAt += gap; continue; }
        if (beat === 0 || beat === 4) {
          const note = pitchOf(ROOTS[bar] + key - (beat === 4 ? 5 : 0));
          tone('sawtooth', note, note * 0.985, beatAt, gap * 1.5, 0.1, 0.012);
          tone('triangle', note, note * 0.985, beatAt, gap * 1.6, 0.3);
        }
        if (beat === 2 || beat === 6) for (const note of CHORDS[bar]) tone('square', pitchOf(note + key), pitchOf(note + key), beatAt, gap * 0.7, 0.04);
        const lead = TUNE[bar][beat];
        if (lead !== REST) {
          tone('triangle', pitchOf(lead + key), pitchOf(lead + key), beatAt, gap * 1.5, 0.15, 0.002);
          tone('sine', pitchOf(lead + key + 24), pitchOf(lead + key + 24), beatAt, 0.05, 0.06, 0.001);
          if (course >= 2) tone('square', pitchOf(lead + key - 12), pitchOf(lead + key - 12), beatAt, gap * 0.8, 0.035);
        }
        if (beat === 0 || beat === 4 || (course >= 1 && beat === 3)) tone('sine', 130, 42, beatAt, 0.16, 0.42);
        if (beat === 2 || beat === 6) hiss('bandpass', 1900, 1300, beatAt, 0.11, 0.24);
        if (through > 0.3 || beat % 2 === 1) hiss('highpass', 7500, 7000, beatAt, 0.035, 0.09);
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
      boost = 1.6;
      const count = syllables(text);
      const each = 0.13 + rage * 0.03;
      const pitch = 150 + rage * 120;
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
        level.gain.setTargetAtTime(0.75 + rage * 0.6, at, 0.01);
        level.gain.setTargetAtTime(0.0001, at + hold * 0.72, 0.022);
        hiss('bandpass', 2600, 1700, at, 0.045, 0.1 + rage * 0.08);
      }
      buzz.connect(level).connect(drive);
      buzz.start(now);
      buzz.stop(now + each * (count + 1.4) + 0.1);
      throat = buzz;
    },
    cry(kind) {
      boost = kind === 'chicken' || kind === 'flock' ? 2.6 : kind === 'steak' || kind === 'cow' ? 1.1 : 2;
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
      // The crack of the palm, the weight behind it, and the room answering.
      boost = close ? 2.5 : 2.2;
      hiss('bandpass', 1500, 700, now, 0.12, 2.6, 0.001);
      hiss('highpass', 3200, 2400, now, 0.045, 0.9, 0.001);
      hiss('lowpass', 900, 260, now, 0.12, 1.6, 0.001);
      hiss('bandpass', 1100, 800, now + 0.07, 0.16, 0.45, 0.004);
      tone('sine', 230, 60, now, 0.17, 0.75, 0.002);
      const up = 392 * Math.pow(2, Math.min(12, combo) / 12);
      tone('triangle', up, up, now + 0.02, 0.14, 0.12);
      if (close) tone('triangle', up * 1.5, up * 1.5, now + 0.08, 0.2, 0.14);
    },
    whiff() { boost = 5; hiss('bandpass', 500, 1700, ctx.currentTime + 0.002, 0.2, 0.28, 0.06); },
    splat() {
      boost = 2.8;
      const now = ctx.currentTime + 0.002;
      hiss('lowpass', 1300, 180, now, 0.2, 0.7);
      tone('sine', 340, 90, now, 0.14, 0.3);
      tone('square', 1900, 1880, now + 0.03, 0.05, 0.03);
    },
    skid() {
      boost = 3.4;
      const now = ctx.currentTime + 0.002;
      tone('sawtooth', 900 + Math.random() * 300, 1500 + Math.random() * 500, now, 0.09, 0.05, 0.015);
      hiss('bandpass', 2600, 1500, now, 0.1, 0.12, 0.01);
    },
    retch() {
      boost = 1.9;
      const now = ctx.currentTime + 0.01;
      const buzz = ctx.createOscillator();
      buzz.type = 'sawtooth';
      buzz.frequency.setValueAtTime(190, now);
      buzz.frequency.linearRampToValueAtTime(240, now + 0.15);
      buzz.frequency.linearRampToValueAtTime(70, now + 0.8);
      const mouth = ctx.createBiquadFilter();
      mouth.type = 'bandpass';
      mouth.Q.value = 3;
      mouth.frequency.setValueAtTime(420, now);
      mouth.frequency.linearRampToValueAtTime(1300, now + 0.25);
      mouth.frequency.linearRampToValueAtTime(260, now + 0.8);
      buzz.connect(mouth).connect(envelope(now, 0.06, 0.85, 0.6));
      buzz.start(now);
      buzz.stop(now + 0.95);
      for (let i = 0; i < 5; i += 1) tone('sine', 240 + Math.random() * 200, 90, now + 0.4 + i * 0.07, 0.07, 0.14);
    },
    bray() {
      boost = 1.3;
      // Hee in through the nose, haw out of the boots, twice.
      const now = ctx.currentTime + 0.5;
      for (let i = 0; i < 2; i += 1) {
        const at = now + i * 0.72;
        tone('sawtooth', 620, 980, at, 0.26, 0.2, 0.05);
        hiss('bandpass', 1800, 2600, at, 0.24, 0.16, 0.06);
        tone('sawtooth', 330, 170, at + 0.28, 0.4, 0.34, 0.03);
        tone('square', 165, 88, at + 0.28, 0.4, 0.12, 0.03);
      }
    },
    rumble() {
      boost = 1.3;
      const now = ctx.currentTime + 0.01;
      hiss('lowpass', 90, 320, now, 1.9, 0.9, 1.2);
      for (let i = 0; i < 9; i += 1) tone('sine', 70 + i * 6, 40, now + i * 0.2, 0.22, 0.2 + i * 0.03);
      tone('triangle', 1500, 260, now + 1.3, 0.75, 0.12, 0.2);
    },
    boom() {
      boost = 1.4;
      const now = ctx.currentTime + 0.002;
      tone('sine', 120, 24, now, 0.7, 1.0, 0.002);
      hiss('lowpass', 900, 70, now, 0.5, 1.0, 0.002);
      for (let i = 0; i < 6; i += 1) tone('triangle', 1400 + Math.random() * 2600, 1200, now + 0.03 + Math.random() * 0.25, 0.2, 0.07);
    },
    moan() {
      boost = 1;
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
      boost = 2;
      const now = ctx.currentTime + 0.002;
      for (let i = 0; i < 7; i += 1) {
        const pitch = 1800 + Math.random() * 3600;
        tone('triangle', pitch, pitch * 0.96, now + Math.random() * 0.16, 0.12 + Math.random() * 0.18, 0.09);
      }
      hiss('highpass', 2600, 4200, now, 0.3, 0.32);
      tone('sawtooth', 196, 98, now + 0.05, 0.5, 0.16);
    },
    ding() { boost = 2.4; const now = ctx.currentTime + 0.002; tone('sine', 2093, 2090, now, 0.6, 0.16); tone('sine', 4190, 4180, now, 0.25, 0.05); },
    end(won) {
      boost = 2.6;
      const now = ctx.currentTime + 0.25;
      if (won) [523, 659, 784, 1047, 1319].forEach((pitch, i) => tone('square', pitch, pitch, now + i * 0.1, i === 4 ? 0.7 : 0.14, 0.09));
      else [311, 294, 277, 196].forEach((pitch, i) => tone('sawtooth', pitch, pitch * (i === 3 ? 0.8 : 0.98), now + i * 0.24, i === 3 ? 0.9 : 0.24, 0.13));
    },
  };
}
