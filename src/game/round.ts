// The round itself: dishes slide down the pass, Gordon moves and slaps, three
// through or 45 seconds and it is over. Plain numbers only, so it can be read, tested and
// tuned without a picture. index.ts turns what happens here into a show.
import {
  arrivalGap, BOWL_POINTS, CHEF_Z, CLOSE_POINTS, CLOSE_Z, COMBO_STEP, courseAt, COW_AT, COW_COOLDOWN, COW_FALL, COW_POINTS, COW_SHOVE,
  COW_SLAPS, COW_SPEED, COW_Z, dishSize, dishSpeed, EDGE, END_Z, LANES, LAST_SERVE, LOOK_SPEED, MAX_MISSES, MAX_MULTIPLIER, MOVE_SPEED,
  pickKind, queueLength, REACH, ROUND_SECONDS, SECONDS_AFTER, SECONDS_BY, SECONDS_LAST_SERVE, serveGap, SLAP_COOLDOWN, SPARE_POINTS, SPAWN_Z, TOUGH, WHIFF_COOLDOWN, WORTH, ZONE_Z,
  type DishKind,
} from './rules';

export type PlateState = 'coming' | 'flung' | 'escaped';

export interface Plate {
  id: number;
  kind: DishKind;
  /** The last order: a cow across all three lanes. */
  giant: boolean;
  /** How big the food is, 1 at the start of the round. */
  size: number;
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
  /** Lane changes it still has in it. A shark has two. */
  hops: number;
  /** Every dish sent back by the same slap counts up the same tally. */
  volley: { hits: number };
  /** Seconds since it last changed state. */
  age: number;
}

export interface RoundEvents {
  served(plate: Plate): void;
  /** done: it is on its way back. Not done: it was only shoved up the pass. */
  slapped(plate: Plate, done: boolean, close: boolean, points: number): void;
  whiffed(): void;
  /** Hit by a dish flying back. hits: how many that one slap has sent back so far. */
  bowled(plate: Plate, points: number, hits: number): void;
  hopped(plate: Plate): void;
  /** Back with the chefs, on somebody's head. */
  landed(plate: Plate): void;
  escaped(plate: Plate, misses: number): void;
  /** A new course: 1, 2, 3 for the rumble before the cow, or 4 for what follows her. */
  course(now: number): void;
  /** The cow has come down on the pass. */
  dropped(plate: Plate): void;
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
  /** Seconds of screaming left, while the food cowers and nothing new is served. */
  rant: number;
  /** What became of the cow: not met, on the pass, sent back or let through. */
  cow: 'unmet' | 'here' | 'sent' | 'through';
  /** Where Gordon stands across the pass. */
  x: number;
  over: boolean;
  won: boolean;
  multiplier(): number;
  /** The dish a slap would hit right now, if any. */
  target(): Plate | null;
  /** The next dish to deal with, in reach or not. */
  next(): Plate | null;
  /** pace: how fast things move, below 1 while a slap holds the picture. The clock and his feet do not slow down with it. */
  step(dt: number, moveX: number, lookX: number, slap: boolean, pace?: number): void;
  reset(): void;
}

const FLY_SPEED = 13;

export function createRound(events: RoundEvents): Round {
  let nextId = 1;
  let served = 0;
  let servedNow = 0;
  let course = 0;
  let serveIn = 0;
  let cooldown = 0;
  let queued = 0;
  let restless = 0;
  let lastLane = 1;
  /** Seconds since the cow was dealt with. */
  let sinceCow = 0;
  /** The rest of a queue in one lane. */
  let queue: { kind: DishKind; lane: number; speed: number; size: number; left: number; wait: number } = { kind: 'chicken', lane: 0, speed: 1, size: 1, left: 0, wait: 0 };

  const eta = (plate: Plate): number => (plate.z - END_Z) / plate.speed + plate.push * 0.12;

  const put = (round: Round, kind: DishKind, lane: number, speed: number, size: number): Plate => {
    const swims = kind === 'fish' || kind === 'shark';
    const plate: Plate = {
      id: nextId, kind, giant: false, size, state: 'coming', lane, x: LANES[lane], y: 0, z: SPAWN_Z, speed, push: 0, tough: TOUGH[kind],
      hopAt: kind === 'shark' ? 1.7 + Math.random() * 0.7 : 0.6 + Math.random() * 1.6,
      hopTo: swims ? beside(lane) : lane, hop: -1, hopFrom: LANES[lane], hops: kind === 'shark' ? 2 : swims ? 1 : 0, volley: { hits: 0 }, age: 0,
    };
    nextId += 1;
    served += 1;
    servedNow += 1;
    lastLane = plate.hopTo;
    round.plates.push(plate);
    events.served(plate);
    return plate;
  };
  const beside = (lane: number): number => (lane === 1 ? (Math.random() < 0.5 ? 0 : 2) : 1);

  const serve = (round: Round): boolean => {
    const through = round.time / ROUND_SECONDS;
    const kind = pickKind(servedNow, Math.min(course, 2));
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
    const size = dishSize(through);
    put(round, kind, lane, speed, size);
    const more = queueLength(kind, Math.min(course, 2)) - 1;
    if (more > 0) queue = { kind, lane, speed, size, left: more, wait: 1.3 / speed };
    return true;
  };

  /** The last order comes down from the ceiling, tail first. */
  const drop = (round: Round): void => {
    const plate: Plate = {
      id: nextId, kind: 'cow', giant: true, size: 1, state: 'coming', lane: 1, x: 0, y: 7, z: COW_Z, speed: COW_SPEED, push: 0, tough: COW_SLAPS,
      hopAt: 0, hopTo: 1, hop: -1, hopFrom: 0, hops: 0, volley: { hits: 0 }, age: 0,
    };
    nextId += 1;
    round.cow = 'here';
    round.plates.push(plate);
  };

  const fling = (plate: Plate, volley: { hits: number }): void => {
    plate.volley = volley;
    volley.hits += 1;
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
    cooldown = plate.giant ? COW_COOLDOWN : SLAP_COOLDOWN;
    plate.tough -= 1;
    const done = plate.tough <= 0;
    const close = !plate.giant && plate.z < CLOSE_Z;
    round.combo += 1;
    round.bestCombo = Math.max(round.bestCombo, round.combo);
    const points = (WORTH[plate.kind] + (close ? CLOSE_POINTS : 0)) * round.multiplier() + (plate.giant && done ? COW_POINTS : 0);
    round.score += points;
    if (done) {
      round.returned += 1;
      fling(plate, { hits: 0 });
      if (plate.giant) round.cow = 'sent';
    } else if (plate.giant) {
      plate.z = Math.min(COW_Z + 0.2, plate.z + COW_SHOVE);
      plate.push = 1;
    } else {
      plate.push = 9;
    }
    events.slapped(plate, done, close, points);
  };

  const advance = (round: Round, plate: Plate, dt: number): void => {
    plate.age += dt;
    if (plate.giant) { advanceCow(round, plate, dt); return; }
    if (plate.state === 'flung') {
      plate.z += FLY_SPEED * dt;
      plate.y = Math.sin(Math.min(1, plate.age / 0.5) * Math.PI) * 0.75 + 0.1;
      plate.x += (LANES[plate.lane] - plate.x) * Math.min(1, dt * 8);
      // After the bell what is in the air still flies, but it earns nothing.
      if (round.over) return;
      for (const other of round.plates) {
        if (other.state !== 'coming' || other.giant || Math.abs(other.x - plate.x) > 0.7 || Math.abs(other.z - plate.z) > 0.55) continue;
        const points = (BOWL_POINTS + WORTH[other.kind] * plate.volley.hits) * round.multiplier();
        round.score += points;
        round.returned += 1;
        round.bowls += 1;
        fling(other, plate.volley);
        events.bowled(other, points, plate.volley.hits);
      }
      return;
    }
    if (plate.state === 'escaped') return;
    plate.push = Math.max(0, plate.push - dt * 22);
    plate.z = Math.min(SPAWN_Z, plate.z + (plate.push - (plate.push > 0 || round.rant > 0 ? 0 : plate.speed)) * dt);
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
      if (plate.hop >= 1) {
        plate.hop = -1; plate.y = 0; plate.x = LANES[plate.lane];
        plate.hops -= 1;
        if (plate.hops > 0) { plate.hopTo = beside(plate.lane); plate.hopAt = Math.min(plate.z - 0.3, 0.7); }
      }
    }
    if (plate.z <= END_Z) letThrough(round, plate);
  };

  const letThrough = (round: Round, plate: Plate): void => {
    plate.state = 'escaped';
    plate.age = 0;
    round.misses += 1;
    round.combo = 0;
    if (plate.giant) round.cow = 'through';
    // He screams so hard that everything on the pass slides back up it and cowers. All of it by the same
    // distance, so that the dishes still arrive one after another.
    round.rant = 1.3 + round.misses * 0.4;
    queue.left = 0;
    let room = 2.8;
    for (const other of round.plates) if (other.state === 'coming' && !other.giant) room = Math.min(room, SPAWN_Z - other.z);
    for (const other of round.plates) if (other.state === 'coming' && !other.giant) other.push = Math.sqrt(44 * Math.max(0, room));
    events.escaped(plate, round.misses);
  };

  const advanceCow = (round: Round, plate: Plate, dt: number): void => {
    if (plate.state !== 'coming') return;
    if (plate.y > 0) {
      const fall = Math.min(1, plate.age / COW_FALL);
      plate.y = 7 * (1 - fall * fall);
      if (fall >= 1) {
        plate.y = 0;
        plate.age = 0;
        // Whatever was still on the pass is thrown off it by her landing.
        for (const other of round.plates) if (other.state === 'coming' && !other.giant) fling(other, { hits: 0 });
        queue.left = 0;
        events.dropped(plate);
      }
      return;
    }
    plate.push = Math.max(0, plate.push - dt * 7);
    // She looks at everybody first. Then she starts to back up.
    if (plate.age > 0.5) plate.z -= plate.speed * dt;
    if (plate.z <= END_Z) letThrough(round, plate);
  };

  /** 45 seconds are up: whoever let fewer than three through has made it, whatever is still on the pass. */
  const bell = (round: Round): void => {
    round.over = true;
    round.won = true;
    round.score += (MAX_MISSES - round.misses) * SPARE_POINTS;
  };

  const round: Round = {
    plates: [],
    time: 0, score: 0, combo: 0, bestCombo: 0, misses: 0, returned: 0, bowls: 0, rant: 0, cow: 'unmet', x: 0, over: false, won: false,
    multiplier: () => Math.min(MAX_MULTIPLIER, 1 + Math.floor(round.combo / COMBO_STEP)),
    target() {
      let best: Plate | null = null;
      for (const plate of round.plates) {
        if (plate.giant && plate.state === 'coming' && plate.y <= 0) return plate;
        if (plate.state !== 'coming' || plate.giant || plate.push > 0 || plate.z > ZONE_Z || Math.abs(plate.x - round.x) > REACH) continue;
        if (!best || plate.z < best.z) best = plate;
      }
      return best;
    },
    next() {
      let best: Plate | null = null;
      for (const plate of round.plates) if (plate.state === 'coming' && plate.push <= 0 && plate.y < 1.5 && (!best || plate.z < best.z)) best = plate;
      return best;
    },
    step(seconds, moveX, lookX, slap, pace = 1) {
      const dt = seconds * pace;
      if (!round.over) {
        round.time = Math.min(ROUND_SECONDS, round.time + seconds);
        // Before anything else, so that nothing done on the last frame counts.
        if (round.time >= ROUND_SECONDS) bell(round);
      }
      if (!round.over) {
        round.x += moveX * MOVE_SPEED * seconds + lookX * LOOK_SPEED;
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
        round.rant = Math.max(0, round.rant - dt);
        if ((round.cow === 'sent' || round.cow === 'through') && round.rant <= 0) sinceCow += dt;
        const now = course === 4 || (sinceCow > SECONDS_AFTER && round.time < SECONDS_BY) ? 4 : courseAt(round.time);
        if (now !== course) { course = now; servedNow = 0; events.course(now); }
        if (round.time < (course === 4 ? SECONDS_LAST_SERVE : LAST_SERVE) && round.rant <= 0) {
          if (queue.left > 0) {
            queue.wait -= dt;
            if (queue.wait <= 0) { put(round, queue.kind, queue.lane, queue.speed, queue.size); queue.left -= 1; queue.wait += 1.3 / queue.speed; }
          } else {
            serveIn -= dt;
            if (serveIn <= 0) serveIn = serve(round) ? serveGap(round.time / ROUND_SECONDS) : 0.08;
          }
        }
        if (round.cow === 'unmet' && round.time >= COW_AT) drop(round);
      }
      for (const plate of round.plates) {
        if (!round.over || plate.state !== 'coming') advance(round, plate, dt);
      }
      for (let i = round.plates.length - 1; i >= 0; i -= 1) {
        const plate = round.plates[i];
        if (plate.giant) { if (plate.state !== 'coming' && plate.age > 1.6) round.plates.splice(i, 1); }
        else if (plate.state === 'flung' && plate.z >= CHEF_Z) { round.plates.splice(i, 1); events.landed(plate); }
        else if (plate.state === 'escaped' && plate.age > 0.9) round.plates.splice(i, 1);
      }
      if (round.misses >= MAX_MISSES) round.over = true;
    },
    reset() {
      round.plates.length = 0;
      round.time = 0; round.score = 0; round.combo = 0; round.bestCombo = 0; round.misses = 0; round.returned = 0; round.bowls = 0;
      round.x = 0; round.over = false; round.won = false; round.rant = 0; round.cow = 'unmet';
      served = 0; servedNow = 0; course = 0; queue.left = 0; serveIn = 0.25; cooldown = 0; queued = 0; restless = 0; lastLane = 1; sinceCow = 0;
    },
  };
  round.reset();
  return round;
}
