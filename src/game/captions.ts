// What Gordon shouts, in letters as big as the room the kit leaves, and the
// little numbers that fly off a slap. All of it is placed from kit.hud.layout().
import type { HudLayout, Kit } from '../platform/kit/types';
import type { DishKind } from './rules';

const FACE = "Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif";

const SLAPPED: Record<DishKind, string[]> = {
  chicken: ["IT'S RAW!", "IT'S STILL CLUCKING!", 'IT JUST LAID AN EGG!', 'RAW! RAW! RAW!', 'IT HAS A PULSE!'],
  fish: ["IT'S STILL SWIMMING!", 'IT BLINKED AT ME!', 'PUT IT BACK IN THE SEA!', "IT'S RAW!", 'IT WANTS ITS MUM!'],
  steak: ["IT'S STILL MOOING!", "IT'S EATING THE SALAD!", 'A VET COULD SAVE IT!', "IT'S RAW!"],
};
const SHOVED: string[] = ['DID IT JUST MOO?!', 'IT HAS HORNS!', 'STAY DOWN!'];
const BOWLED: string[] = ['TWO FOR ONE!', 'TAKE THAT ONE TOO!', 'ALL OF IT! RAW!'];
const MISSED: string[][] = [
  ['YOU DONKEY!', 'WHO LET THAT OUT?!', 'THEY WILL EAT THAT!'],
  ['WAKE UP, DONKEY!', 'ARE YOU ASLEEP?!', 'IT WAVED AT ME!'],
  ['GET OUT!!!', 'SHUT IT DOWN!!!'],
];

export type Shout = DishKind | 'shoved' | 'bowled' | 'missed' | 'won' | 'open';

/** Where his head is in the view, 0 to 1 across and down. */
export interface Face { left: number; right: number; top: number }

interface Pop { text: string; x: number; y: number; age: number; color: string }

export interface Captions {
  /** Returns what was shouted, so the voice can say as many syllables. */
  shout(kind: Shout, misses: number): string;
  /** A small number or word at a place in the view, 0 to 1 across and down. */
  pop(text: string, x: number, y: number, color: string): void;
  /** face: his head, which a shout never covers. hint: what to do to the dish in reach and where it is, or null. */
  draw(dt: number, layout: HudLayout, rage: number, face: Face, hint: { text: string; x: number; y: number } | null): void;
  clear(): void;
}

export function createCaptions(kit: Kit): Captions {
  const pen = kit.hud.canvas.getContext('2d');
  const pops: Pop[] = [];
  let line = '';
  let age = 9;
  let span = 1;
  let bad = false;
  let tilt = 0;
  let clock = 0;
  let before = '';
  let onLeft = true;

  const pick = (list: string[]): string => {
    const fresh = list.filter((text) => text !== before);
    const pool = fresh.length > 0 ? fresh : list;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  /** Every way of breaking a line into up to three rows, best first for a box of this shape. */
  const rowsFor = (ctx: CanvasRenderingContext2D, text: string, wide: number, tall: number): { rows: string[]; size: number } => {
    const words = text.split(' ');
    const ways: string[][] = [[text]];
    for (let i = 1; i < words.length; i += 1) {
      const head = words.slice(0, i).join(' ');
      ways.push([head, words.slice(i).join(' ')]);
      for (let j = i + 1; j < words.length; j += 1) ways.push([head, words.slice(i, j).join(' '), words.slice(j).join(' ')]);
    }
    ctx.font = `900 100px ${FACE}`;
    let best = { rows: [text], size: 0 };
    let most = 0;
    for (const rows of ways) {
      const widths = rows.map((row) => ctx.measureText(row).width);
      const widest = Math.max(1, ...widths);
      const size = Math.min((wide * 100) / widest, tall / (rows.length * 1.04));
      // Between two ways as large as each other, the one with the more even rows.
      const score = size * (0.8 + (0.2 * Math.min(...widths)) / widest);
      if (score > most) { most = score; best = { rows, size }; }
    }
    return best;
  };

  const letters = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fill: string): void => {
    ctx.font = `900 ${size}px ${FACE}`;
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, size * 0.17);
    ctx.strokeStyle = '#1a0606';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
  };

  return {
    shout(kind, misses) {
      bad = kind === 'missed';
      if (kind === 'missed') line = pick(MISSED[Math.min(MISSED.length, Math.max(1, misses)) - 1]);
      else if (kind === 'shoved') line = pick(SHOVED);
      else if (kind === 'bowled') line = pick(BOWLED);
      else if (kind === 'won') line = 'FINALLY! SOME GOOD FOOD!';
      else if (kind === 'open') line = 'SEND IT BACK!';
      else line = pick(SLAPPED[kind]);
      before = line;
      age = 0;
      span = bad || kind === 'won' ? 1.5 : 1.05;
      tilt = (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.03);
      return line;
    },
    pop(text, x, y, color) {
      if (pops.length > 6) pops.shift();
      pops.push({ text, x, y, age: 0, color });
    },
    clear() { pops.length = 0; age = 9; },
    draw(dt, layout, rage, face, hint) {
      if (!pen) return;
      clock += dt;
      age += dt;
      pen.clearRect(0, 0, layout.width, layout.height);
      const margin = layout.shape === 'wide' ? 20 : 10;
      const left = layout.free.left + margin;
      const right = layout.free.right - margin;
      const top = layout.free.top + margin;
      const bottom = layout.free.bottom - margin;
      const wide = right - left;
      const tall = bottom - top;
      if (wide < 60 || tall < 40) return;
      pen.save();
      pen.beginPath();
      pen.rect(layout.free.left, layout.free.top, layout.free.right - layout.free.left, layout.free.bottom - layout.free.top);
      pen.clip();
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';

      if (hint) {
        const size = Math.max(17, Math.min(30, wide * 0.055));
        pen.font = `900 ${size}px ${FACE}`;
        const half = pen.measureText(hint.text).width / 2 + size * 0.4;
        const x = Math.min(right - half, Math.max(left + half, hint.x * layout.width));
        const y = Math.min(bottom - size, Math.max(top + size, hint.y * layout.height));
        letters(pen, hint.text, x, y, size, '#ffe04a');
      }
      for (let i = pops.length - 1; i >= 0; i -= 1) {
        const pop = pops[i];
        pop.age += dt;
        if (pop.age > 0.8) { pops.splice(i, 1); continue; }
        const size = Math.max(18, Math.min(34, wide * 0.06));
        pen.globalAlpha = Math.min(1, (0.8 - pop.age) * 4);
        const x = Math.min(right - size * 2.4, Math.max(left + size * 2.4, pop.x * layout.width));
        const y = Math.min(bottom - size, Math.max(top + size, pop.y * layout.height - pop.age * 60));
        letters(pen, pop.text, x, y, size, pop.color);
      }
      if (age < span) {
        // The shout, slammed in and shaken, bigger with his temper. On an upright phone it has the room over
        // his head; in a wide view it goes on the wall beside him, on the side with more of it. Never on his face.
        const faceLeft = face.left * layout.width;
        const faceRight = face.right * layout.width;
        let boxLeft = left;
        let boxRight = right;
        let boxBottom = top + Math.max(60, face.top * layout.height - top - 6);
        if (layout.shape !== 'upright') {
          if (age <= dt) onLeft = faceLeft - left > right - faceRight;
          if (onLeft) boxRight = faceLeft - 8; else boxLeft = faceRight + 8;
          boxBottom = top + tall * (layout.shape === 'short' ? 0.8 : 0.5);
        }
        const loud = (0.72 + rage * 0.2) * (bad ? 1.08 : 1);
        const roomWide = Math.max(60, boxRight - boxLeft);
        const roomTall = Math.max(40, boxBottom - top);
        // The tilt and the outline need a little of the room.
        const { rows, size: most } = rowsFor(pen, line, roomWide * 0.86, roomTall * 0.84);
        const size = Math.min(150, most) * Math.min(1, loud);
        const slam = age < 0.09 && !kit.reducedMotion ? 1 + (0.09 - age) * 4 : 1;
        const rattle = kit.reducedMotion ? 0 : (bad ? 5 : 2) * (0.4 + rage) * Math.max(0, 1 - age / span);
        const x = (boxLeft + boxRight) / 2 + Math.sin(clock * 71) * rattle;
        const y = (top + boxBottom) / 2 + Math.cos(clock * 59) * rattle;
        pen.globalAlpha = Math.min(1, (span - age) * 7);
        pen.translate(x, y);
        pen.rotate(tilt);
        pen.scale(slam, slam);
        rows.forEach((text, i) => letters(pen, text, 0, (i - (rows.length - 1) / 2) * size * 1.04, size, bad ? '#ff3b24' : rage > 0.5 ? '#ffb02e' : '#ffffff'));
      }
      pen.restore();
    },
  };
}
