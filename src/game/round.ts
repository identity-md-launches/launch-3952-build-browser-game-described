// The round itself: dishes slide down the pass, Gordon moves and slaps, three
// through and it is over. Plain numbers only, so it can be read, tested and
// tuned without a picture. index.ts turns what happens here into a show.
import {
  arrivalGap, BOWL_POINTS, CHEF_Z, CLOSE_POINTS, CLOSE_Z, COMBO_STEP, dishSpeed, EDGE, END_Z, LANES, LOOK_SPEED, MAX_MISSES,
  MAX_MULTIPLIER, MOVE_SPEED, pickKind, REACH, ROUND_SECONDS, serveGap, SLAP_COOLDOWN, SLAP_POINTS, SPAWN_Z, WHIFF_COOLDOWN, ZONE_Z,
  type DishKind,
} from './rules';

export type PlateState = 'coming' | 'flung' | 'escaped';

export interface Plate {
  id: number;
  kind: DishKind;
  state: PlateState;
  lane: number;
  x: number;
  /** Height above the pass. */
  y: number;
  z: number;
  speed: number;
  /** Backward speed left from a slap that did not finish it. */
  push: number;
  /** Slaps it still takes. */
  tough: number;
  /** Where along the pass a fish changes lane, and to which. */
  hopAt: number;
  hopTo: number;
  /** 0 to 1 through the hop, or -1 when it is not hopping. */
  hop: number;
  hopFrom: number;
  /** Seconds since it last changed state. */
  age: number;
}

export interface RoundEvents {
  served(plate: Plate): void;
  /** done: it is on its way back. Not done: it was only shoved up the pass. */
  slapped(plate: Plate, done: boolean, close: boolean, points: number): void;
  whiffed(): void;
  /** Hit by a dish flying back. */
  bowled(plate: Plate, points: number): void;
  hopped(plate: Plate): void;
  /** Back with the chefs, on somebody's head. */
  landed(plate: Plate): void;
  escaped(plate: Plate, misses: number): void;
}

export interface Round {
  readonly plates: Plate[];
  time: number;
  score: number;
  combo: number;
  bestCombo: number;
  misses: number;
  returned: number;
  bowls: number;
  /** Where Gordon stands across the pass. */
  x: number;
  over: boolean;
  won: boolean;
  multiplier(): number;
  /** The dish a slap would hit right now, if any. */
  target(): Plate | null;
  step(dt: number, moveX: number, lookX: number, slap: boolean): void;
  reset(): void;
}

const FLY_SPEED = 13;

export function createRound(events: RoundEvents): Round {
  let nextId = 1;
  let served = 0;
  let serveIn = 0;
  let cooldown = 0;
  let queued = 0;
  let restless = 0;
  let lastLane = 1;

  const eta = (plate: Plate): number => (plate.z - END_Z) / plate.speed + plate.push * 0.12;

  const serve = (round: Round): boolean => {
    const through = round.time / ROUND_SECONDS;
    const kind = pickKind(served, through);
    let lane = served === 0 ? 1 : Math.floor(Math.random() * LANES.length);
    // The second dish is always beside the first, so moving is learned at once.
    if (served === 1) lane = Math.random() < 0.5 ? 0 : 2;
    if (served > 1 && lane === lastLane && Math.random() < 0.5) lane = (lane + 1) % LANES.length;
    const speed = dishSpeed(kind, through);
    const arrival = (SPAWN_Z - END_Z) / speed;
    const gap = arrivalGap(through);
    for (const other of round.plates) {
      if (other.state === 'coming' && Math.abs(eta(other) - arrival) < gap) return false;
    }
    let hopTo = lane;
    if (kind === 'fish') hopTo = lane === 1 ? (Math.random() < 0.5 ? 0 : 2) : 1;
    const plate: Plate = {
      id: nextId, kind, state: 'coming', lane, x: LANES[lane], y: 0, z: SPAWN_Z, speed, push: 0,
      tough: kind === 'steak' ? 2 : 1, hopAt: 0.6 + Math.random() * 1.6, hopTo, hop: -1, hopFrom: LANES[lane], age: 0,
    };
    nextId += 1;
    served += 1;
    lastLane = hopTo;
    round.plates.push(plate);
    events.served(plate);
    return true;
  };

  const fling = (plate: Plate): void => {
    plate.state = 'flung';
    plate.age = 0;
    plate.hop = -1;
    // It goes back to the nearest chef, wherever along a hop it was hit.
    let nearest = 0;
    LANES.forEach((lane, i) => { if (Math.abs(lane - plate.x) < Math.abs(LANES[nearest] - plate.x)) nearest = i; });
    plate.lane = nearest;
  };

  const slapNow = (round: Round): void => {
    const plate = round.target();
    if (!plate) {
      cooldown = WHIFF_COOLDOWN;
      round.combo = 0;
      events.whiffed();
      return;
    }
    cooldown = SLAP_COOLDOWN;
    plate.tough -= 1;
    const done = plate.tough <= 0;
    const close = plate.z < CLOSE_Z;
    round.combo += 1;
    round.bestCombo = Math.max(round.bestCombo, round.combo);
    const points = (SLAP_POINTS + (close ? CLOSE_POINTS : 0)) * round.multiplier();
    round.score += points;
    if (done) {
      round.returned += 1;
      fling(plate);
    } else {
      plate.push = 9;
    }
    events.slapped(plate, done, close, points);
  };

  const advance = (round: Round, plate: Plate, dt: number): void => {
    plate.age += dt;
    if (plate.state === 'flung') {
      plate.z += FLY_SPEED * dt;
      plate.y = Math.sin(Math.min(1, plate.age / 0.5) * Math.PI) * 0.75 + 0.1;
      plate.x += (LANES[plate.lane] - plate.x) * Math.min(1, dt * 8);
      for (const other of round.plates) {
        if (other.state !== 'coming' || Math.abs(other.x - plate.x) > 0.7 || Math.abs(other.z - plate.z) > 0.55) continue;
        const points = BOWL_POINTS * round.multiplier();
        round.score += points;
        round.returned += 1;
        round.bowls += 1;
        fling(other);
        events.bowled(other, points);
      }
      return;
    }
    if (plate.state === 'escaped') return;
    plate.push = Math.max(0, plate.push - dt * 22);
    plate.z = Math.min(SPAWN_Z, plate.z + (plate.push - (plate.push > 0 ? 0 : plate.speed)) * dt);
    if (plate.hop < 0 && plate.lane !== plate.hopTo && plate.z < plate.hopAt) {
      plate.hop = 0;
      plate.hopFrom = plate.x;
      plate.lane = plate.hopTo;
      events.hopped(plate);
    }
    if (plate.hop >= 0) {
      plate.hop = Math.min(1, plate.hop + dt / 0.36);
      const ease = plate.hop * plate.hop * (3 - 2 * plate.hop);
      plate.x = plate.hopFrom + (LANES[plate.lane] - plate.hopFrom) * ease;
      plate.y = Math.sin(plate.hop * Math.PI) * 0.8;
      if (plate.hop >= 1) { plate.hop = -1; plate.y = 0; plate.x = LANES[plate.lane]; }
    }
    if (plate.z <= END_Z) {
      plate.state = 'escaped';
      plate.age = 0;
      round.misses += 1;
      round.combo = 0;
      events.escaped(plate, round.misses);
    }
  };

  const round: Round = {
    plates: [],
    time: 0, score: 0, combo: 0, bestCombo: 0, misses: 0, returned: 0, bowls: 0, x: 0, over: false, won: false,
    multiplier: () => Math.min(MAX_MULTIPLIER, 1 + Math.floor(round.combo / COMBO_STEP)),
    target() {
      let best: Plate | null = null;
      for (const plate of round.plates) {
        if (plate.state !== 'coming' || plate.push > 0 || plate.z > ZONE_Z || Math.abs(plate.x - round.x) > REACH) continue;
        if (!best || plate.z < best.z) best = plate;
      }
      return best;
    },
    step(dt, moveX, lookX, slap) {
      if (!round.over) {
        round.time += dt;
        round.x += moveX * MOVE_SPEED * dt + lookX * LOOK_SPEED;
        round.x = Math.min(EDGE, Math.max(-EDGE, round.x));
        // Left alone he settles square on to the nearest lane.
        restless = moveX !== 0 || lookX !== 0 ? 0.15 : restless - dt;
        if (restless <= 0) {
          let near = LANES[0];
          for (const lane of LANES) if (Math.abs(lane - round.x) < Math.abs(near - round.x)) near = lane;
          round.x += (near - round.x) * Math.min(1, dt * 9);
        }
        // A press during the last slap is kept for a moment instead of being lost.
        cooldown -= dt;
        queued = slap ? 0.12 : queued - dt;
        if (queued > 0 && cooldown <= 0) { queued = 0; slapNow(round); }
        serveIn -= dt;
        if (serveIn <= 0) serveIn = serve(round) ? serveGap(round.time / ROUND_SECONDS) : 0.08;
      }
      for (const plate of round.plates) {
        if (!round.over || plate.state !== 'coming') advance(round, plate, dt);
      }
      for (let i = round.plates.length - 1; i >= 0; i -= 1) {
        const plate = round.plates[i];
        if (plate.state === 'flung' && plate.z >= CHEF_Z) { round.plates.splice(i, 1); events.landed(plate); }
        else if (plate.state === 'escaped' && plate.age > 0.9) round.plates.splice(i, 1);
      }
      if (round.over) return;
      if (round.misses >= MAX_MISSES) round.over = true;
      else if (round.time >= ROUND_SECONDS) { round.over = true; round.won = true; }
    },
    reset() {
      round.plates.length = 0;
      round.time = 0; round.score = 0; round.combo = 0; round.bestCombo = 0; round.misses = 0; round.returned = 0; round.bowls = 0;
      round.x = 0; round.over = false; round.won = false;
      served = 0; serveIn = 0.25; cooldown = 0; queued = 0; restless = 0; lastLane = 1;
    },
  };
  round.reset();
  return round;
}
