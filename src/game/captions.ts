// What Gordon shouts, in letters as big as the room the kit leaves, and the
// little numbers that fly off a slap. All of it is placed from kit.hud.layout().
import type { HudLayout, Kit } from '../platform/kit/types';
import type { DishKind } from './rules';

const FACE = "Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif";

const SLAPPED: Record<DishKind, string[]> = {
  chicken: ["IT'S RAW!", "IT'S STILL CLUCKING!", 'IT JUST LAID AN EGG!', 'RAW! RAW! RAW!', 'IT HAS A PULSE!'],
  fish: ["IT'S STILL SWIMMING!", 'IT BLINKED AT ME!', 'PUT IT BACK IN THE SEA!', "IT'S RAW!", 'IT WANTS ITS MUM!'],
  steak: ["IT'S STILL MOOING!", "IT'S EATING THE SALAD!", 'A VET COULD SAVE IT!', "IT'S RAW!"],
  flock: ['THREE OF THEM?!', "IT'S A CHOIR!", 'WHO STACKED THESE?!', 'THEY FORMED A UNION!', "THEY'RE ALL RAW!"],
  shark: ["THAT'S A SHARK!", 'IT HAS TEETH!', 'IT ATE THE GARNISH!', 'IT BIT THE PLATE!'],
  cow: ["THAT'S A WHOLE COW!", 'IT HAS A NAME TAG!', "IT'S CHEWING!", "THAT'S A PET!"],
};
const SHOVED: string[] = ['DID IT JUST MOO?!', 'IT HAS HORNS!', 'STAY DOWN!'];
const WHIFFED: string[] = ['THAT WAS AIR!', 'HIT THE FOOD!', 'WHAT WAS THAT?!'];
const BOWLED: string[] = ['TWO FOR ONE!', 'TAKE THAT ONE TOO!', 'ALL OF IT! RAW!'];
const STRIKE: string[] = ['ALL OF THEM! OUT!', 'STRIKE!!!', 'THE WHOLE FARM! OUT!'];
const COURSE: string[] = ['SEND IT BACK!', "THEY'RE GETTING BIGGER!", "IT'S A WHOLE FARM!", 'WHAT IS THAT NOISE?!', 'NOT MORE OF THEM?!'];
/** Said to the cow, one word for every slap (COW_SLAPS in rules.ts). */
const SPEECHES: string[] = [
  'CHEF THIS STEAK IS SO RAW IT IS STILL GIVING MILK!!!',
  'THIS BEEF IS SO RAW A VET COULD STILL SAVE IT!!!',
  'IT IS SO RAW IT JUST ASKED ME FOR THE BILL!!!',
];
const MISSED: string[][] = [
  ['YOU DONKEY!', 'WHO LET THAT OUT?!', 'THEY WILL EAT THAT!'],
  ['WAKE UP, DONKEY!', 'ARE YOU ASLEEP?!', 'IT WAVED AT ME!'],
  ['GET OUT!!!', 'SHUT IT DOWN!!!'],
];
const COW_IN = 'THE COW HAS A TABLE!!!';
const COW_STAYS = 'FINE! SHE CAN STAY!';

export type Shout = DishKind | 'whiffed' | 'shoved' | 'bowled' | 'strike' | 'missed' | 'lost' | 'cowmissed' | 'cowstays' | 'won' | 'course' | 'cowdrop' | 'cowslap';

/** Where his head is in the view, 0 to 1 across and down. */
export interface Face { left: number; right: number; top: number; bottom: number }

/** small: the noise something made, which gives way to anything that matters more. */
interface Pop { text: string; x: number; y: number; age: number; color: string; small: boolean; /** How far it has been moved to stand clear of the rest. */ lift: number }

interface Box { left: number; right: number; top: number; bottom: number }
const touches = (a: Box, b: Box): boolean => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
/** Where a small word looks for room, in rows of its own height: where it is, then up and down by turns. */
const TRIES: number[] = [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5];

export interface Captions {
  /** Returns what was shouted, so the voice can say as many syllables. count: which miss, course or slap this is. */
  shout(kind: Shout, count: number): string;
  /** A small number or word at a place in the view, 0 to 1 across and down. */
  pop(text: string, x: number, y: number, color: string, small?: boolean): void;
  /** face: his head, which a shout never covers. hint: what to do to the dish in reach and where it is, or null. */
  draw(dt: number, layout: HudLayout, rage: number, face: Face, hint: { text: string; x: number; y: number } | null): void;
  /** Nothing on the screen and nothing waiting: at the start of a round, and under the end screen. */
  clear(): void;
}

export function createCaptions(kit: Kit): Captions {
  const pen = kit.hud.canvas.getContext('2d');
  const pops: Pop[] = [];
  let line = '';
  let age = 9;
  let span = 1;
  let bad = false;
  let word = false;
  let speech: string[] = [];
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
    shout(kind, count) {
      bad = kind === 'missed' || kind === 'lost' || kind === 'cowmissed';
      word = kind === 'cowslap';
      if (kind === 'missed') line = pick(MISSED[Math.min(MISSED.length, Math.max(1, count)) - 1]);
      else if (kind === 'shoved') line = pick(SHOVED);
      else if (kind === 'whiffed') line = pick(WHIFFED);
      else if (kind === 'bowled') line = pick(BOWLED);
      else if (kind === 'won') line = 'FINALLY! SOME GOOD FOOD!';
      else if (kind === 'strike') line = pick(STRIKE);
      else if (kind === 'lost') line = 'DONKEY!!!';
      else if (kind === 'cowmissed') line = COW_IN;
      else if (kind === 'cowstays') line = COW_STAYS;
      else if (kind === 'course') line = COURSE[Math.min(COURSE.length - 1, count)];
      else if (kind === 'cowdrop') { line = 'WHO ORDERED THE COW?!'; speech = pick(SPEECHES).split(' '); }
      else if (kind === 'cowslap') line = speech[Math.min(speech.length - 1, Math.max(0, count))] ?? 'RAW!';
      else line = pick(SLAPPED[kind]);
      before = line;
      age = 0;
      span = bad || kind === 'won' || kind === 'cowstays' ? 1.7 : kind === 'course' || kind === 'cowdrop' ? 1.5 : 1.05;
      tilt = (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.03);
      return line;
    },
    pop(text, x, y, color, small = false) {
      if (small && pops.length > 3) return;
      if (pops.length > 6) pops.shift();
      pops.push({ text, x, y, age: 0, color, small, lift: 0 });
    },
    clear() {
      pops.length = 0;
      age = 9;
      pen?.clearRect(0, 0, kit.hud.canvas.width, kit.hud.canvas.height);
    },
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

      // The shout has first call on the room, so it is measured before anything is drawn. On an upright phone it
      // goes over his head; in a wide view on the wall beside him, on the side with more of it. Never on his face.
      const head: Box = { left: face.left * layout.width, right: face.right * layout.width, top: face.top * layout.height, bottom: face.bottom * layout.height };
      const taken: Box[] = [head];
      let shouting: { rows: string[]; big: number; x: number; y: number; slam: number } | null = null;
      if (age < span) {
        let boxLeft = left;
        let boxRight = right;
        let boxBottom = top + Math.max(60, head.top - top - 6);
        if (layout.shape !== 'upright') {
          if (age <= dt) onLeft = head.left - left > right - head.right;
          if (onLeft) boxRight = head.left - 8; else boxLeft = head.right + 8;
          boxBottom = top + tall * (layout.shape === 'short' ? 0.8 : 0.5);
        }
        // An upright phone has so little room that he uses nearly all of it from the start.
        const loud = word ? 1 : ((layout.shape === 'upright' ? 0.9 : 0.72) + rage * 0.2) * (bad ? 1.08 : 1);
        const roomWide = Math.max(60, boxRight - boxLeft);
        const roomTall = Math.max(40, boxBottom - top);
        // The tilt and the outline need a little of the room.
        const { rows, size: fits } = rowsFor(pen, line, roomWide * 0.86, roomTall * 0.84);
        const big = Math.min(word || bad ? 210 : 160, fits) * Math.min(1, loud);
        const x = (boxLeft + boxRight) / 2;
        const y = (top + boxBottom) / 2;
        pen.font = `900 ${big}px ${FACE}`;
        const halfWide = Math.max(...rows.map((text) => pen.measureText(text).width)) / 2 + big * 0.1;
        const halfTall = (rows.length * big * 1.04) / 2;
        const lean = Math.abs(tilt);
        // It lands oversized, but never by more than the room there is, and it holds the space it lands in.
        const wideNow = halfWide + halfTall * lean;
        const tallNow = halfTall + halfWide * lean;
        const most = Math.min((x - left) / wideNow, (right - x) / wideNow, (y - top) / tallNow, (bottom - y) / tallNow);
        const slam = age < 0.09 && !kit.reducedMotion ? Math.max(1, Math.min(most, 1 + (0.09 - age) * 4)) : 1;
        const reachWide = wideNow * slam;
        const reachTall = tallNow * slam;
        taken.push({ left: x - reachWide, right: x + reachWide, top: y - reachTall, bottom: y + reachTall });
        shouting = { rows, big, x, y, slam };
      }

      /** The nearest free row to where a word wants to be, or null if there is none. */
      const settle = (half: number, size: number, x: number, y: number): number | null => {
        for (const step of TRIES) {
          const at = y + step * size * 1.12;
          const box: Box = { left: x - half, right: x + half, top: at - size * 0.56, bottom: at + size * 0.56 };
          if (box.top < top || box.bottom > bottom || taken.some((other) => touches(box, other))) continue;
          taken.push(box);
          return at;
        }
        return null;
      };

      if (hint) {
        const size = Math.max(17, Math.min(30, wide * 0.055));
        pen.font = `900 ${size}px ${FACE}`;
        const half = pen.measureText(hint.text).width / 2 + size * 0.4;
        const x = Math.min(right - half, Math.max(left + half, hint.x * layout.width));
        const y = settle(half, size, x, Math.min(bottom - size, Math.max(top + size, hint.y * layout.height)));
        if (y !== null) letters(pen, hint.text, x, y, size, '#ffe04a');
      }
      // The newest stands nearest to where it happened, and what a slap earned comes before the noises.
      for (const small of [false, true]) {
        const size = Math.max(small ? 15 : 18, Math.min(small ? 25 : 34, wide * (small ? 0.045 : 0.06)));
        const life = small ? 0.7 : 0.9;
        for (let i = pops.length - 1; i >= 0; i -= 1) {
          const pop = pops[i];
          if (pop.small !== small) continue;
          pop.age += dt;
          if (pop.age > life) { pops.splice(i, 1); continue; }
          pen.font = `900 ${size}px ${FACE}`;
          // Each one lands oversized and settles.
          const grow = kit.reducedMotion ? 1 : 1 + Math.max(0, 0.1 - pop.age) * 5;
          const half = Math.min(wide / 2, (pen.measureText(pop.text).width / 2 + size * 0.2) * grow);
          const x = Math.min(right - half, Math.max(left + half, pop.x * layout.width));
          const wish = Math.min(bottom - size, Math.max(top + size, pop.y * layout.height - pop.age * 60 + pop.lift));
          const y = settle(half, size * grow, x, wish);
          if (y === null) continue;
          pop.lift += y - wish;
          pen.globalAlpha = Math.min(1, (life - pop.age) * 9);
          letters(pen, pop.text, x, y, size * grow, pop.color);
        }
      }
      pen.globalAlpha = 1;
      if (shouting) {
        // Slammed in and shaken, bigger with his temper.
        const { rows, big, slam } = shouting;
        const rattle = kit.reducedMotion ? 0 : (bad ? 5 : 2) * (0.4 + rage) * Math.max(0, 1 - age / span);
        pen.globalAlpha = Math.min(1, (span - age) * 7);
        pen.translate(shouting.x + Math.sin(clock * 71) * rattle, shouting.y + Math.cos(clock * 59) * rattle);
        pen.rotate(tilt);
        pen.scale(slam, slam);
        rows.forEach((text, i) => letters(pen, text, 0, (i - (rows.length - 1) / 2) * big * 1.04, big, bad ? '#ff3b24' : word ? '#ffe04a' : rage > 0.5 ? '#ffb02e' : '#ffffff'));
      }
      pen.restore();
    },
  };
}
