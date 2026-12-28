// The numbers of a round and the ranks it can earn. Nothing here draws or makes sound.

export type DishKind = 'chicken' | 'fish' | 'steak' | 'flock' | 'shark' | 'cow';

/** Lane centres across the pass. */
export const LANES: number[] = [-1.35, 0, 1.35];

/** The pass runs from the chefs (+z, near the camera) to Gordon (-z). */
export const PASS_TOP = 1;
export const SPAWN_Z = 3.7;
export const ZONE_Z = -0.7;
export const CLOSE_Z = -2.1;
export const END_Z = -3;
export const CHEF_Z = 4.1;

export const ROUND_SECONDS = 45;
export const MAX_MISSES = 3;

export const MOVE_SPEED = 10;
export const LOOK_SPEED = 5;
export const REACH = 0.82;
export const EDGE = 1.6;
export const SLAP_COOLDOWN = 0.16;
export const WHIFF_COOLDOWN = 0.36;

export const SLAP_POINTS = 100;
export const CLOSE_POINTS = 50;
export const BOWL_POINTS = 150;
export const COMBO_STEP = 6;
export const MAX_MULTIPLIER = 4;
/** What one slap on each kind is worth. The sillier the dish, the more. */
export const WORTH: Record<DishKind, number> = { chicken: 100, fish: 100, steak: 100, flock: 200, shark: 200, cow: 200 };
/** Slaps each kind takes before it goes back. */
export const TOUGH: Record<DishKind, number> = { chicken: 1, fish: 1, steak: 2, flock: 1, shark: 1, cow: 2 };

/** When each course starts, in seconds. It is one mechanic all the way: the food only gets sillier. */
export const COURSES: number[] = [0, 12, 24];
/** Nothing new is served after this, so that the pass is empty when the last order lands on it. */
export const LAST_SERVE = 34.2;
export const RUMBLE_AT = 35.6;
/** The last order: one entire cow, as wide as the pass. Early enough that two slaps a second send her back before the bell. */
export const COW_AT = 37.4;
export const COW_FALL = 0.55;
export const COW_Z = -0.95;
export const COW_SPEED = 0.62;
export const COW_SHOVE = 0.3;
/** Slower than a plate, so that every slap gets its word heard. */
export const COW_COOLDOWN = 0.27;
/** Once she is dealt with, the pass fills up again until the bell: how long after, and the last moment worth starting. */
export const SECONDS_AFTER = 0.9;
export const SECONDS_BY = 42.5;
/** The last dish that can still reach his hands before the bell leaves now. */
export const SECONDS_LAST_SERVE = 43.9;
/** One word of the last speech for every slap. */
export const COW_SLAPS = 11;
export const COW_POINTS = 2000;
/** For each plate he could still have missed at the end. */
export const SPARE_POINTS = 1000;

/** Which course is out, 0 to 2, or 3 once the cow is due. */
export function courseAt(time: number): number {
  if (time >= RUMBLE_AT) return 3;
  let now = 0;
  COURSES.forEach((from, i) => { if (time >= from) now = i; });
  return now;
}

const mix = (a: number, b: number, t: number): number => a + (b - a) * Math.min(1, Math.max(0, t));

/** How fast a dish slides, by how far through the round it is (0 to 1). The first few are slow enough to read. */
export function dishSpeed(kind: DishKind, through: number): number {
  const warm = 0.66 + 0.34 * Math.min(1, through / 0.16);
  if (kind === 'steak' || kind === 'cow') return mix(2.2, 3.4, through) * warm;
  if (kind === 'fish' || kind === 'shark') return mix(2.5, 4.1, through) * warm;
  return mix(2.5, 4.9, through) * warm;
}

/** How big the food on the plate is. It outgrows the plate long before the end. */
export function dishSize(through: number): number {
  return mix(1, 1.5, through * 1.25);
}

/** Seconds between one dish leaving the chefs and the next. */
export function serveGap(through: number): number {
  return mix(1.7, 0.62, through * 1.25);
}

/** The least time between two dishes reaching Gordon, so that every one of them can be reached. */
export function arrivalGap(through: number): number {
  return mix(0.75, 0.38, through);
}

/** How many of the same dish come nose to tail in one lane. One slap sends the whole queue back. */
export function queueLength(kind: DishKind, course: number): number {
  if (kind !== 'chicken' && kind !== 'flock') return 1;
  const roll = Math.random();
  if (course === 1) return roll < 0.4 ? 2 : 1;
  if (course === 2) return roll < 0.35 ? 3 : roll < 0.6 ? 2 : 1;
  return 1;
}

/** servedNow counts the dishes of this course, so that each course opens with what is new in it. */
export function pickKind(servedNow: number, course: number): DishKind {
  const roll = Math.random();
  if (course === 0) {
    if (servedNow < 3) return 'chicken';
    if (servedNow === 3) return 'fish';
    if (servedNow === 5) return 'steak';
    return roll < 0.2 ? 'steak' : roll < 0.55 ? 'fish' : 'chicken';
  }
  if (course === 1) {
    if (servedNow === 0) return 'shark';
    if (servedNow === 2) return 'flock';
    return roll < 0.18 ? 'steak' : roll < 0.4 ? 'shark' : roll < 0.52 ? 'fish' : roll < 0.76 ? 'flock' : 'chicken';
  }
  if (servedNow === 0) return 'cow';
  if (servedNow === 1) return 'flock';
  return roll < 0.26 ? 'cow' : roll < 0.5 ? 'shark' : roll < 0.84 ? 'flock' : 'chicken';
}

export interface Rank { name: string; from: number; verdict: string }

/** From the bottom of the kitchen to the top. Only the score decides, so a better score is never a worse rank. */
export const RANKS: Rank[] = [
  { name: 'Donkey', from: 0, verdict: 'The dining room is full of livestock.' },
  { name: 'Idiot Sandwich', from: 600, verdict: 'Two slices of bread and you in the middle.' },
  { name: 'Assistant to the Potato', from: 2500, verdict: 'The potato has asked for someone else.' },
  { name: 'Microwave Operator', from: 7000, verdict: 'You may press Start. Do not press anything else.' },
  { name: 'Livestock Negotiator', from: 14000, verdict: 'He only called you a donkey twice.' },
  { name: 'Sous Chef, Barely', from: 22000, verdict: 'He nodded. Grown chefs wept.' },
  { name: 'Head Chef', from: 33000, verdict: 'He tasted it. He smiled. Nobody will believe you.' },
];

export function rankFor(score: number): Rank {
  let best = RANKS[0];
  for (const rank of RANKS) if (score >= rank.from) best = rank;
  return best;
}
