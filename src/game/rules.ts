// The numbers of a round and the ranks it can earn. Nothing here draws or makes sound.

export type DishKind = 'chicken' | 'fish' | 'steak';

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

const mix = (a: number, b: number, t: number): number => a + (b - a) * Math.min(1, Math.max(0, t));

/** How fast a dish slides, by how far through the round it is (0 to 1). */
export function dishSpeed(kind: DishKind, through: number): number {
  if (kind === 'steak') return mix(2.2, 3.4, through);
  if (kind === 'fish') return mix(2.5, 4.1, through);
  return mix(2.5, 4.9, through);
}

/** Seconds between one dish leaving the chefs and the next. */
export function serveGap(through: number): number {
  return mix(1.75, 0.68, through * 1.2);
}

/** The least time between two dishes reaching Gordon, so that every one of them can be reached. */
export function arrivalGap(through: number): number {
  return mix(0.75, 0.4, through);
}

export function pickKind(served: number, through: number): DishKind {
  if (served < 3) return 'chicken';
  if (served === 3) return 'fish';
  if (served === 6) return 'steak';
  const roll = Math.random();
  if (roll < 0.16 + through * 0.1) return 'steak';
  if (roll < 0.5) return 'fish';
  return 'chicken';
}

export interface Rank { name: string; from: number; verdict: string }

/** From the bottom of the kitchen to the top. The last is only given to a cook who lasts the round. */
export const RANKS: Rank[] = [
  { name: 'Donkey', from: 0, verdict: 'The dining room is full of livestock.' },
  { name: 'Idiot Sandwich', from: 600, verdict: 'Two slices of bread and you in the middle.' },
  { name: 'Pot Washer', from: 2000, verdict: 'Stay by the sink. Touch nothing with a pulse.' },
  { name: 'Potato Peeler', from: 4500, verdict: 'Potatoes do not run. Start there.' },
  { name: 'Line Cook', from: 7500, verdict: 'He only called you a donkey twice.' },
  { name: 'Sous Chef', from: 11000, verdict: 'He nodded. Grown chefs wept.' },
  { name: 'Head Chef', from: 14000, verdict: 'He tasted it. He smiled. Nobody will believe you.' },
];

export function rankFor(score: number, won: boolean): Rank {
  let best = RANKS[0];
  const last = RANKS.length - 1;
  RANKS.forEach((rank, i) => { if (score >= rank.from && (won || i < last)) best = rank; });
  return best;
}
