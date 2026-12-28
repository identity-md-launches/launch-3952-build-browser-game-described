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
const BOWLED: string[] = ['TWO FOR ONE!', 'TAKE THAT ONE TOO!', 'ALL OF IT! RAW!'];
const STRIKE: string[] = ['ALL OF THEM! OUT!', 'STRIKE!!!', 'THE WHOLE FARM! OUT!'];
const COURSE: string[] = ['SEND IT BACK!', "THEY'RE GETTING BIGGER!", "IT'S A WHOLE FARM!", 'WHAT IS THAT NOISE?!'];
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

export type Shout = DishKind | 'shoved' | 'bowled' | 'strike' | 'missed' | 'lost' | 'cowmissed' | 'won' | 'course' | 'cowdrop' | 'cowslap';

/** Where his head is in the view, 0 to 1 across and down. */
export interface Face { left: number; right: number; top: number }

interface Pop { text: string; x: number; y: number; age: number; color: string; /** How far it has been moved up to stand clear of the others. */ lift: number }

export interface Captions {
  /** Returns what was shouted, so the voice can say as many syllables. count: which miss, course or slap this is. */
  shout(kind: Shout, count: number): string;
  /** A small number or word at a place in the view, 0 to 1 across and down. */
  pop(text: string, x: number, y: number, color: string): void;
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
      else if (kind === 'bowled') line = pick(BOWLED);
      else if (kind === 'won') line = 'FINALLY! SOME GOOD FOOD!';
      else if (kind === 'strike') line = pick(STRIKE);
      else if (kind === 'lost') line = 'DONKEY!!!';
      else if (kind === 'cowmissed') line = COW_IN;
      else if (kind === 'course') line = COURSE[Math.min(COURSE.length - 1, count)];
      else if (kind === 'cowdrop') { line = 'WHO ORDERED THE COW?!'; speech = pick(SPEECHES).split(' '); }
      else if (kind === 'cowslap') line = speech[Math.min(speech.length - 1, Math.max(0, count))] ?? 'RAW!';
      else line = pick(SLAPPED[kind]);
      before = line;
      age = 0;
      span = bad || kind === 'won' ? 1.7 : kind === 'course' || kind === 'cowdrop' ? 1.5 : 1.05;
      tilt = (Math.random() < 0.5 ? -1 : 1) * (0.03 + Math.random() * 0.03);
      return line;
    },
    pop(text, x, y, color) {
      if (pops.length > 6) pops.shift();
      pops.push({ text, x, y, age: 0, color, lift: 0 });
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

      if (hint) {
        const size = Math.max(17, Math.min(30, wide * 0.055));
        pen.font = `900 ${size}px ${FACE}`;
        const half = pen.measureText(hint.text).width / 2 + size * 0.4;
        const x = Math.min(right - half, Math.max(left + half, hint.x * layout.width));
        const y = Math.min(bottom - size, Math.max(top + size, hint.y * layout.height));
        letters(pen, hint.text, x, y, size, '#ffe04a');
      }
      const size = Math.max(18, Math.min(34, wide * 0.06));
      const placed: Array<{ x: number; y: number; half: number }> = [];
      for (let i = pops.length - 1; i >= 0; i -= 1) {
        const pop = pops[i];
        pop.age += dt;
        if (pop.age > 0.9) { pops.splice(i, 1); continue; }
        pen.font = `900 ${size}px ${FACE}`;
        const half = pen.measureText(pop.text).width / 2 + size * 0.2;
        const x = Math.min(right - half, Math.max(left + half, pop.x * layout.width));
        const y = Math.min(bottom - size, Math.max(top + size, pop.y * layout.height - pop.age * 60 - pop.lift));
        // The newest stands where it happened. Older ones it would cover move up out of its way.
        const hit = placed.find((other) => Math.abs(other.x - x) < other.half + half && Math.abs(other.y - y) < size * 1.1);
        if (hit) pop.lift += Math.max(0, y - hit.y + size * 1.12);
        placed.push({ x, y: hit ? Math.min(y, hit.y - size * 1.12) : y, half });
        const own = placed[placed.length - 1];
        if (own.y < top + size * 0.6) continue;
        // Each one lands oversized and settles.
        const grow = kit.reducedMotion ? 1 : 1 + Math.max(0, 0.1 - pop.age) * 5;
        pen.globalAlpha = Math.min(1, (0.9 - pop.age) * 4);
        letters(pen, pop.text, own.x, own.y, size * grow, pop.color);
      }
      pen.globalAlpha = 1;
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
        // An upright phone has so little room that he uses nearly all of it from the start.
        const loud = word ? 1 : ((layout.shape === 'upright' ? 0.9 : 0.72) + rage * 0.2) * (bad ? 1.08 : 1);
        const roomWide = Math.max(60, boxRight - boxLeft);
        const roomTall = Math.max(40, boxBottom - top);
        // The tilt and the outline need a little of the room.
        const { rows, size: fits } = rowsFor(pen, line, roomWide * 0.86, roomTall * 0.84);
        const big = Math.min(word || bad ? 210 : 160, fits) * Math.min(1, loud);
        const slam = age < 0.09 && !kit.reducedMotion ? 1 + (0.09 - age) * 4 : 1;
        const rattle = kit.reducedMotion ? 0 : (bad ? 5 : 2) * (0.4 + rage) * Math.max(0, 1 - age / span);
        const x = (boxLeft + boxRight) / 2 + Math.sin(clock * 71) * rattle;
        const y = (top + boxBottom) / 2 + Math.cos(clock * 59) * rattle;
        pen.globalAlpha = Math.min(1, (span - age) * 7);
        pen.translate(x, y);
        pen.rotate(tilt);
        pen.scale(slam, slam);
        rows.forEach((text, i) => letters(pen, text, 0, (i - (rows.length - 1) / 2) * big * 1.04, big, bad ? '#ff3b24' : word ? '#ffe04a' : rage > 0.5 ? '#ffb02e' : '#ffffff'));
      }
      pen.restore();
    },
  };
}
