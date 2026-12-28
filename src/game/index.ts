// It's Raw: every dish is still alive. Slap it back before it reaches the
// dining room. Three through and the round is over; last 45 seconds and see
// what rank he gives you. The food gets bigger, faster and sillier in three
// courses, and the last order is an entire cow. It is still only slapping.
//
// This file joins the parts. The rules of the round are in round.ts and
// rules.ts, Gordon in gordon.ts, the food in dishes.ts, the chefs and diners
// in crew.ts, the room in kitchen.ts, the flash of a hit in effects.ts and
// bits.ts, the shouting in captions.ts and audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { createBits } from './bits';
import { createCaptions, type Face, type Shout } from './captions';
import { buildChefs, buildDiners } from './crew';
import { buildDishes } from './dishes';
import { createEffects } from './effects';
import { buildGordon, GORDON_Z } from './gordon';
import { buildKitchen } from './kitchen';
import { createRound, type Plate, type RoundEvents } from './round';
import {
  CHEF_Z, courseAt, COW_SLAPS, COW_Z, LANES, MAX_MISSES, MAX_MULTIPLIER, MOVE_SPEED, PASS_TOP, rankFor, REACH, ROUND_SECONDS, SPARE_POINTS,
  type DishKind,
} from './rules';
import { createView } from './view';

const JUICE: Record<DishKind, number> = { chicken: 0xffd9c8, fish: 0x8fd6f2, steak: 0xd01828, flock: 0xfff0d8, shark: 0xa9c6d6, cow: 0xfff8f0 };
const PARTY: number[] = [0xffe04a, 0xff5a36, 0xffffff, 0x36a05a, 0x2f7fd0];
/** What sending back this many dishes with one slap is called. */
const VOLLEY: string[] = ['', '', 'DOUBLE!', 'TRIPLE!', 'QUADRUPLE!', 'STAMPEDE!'];
/** What the kit's notice line says as each course goes out. */
const MENU: string[] = ['', 'Mains: bigger, some with teeth', 'Dessert: the whole farm', 'Last order: one cow'];
/** Seconds between the last thing that happens and the end screen. */
const LOST_PAUSE = 2.9;
const WON_PAUSE = 2;
/** How long the kitchen shakes before the cow. */
const RUMBLE = 1.9;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const view = createView(kit);
  const kitchen = buildKitchen(kit, scene);
  const gordon = buildGordon(kit);
  scene.add(gordon.group);
  const chefs = buildChefs(kit, scene);
  const diners = buildDiners(kit, scene);
  const dishes = buildDishes(kit, scene);
  const bits = createBits(scene, kit.quality === 'low' ? 70 : 190);
  const effects = createEffects(kit, scene);
  const captions = createCaptions(kit);
  const sound = createSound(kit);

  const spot = new THREE.Vector3();
  const seat = new THREE.Vector3();
  const shown = new Set<number>();
  let clock = 0;
  let quietFor = 0;
  let steamIn = 0;
  let endIn = 0;
  let ended = false;
  let learned = 0;
  let freeze = 0;
  let missesShown = -1;
  let handShown = 1;
  let cheerIn = 0;
  let shaking = 0;

  const rageNow = (): number => Math.min(1, round.misses / MAX_MISSES + (round.over && !round.won ? 0.2 : 0));

  /** count: which miss, course or slap it is about. */
  const shout = (kind: Shout, urgent: boolean, count = 0): void => {
    // A slap every half second would cut him off mid-word, so the small ones wait their turn.
    if (!urgent && quietFor > 0) return;
    const text = captions.shout(kind, count);
    const rage = rageNow();
    sound.shout(text, rage);
    gordon.shout(0.35 + text.length * 0.028, 0.65 + rage * 0.5);
    quietFor = urgent ? 1.1 : 0.85;
  };

  const popFrom = (x: number, y: number, z: number, text: string, color: string): void => {
    const at = view.project(spot.set(x, y, z));
    captions.pop(text, at.x, at.y, color);
  };
  const popAt = (plate: Plate, text: string, color: string): void => popFrom(plate.x, PASS_TOP + 1.1 + plate.y, plate.z, text, color);

  /** Every sixth slap in a row his hands grow, and with them what a slap is worth. */
  const growHands = (): void => {
    const now = round.multiplier();
    if (now > handShown) {
      popFrom(round.x, 2.6, GORDON_Z, now === MAX_MULTIPLIER ? `HUGE HANDS! x${now}` : `BIGGER HANDS! x${now}`, '#ff9d2e');
      sound.ding();
    }
    handShown = now;
  };

  /** The cow takes one slap for every word he has to say about her. */
  const slapCow = (plate: Plate, done: boolean, points: number): void => {
    const count = COW_SLAPS - Math.max(0, plate.tough);
    gordon.slap(round.x, plate.z);
    kitchen.strike(3);
    sound.slap(count, true);
    spot.set(round.x * 0.7, PASS_TOP + 1.2, plate.z);
    effects.pow(spot, done ? 3.2 : 1.4 + count * 0.06);
    bits.burst(spot, JUICE.cow, 14, 5.5, 0.09);
    // Left and right of her by turns, so that his face stays clear.
    popFrom(count % 2 === 0 ? -1.7 : 1.7, PASS_TOP + 0.9, plate.z + 2.2, `+${points}`, '#ffffff');
    view.punch(0.7);
    view.shake(done ? 1 : 0.3 + count * 0.02);
    freeze = kit.reducedMotion ? 0 : done ? 0.16 : 0.03;
    shout('cowslap', true, count - 1);
    if (!done) return;
    sound.boom();
    sound.moan();
    chefs.jump();
    for (const color of PARTY) bits.burst(spot.set(0, PASS_TOP + 1.2, 0), color, kit.quality === 'low' ? 8 : 20, 9, 0.1);
  };

  const events: RoundEvents = {
    served(plate) {
      chefs.serve(plate.lane);
      sound.cry(plate.kind);
    },
    slapped(plate, done, close, points) {
      learned += 1;
      if (plate.giant) { slapCow(plate, done, points); return; }
      gordon.slap(plate.x, plate.z);
      kitchen.strike(plate.lane);
      sound.slap(round.combo, close);
      spot.set(plate.x, PASS_TOP + 0.5, plate.z);
      effects.pow(spot, (close ? 1.25 : 1) * (0.8 + plate.size * 0.2));
      bits.burst(spot, JUICE[plate.kind], close ? 16 : 10, close ? 5.5 : 4.2, 0.075);
      popAt(plate, close ? `CLOSE! +${points}` : `+${points}`, close ? '#ffe04a' : '#ffffff');
      view.shake(close ? 0.5 : 0.36);
      view.punch(0.5);
      freeze = kit.reducedMotion ? 0 : 0.035;
      growHands();
      shout(done ? plate.kind : 'shoved', false);
    },
    whiffed() {
      gordon.slap(round.x, -2);
      sound.whiff();
      handShown = 1;
      // Thin air gets an answer too: a puff, and the noise of it.
      bits.burst(spot.set(round.x, PASS_TOP + 0.2, -2), 0xb9b2a8, 6, 2.4, 0.06);
      popFrom(round.x, PASS_TOP + 0.9, -2, 'SWISH!', '#e6dfd2');
    },
    bowled(plate, points, hits) {
      sound.slap(round.combo + hits * 2, true);
      spot.set(plate.x, PASS_TOP + 0.6, plate.z);
      effects.pow(spot, 0.9 + hits * 0.2);
      bits.burst(spot, JUICE[plate.kind], 14, 5, 0.075);
      popAt(plate, `${VOLLEY[Math.min(VOLLEY.length - 1, hits)]} +${points}`, '#ff9d2e');
      view.shake(0.2);
      if (hits <= 3) shout(hits > 2 ? 'strike' : 'bowled', true);
    },
    hopped(plate) { sound.cry(plate.kind); },
    landed(plate) {
      chefs.bonk(plate.lane);
      sound.splat();
      dishes.release(plate.id);
      bits.burst(spot.set(LANES[plate.lane], 1.8, CHEF_Z + 0.4), JUICE[plate.kind], 14, 4.6, 0.09);
      view.shake(0.16);
    },
    escaped(plate, misses) {
      diners.seat(Math.min(misses, MAX_MISSES) - 1, seat);
      if (plate.giant) sound.moan(); else sound.cry(plate.kind);
      view.shake(0.45 + misses * 0.15);
      handShown = 1;
      effects.scream(spot.set(round.x, 2.7, GORDON_Z + 0.9), 2 + misses);
      // Over the pads, clear of his face and of the shouting.
      popFrom(0, PASS_TOP, -1.4, `RAW PLATE ${misses} OF ${MAX_MISSES}`, '#ff8a70');
      shout(plate.giant && misses < MAX_MISSES ? 'cowmissed' : 'missed', true, misses);
    },
    course(now) {
      sound.ding();
      shout('course', true, now);
      kit.hud.say(MENU[now], 2.6);
      if (now === 3) { sound.rumble(); shaking = RUMBLE; }
    },
    dropped() {
      sound.boom();
      sound.moan();
      chefs.jump();
      effects.thump(spot.set(0, PASS_TOP + 0.05, COW_Z + 1.4));
      bits.burst(spot.set(0, PASS_TOP + 0.3, COW_Z + 1.4), 0xe8e0d4, 30, 7, 0.12);
      view.shake(1);
      shout('cowdrop', true);
    },
  };
  const round = createRound(events);

  /** Draws the dishes where the round says they are. A dish that got through leaps to a diner. */
  const show = (dt: number): void => {
    for (const plate of round.plates) {
      const model = dishes.get(plate);
      model.pose(plate, clock);
      if (plate.giant && plate.state === 'flung') {
        // Straight at the camera, and over it.
        const away = Math.min(1, plate.age / 1.15);
        if (kit.reducedMotion) spot.set(0, 14, 2);
        else spot.copy(view.camera.position).setY(view.camera.position.y + 2.4);
        model.group.position.lerp(spot, away * away);
        model.group.position.y += Math.sin(away * Math.PI) * 1.6;
        model.group.visible = away < 1;
      }
      if (plate.state !== 'escaped') continue;
      const leap = Math.min(1, plate.age / 0.6);
      model.group.position.lerp(seat, leap);
      model.group.position.y += Math.sin(leap * Math.PI) * 2.3;
      if (leap >= 1 && plate.age - dt < 0.6) {
        diners.poison(Math.min(round.misses, MAX_MISSES) - 1);
        sound.crash();
        if (plate.giant) { sound.boom(); view.shake(1); }
        bits.burst(seat, JUICE[plate.kind], 22, 5, 0.12);
      }
    }
    // Food that has gone from the round goes from the room, except what a diner has been given.
    for (const id of shown) if (!round.plates.some((plate) => plate.id === id)) { dishes.release(id); shown.delete(id); }
    for (const plate of round.plates) shown.add(plate.id);
  };

  const animate = (dt: number, playing: boolean): void => {
    clock += dt;
    const rage = rageNow();
    const target = playing ? round.target() : null;
    const lost = round.over && !round.won;
    // His head swells through the last pause of a lost round and goes down again behind the end screen.
    const boil = lost && !ended ? 1 - Math.max(0, endIn) / LOST_PAUSE : 0;
    const power = lost ? 0 : (round.multiplier() - 1) / (MAX_MULTIPLIER - 1);
    gordon.update({ x: round.x, rage, dt, joy: round.cow === 'sent' ? 1 : 0, power, boil });
    view.close(boil);
    chefs.update(dt, Math.max(rage, round.over ? 0 : courseAt(round.time) * 0.25));
    diners.update(dt);
    kitchen.update(dt, rage, target ? (target.giant ? 3 : target.lane) : -1, Math.min(1, Math.max(0, round.time - 8) / 30));
    shaking -= dt;
    if (shaking > 0 && playing) view.shake(dt * (3.2 + (RUMBLE - shaking) * 1.4));
    steamIn -= dt;
    if (rage > 0.3 && steamIn <= 0 && !(round.over && round.won)) {
      steamIn = 0.13 - rage * 0.09;
      for (const side of [-1, 1]) bits.steam(gordon.ear(side, spot), side);
    }
    bits.update(dt);
    view.update(dt, rage);
    effects.update(dt, view.camera);
  };

  const readOuts = (): void => {
    const cow = round.plates.find((plate) => plate.giant && plate.state === 'coming');
    kit.hud.objective(round.over ? (round.won ? 'Service!' : 'Kitchen closed') : cow ? 'Slap the cow!' : round.misses === MAX_MISSES - 1 ? 'Last chance!' : 'Slap it back!');
    kit.hud.meter('cow', 'Cow', cow ? cow.tough / COW_SLAPS : null);
    if (missesShown !== round.misses) {
      // The kit keeps a meter's first label, so the row is made again when the count changes.
      missesShown = round.misses;
      kit.hud.meter('rage', '', null);
      kit.hud.meter('rage', `Rage ${round.misses}/${MAX_MISSES}`, round.misses / MAX_MISSES);
    }
    kit.hud.counter('score', 'Score', String(round.score));
    kit.hud.counter('hand', 'Slap', `x${round.multiplier()}`);
    kit.hud.counter('time', 'Time', String(Math.max(0, Math.ceil(ROUND_SECONDS - round.time))));
  };

  /** Tells a new player what to press, over the dish it is about, until they have done it. */
  const hintFor = (input: InputState): { text: string; x: number; y: number } | null => {
    const next = round.next();
    if (round.over || !next) return null;
    if (next.giant) {
      if (next.y > 0 || next.tough < COW_SLAPS - 1) return null;
      const under = view.project(spot.set(0, PASS_TOP, next.z + 4));
      return { text: 'KEEP SLAPPING!', x: under.x, y: under.y };
    }
    if (learned >= 3 || next.z > 2) return null;
    const at = view.project(spot.set(next.x, PASS_TOP + 1.35, next.z));
    const apart = next.x - round.x;
    if (Math.abs(apart) > REACH * 0.9) return { text: apart > 0 ? 'MOVE >>' : '<< MOVE', x: at.x, y: at.y };
    if (next !== round.target()) return { text: 'WAIT...', x: at.x, y: at.y };
    const press = input.device === 'touch' ? 'TAP SLAP!' : input.device === 'gamepad' ? 'PRESS A!' : 'CLICK OR SPACE!';
    return { text: press, x: at.x, y: at.y };
  };

  /** His head and raised hands in the view, for the shouting to keep off. */
  const faceNow = (): Face => {
    const { half, top: crown } = gordon.size();
    const over = view.project(spot.set(round.x, crown, GORDON_Z));
    const left = view.project(spot.set(round.x - half, 3, GORDON_Z));
    const right = view.project(spot.set(round.x + half, 3, GORDON_Z));
    return { left: left.x, right: right.x, top: over.y };
  };

  /** Where the next dish will be, or where he stands if there is none. A cow is everywhere. */
  const nextX = (): number => {
    const next = round.next();
    return !next || next.giant ? round.x : LANES[next.lane];
  };

  const finish = (): void => {
    ended = true;
    captions.clear();
    const rank = rankFor(round.score);
    const why = !round.won ? 'Three raw plates got through.' : round.cow === 'sent' ? 'You sent back an entire cow.' : 'The cow got a table.';
    kit.end({
      won: round.won,
      title: rank.name,
      reason: `${why} ${rank.verdict}`,
      results: [
        { label: 'Sent back alive', value: String(round.returned) },
        { label: 'Bowled over', value: String(round.bowls) },
        { label: 'Longest streak', value: String(round.bestCombo) },
        { label: 'The cow', value: round.cow === 'sent' ? 'Sent back' : round.cow === 'through' ? 'Has a table' : 'Never met her' },
        { label: 'Lasted', value: round.won ? 'Full service' : `${Math.min(ROUND_SECONDS, Math.floor(round.time))} s` },
      ],
    });
  };

  view.fit(16, 9);
  view.update(0, 0);

  return {
    scene,
    camera: view.camera,
    start() {
      round.reset();
      dishes.clear();
      shown.clear();
      gordon.reset();
      diners.reset();
      captions.clear();
      quietFor = 0;
      endIn = 0;
      ended = false;
      learned = 0;
      freeze = 0;
      missesShown = -1;
      handShown = 1;
      cheerIn = 0;
      shaking = 0;
      view.aside(false);
      view.close(0);
      sound.ding();
      shout('course', true, 0);
    },
    update(dt, input) {
      quietFor -= dt;
      const wasOver = round.over;
      const slap = input.pressed('primary') || input.pressed('jump') || input.pressed('use');
      // A slap stops everything for two frames, which is what makes it land.
      freeze -= dt;
      const pace = freeze > 0 ? 0.12 : 1;
      round.step(dt * pace, input.move.x / pace, input.look.x, slap);
      if (round.over && !wasOver) {
        endIn = round.won ? WON_PAUSE : LOST_PAUSE;
        sound.end(round.won);
        if (round.won) {
          cheerIn = 0.55;
          const kept = MAX_MISSES - round.misses;
          captions.pop(`${kept} TO SPARE! +${kept * SPARE_POINTS}`, 0.5, 0.62, '#ffe04a');
        }
      }
      show(dt * pace);
      animate(dt, !round.over);
      sound.update({ playing: !round.over, through: Math.min(1, round.time / ROUND_SECONDS), rage: rageNow(), course: courseAt(round.time) });
      readOuts();
      captions.draw(dt, kit.hud.layout(), rageNow(), faceNow(), hintFor(input));
      // The last word of the speech is heard out before he says anything nice.
      if (cheerIn > 0) {
        cheerIn -= dt;
        if (cheerIn <= 0) shout(round.cow === 'sent' ? 'won' : 'cowmissed', true);
      }
      if (round.over && !ended) {
        // The last thing he has to say, with his head as big as it gets.
        if (!round.won && endIn > 1.3 && endIn - dt <= 1.3) shout('lost', true);
        endIn -= dt;
        if (endIn <= 0) finish();
      }
    },
    idle(dt) {
      view.aside(true);
      quietFor -= dt;
      show(dt);
      animate(dt, false);
      sound.update({ playing: false, through: 0, rage: rageNow(), course: 0 });
    },
    snapshot: () => ({
      score: round.score,
      progress: round.won ? 1 : Math.min(1, round.time / ROUND_SECONDS),
      health: Math.max(0, 1 - round.misses / MAX_MISSES),
      stats: {
        combo: round.combo,
        multiplier: round.multiplier(),
        misses: round.misses,
        rage: rageNow(),
        moveSpeed: MOVE_SPEED,
        reach: REACH,
        inReach: round.target() ? 1 : 0,
        position: round.x,
        nextX: nextX(),
        course: courseAt(round.time) + 1,
        time: round.time,
        platesReturned: round.returned,
      },
    }),
    resize(width, height) { view.fit(width, height); view.update(0, rageNow()); },
  };
}

export const gameDefinition: GameDefinition = {
  title: "It's Raw",
  tagline: 'Every dish is still alive',
  briefing: 'Slap the raw food back at the chefs before it reaches the dining room. Three plates through and you are out. Last 45 seconds and Gordon ranks you, from Donkey to Head Chef.',
  theme: { accent: '#ff5a36', ink: '#fff6e6', surface: '#260a0c' },
  actions: { primary: 'Slap' },
  setup,
};
