// It's Raw: every dish is still alive. Slap it back before it reaches the
// dining room. Three through and the round is over; last 45 seconds and see
// what rank he gives you. The food gets bigger, faster and sillier in three
// courses, and the last order is an entire cow. It is still only slapping.
//
// This file joins the parts. The rules of the round are in round.ts and
// rules.ts, Gordon in gordon.ts, the food in dishes.ts, the chefs and diners
// in crew.ts, the room in kitchen.ts, the flash of a hit in effects.ts and
// bits.ts, the glow in glow.ts, the shouting in captions.ts and audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, HudLayout, InputState, Kit } from '../platform/kit/types';
import { createSound, SILENT, type Mood, type Sound } from './audio';
import { createBits } from './bits';
import { createCaptions, type Face, type Shout } from './captions';
import { buildChefs, buildDiners } from './crew';
import { buildDishes } from './dishes';
import { createEffects } from './effects';
import { createGlow } from './glow';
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
const MENU: string[] = ['', 'Mains: bigger, some with teeth', 'Dessert: the whole farm', 'Last order: one cow', 'Second helpings, until the bell'];
/** The noise each kind makes as it is thrown on the pass, in the letters it deserves. */
const NOISE: Record<DishKind, string> = { chicken: 'BWAK!', fish: 'BLUB!', steak: 'MOO!', flock: 'BWAK BWAK!', shark: 'DUN DUN!', cow: 'MOOOO!' };
/** What it says as it changes lane, and as it lands on a chef. */
const LEAP: Record<DishKind, string> = { chicken: 'HOP!', fish: 'FLOP!', steak: 'HUP!', flock: 'HOP!', shark: 'CHOMP!', cow: 'HUP!' };
const BONKS: string[] = ['BONK!', 'SPLAT!', 'OW, CHEF!', 'SORRY, CHEF!', 'CLANG!'];
const SOUND_WORD = '#cfe9ff';
/** Seconds between the last thing that happens and the end screen. A player who does nothing is on it within 15 seconds of Play. */
const LOST_PAUSE = 2.3;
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
  const loud = createSound(kit);
  const glow = createGlow(kit, scene, view.camera);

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
  /** Behind the title he works through the first course by himself, without a word. */
  let demo = true;
  let demoRest = 0;
  let sound: Sound = SILENT;
  let skidIn = 0;
  let heading = 0;
  let skidShown = 0;
  let encore = 0;
  /** The kit's display as it was when the end screen came up. */
  let card: HudLayout | null = null;

  /** Jolts of the camera belong to play. Behind the title they would shake what is being read. */
  const jolt = (shake: number, punch: number): void => { if (!demo) { view.shake(shake); view.punch(punch); } };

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

  const place = new THREE.Vector3();
  const popFrom = (x: number, y: number, z: number, text: string, color: string, small = false): void => {
    if (demo) return;
    const at = view.project(place.set(x, y, z));
    captions.pop(text, at.x, at.y, color, small);
  };
  const popAt = (plate: Plate, text: string, color: string): void => popFrom(plate.x, PASS_TOP + 1.1 + plate.y, plate.z, text, color);

  /** Every sixth slap in a row his hands grow, and with them what a slap is worth. */
  const growHands = (): void => {
    const now = round.multiplier();
    if (now > handShown) {
      // On the steel in front of him, not over his face.
      popFrom(round.x, PASS_TOP + 0.1, 0.6, now === MAX_MULTIPLIER ? `HUGE HANDS! x${now}` : `BIGGER HANDS! x${now}`, '#ff9d2e');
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
    // On the near side of her, so that his face stays in the picture.
    spot.set(round.x * 0.7 + (count % 2 === 0 ? 0.5 : -0.5), PASS_TOP + 0.9, plate.z + 1.7);
    effects.pow(spot, done ? 3.2 : 1.2 + count * 0.05);
    bits.burst(spot, JUICE.cow, 14, 5.5, 0.09);
    // Left and right of her by turns, so that his face stays clear.
    popFrom(count % 2 === 0 ? -1.7 : 1.7, PASS_TOP + 0.9, plate.z + 2.2, `+${points}`, '#ffffff');
    jolt(done ? 1 : 0.3 + count * 0.02, 0.7);
    kitchen.sway(0.4);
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
      popFrom(plate.x, PASS_TOP + 1.9, plate.z - 0.4, NOISE[plate.kind], SOUND_WORD, true);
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
      jolt(close ? 0.5 : 0.36, 0.5);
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
      shout('whiffed', false);
    },
    bowled(plate, points, hits) {
      sound.slap(round.combo + hits * 2, true);
      spot.set(plate.x, PASS_TOP + 0.6, plate.z);
      effects.pow(spot, 0.9 + hits * 0.2);
      bits.burst(spot, JUICE[plate.kind], 14, 5, 0.075);
      popAt(plate, `${VOLLEY[Math.min(VOLLEY.length - 1, hits)]} +${points}`, '#ff9d2e');
      jolt(0.2, 0);
      if (hits <= 3) shout(hits > 2 ? 'strike' : 'bowled', true);
    },
    hopped(plate) {
      sound.cry(plate.kind);
      popFrom(plate.x, PASS_TOP + 1.2, plate.z, LEAP[plate.kind], SOUND_WORD, true);
    },
    landed(plate) {
      chefs.bonk(plate.lane);
      sound.splat();
      popFrom(LANES[plate.lane], 2.1, CHEF_Z, BONKS[plate.id % BONKS.length], SOUND_WORD, true);
      dishes.release(plate.id);
      bits.burst(spot.set(LANES[plate.lane], 1.8, CHEF_Z + 0.4), JUICE[plate.kind], 14, 4.6, 0.09);
      jolt(0.16, 0);
    },
    escaped(plate, misses) {
      diners.seat(Math.min(misses, MAX_MISSES) - 1, seat);
      if (plate.giant) sound.moan(); else sound.cry(plate.kind);
      jolt(0.45 + misses * 0.15, 0);
      kitchen.alarm();
      handShown = 1;
      effects.scream(spot.set(round.x, 2.7, GORDON_Z + 0.9), 2 + misses);
      // Over the pads, clear of his face and of the shouting.
      popFrom(0, PASS_TOP, -1.4, `RAW PLATE ${misses} OF ${MAX_MISSES}`, '#ff8a70');
      shout(plate.giant && misses < MAX_MISSES ? 'cowmissed' : 'missed', true, misses);
    },
    course(now) {
      sound.ding();
      kitchen.sway(0.6);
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
      jolt(1, 0);
      kitchen.sway(1);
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
        sound.retch();
        popFrom(seat.x, seat.y + 1.5, seat.z, 'BLEURGH!', '#a8f07a', true);
        if (plate.giant) { sound.boom(); jolt(1, 0); }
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
    gordon.update({ x: round.x, rage, dt, joy: round.won && round.cow === 'sent' ? 1 : 0, power, boil });
    view.close(boil);
    chefs.update(dt, Math.max(rage, round.over ? 0 : courseAt(round.time) * 0.25));
    diners.update(dt);
    kitchen.update(dt, rage, target ? (target.giant ? 3 : target.lane) : -1, Math.min(1, Math.max(0, round.time - 8) / 30));
    shaking -= dt;
    if (shaking > 0 && playing) kitchen.sway(dt * 3);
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
    const { half, top: crown, chin } = gordon.size();
    const over = view.project(spot.set(round.x, crown, GORDON_Z));
    const left = view.project(spot.set(round.x - half, 3, GORDON_Z));
    const right = view.project(spot.set(round.x + half, 3, GORDON_Z));
    const under = view.project(spot.set(round.x, chin, GORDON_Z));
    return { left: left.x, right: right.x, top: over.y, bottom: under.y };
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
    const why = !round.won ? 'Three raw plates got through.' : round.cow === 'sent' ? 'You sent back an entire cow.' : round.cow === 'through' ? 'The cow got a table.' : 'The cow is still on the pass.';
    // Its timer would run out behind the end screen, and look like the player leaving it.
    kit.hud.say('');
    kit.end({
      won: round.won,
      title: rank.name,
      reason: `${why} ${rank.verdict}`,
      results: [
        { label: 'Sent back alive', value: String(round.returned) },
        { label: 'Bowled over', value: String(round.bowls) },
        { label: 'Longest streak', value: String(round.bestCombo) },
        { label: 'The cow', value: round.cow === 'sent' ? 'Sent back' : round.cow === 'through' ? 'Got a table' : round.cow === 'here' ? 'Still there' : 'Not met' },
        { label: 'Lasted', value: round.won ? `${ROUND_SECONDS} s` : `${Math.min(ROUND_SECONDS, Math.floor(round.time))} s` },
      ],
    });
    card = kit.hud.layout();
  };

  /** The kit does not say when the player goes from the end screen to the title. It measures its display again then, and otherwise only when the view changes size. */
  const leftCard = (): boolean => {
    const now = kit.hud.layout();
    const left = card !== null && now !== card && now.width === card.width && now.height === card.height;
    card = now;
    return left;
  };

  /** An empty pass and a calm man. */
  const clean = (): void => {
    round.reset();
    dishes.clear();
    shown.clear();
    gordon.reset();
    diners.reset();
    captions.clear();
    handShown = 1;
    freeze = 0;
    shaking = 0;
    skidIn = 0;
    heading = 0;
    skidShown = 0;
  };

  /** One step of the show behind the title. He never misses there, and it starts over before the second course. */
  const perform = (dt: number): void => {
    if (kit.reducedMotion) return;
    if (round.time > 11 || round.misses > 0) clean();
    const next = round.next();
    const apart = next ? LANES[next.lane] - round.x : 0;
    demoRest -= dt;
    const target = round.target();
    const slap = demoRest <= 0 && target !== null && target.z < -1.2;
    if (slap) demoRest = 0.4;
    round.step(dt, Math.max(-1, Math.min(1, apart * 3)), 0, slap);
  };

  /** Clogs squeal when he sets off or turns round. */
  const skid = (dt: number, move: number): void => {
    skidIn -= dt;
    skidShown -= dt;
    const now = Math.abs(move) < 0.3 ? 0 : Math.sign(move);
    if (now !== 0 && now !== heading && skidIn <= 0) {
      skidIn = 0.45;
      sound.skid();
      bits.burst(spot.set(round.x - now * 0.4, 0.95, GORDON_Z + 0.75), 0xd8cfc0, 5, 2, 0.07);
      if (skidShown <= 0) {
        skidShown = 2.4;
        popFrom(round.x - now * 1.5, 1.2, GORDON_Z + 0.7, 'SKRRT!', '#e6dfd2', true);
      }
    }
    heading = now;
  };

  view.fit(16, 9);
  view.update(0, 0);

  return {
    scene,
    camera: view.camera,
    start() {
      demo = false;
      sound = loud;
      clean();
      quietFor = 0;
      encore = 0;
      endIn = 0;
      ended = false;
      learned = 0;
      missesShown = -1;
      cheerIn = 0;
      view.aside(false);
      view.close(0);
      sound.ding();
      shout('course', true, 0);
    },
    update(dt, input) {
      glow.watch(dt);
      quietFor -= dt;
      const wasOver = round.over;
      const slap = input.pressed('primary') || input.pressed('jump') || input.pressed('use');
      // A slap stops everything for two frames, which is what makes it land.
      freeze -= dt;
      const pace = freeze > 0 ? 0.12 : 1;
      round.step(dt, input.move.x, input.look.x, slap, pace);
      if (!round.over) skid(dt, input.move.x);
      if (round.over && !wasOver) {
        endIn = round.won ? WON_PAUSE : LOST_PAUSE;
        sound.end(round.won);
        if (round.won) {
          cheerIn = 0.55;
          const kept = MAX_MISSES - round.misses;
          captions.pop(`TIME! ${kept} TO SPARE! +${kept * SPARE_POINTS}`, 0.5, 0.62, '#ffe04a');
          sound.ding();
          kitchen.sway(0.6);
          for (const color of PARTY) bits.burst(spot.set(0, PASS_TOP + 1.6, -1), color, kit.quality === 'low' ? 6 : 14, 8, 0.1);
        }
      }
      show(dt * pace);
      animate(dt, !round.over);
      sound.update({ mood: !round.over ? 'play' : round.won ? 'won' : 'lost', through: Math.min(1, round.time / ROUND_SECONDS), rage: rageNow(), course: courseAt(round.time) });
      readOuts();
      captions.draw(dt, kit.hud.layout(), rageNow(), faceNow(), hintFor(input));
      // The last word of the speech is heard out before he says anything nice.
      if (cheerIn > 0) {
        cheerIn -= dt;
        if (cheerIn <= 0) shout(round.cow === 'sent' ? 'won' : round.cow === 'through' ? 'cowmissed' : 'cowstays', true);
      }
      if (round.over && !ended) {
        // The last thing he has to say, with his head as big as it gets.
        if (!round.won && endIn > 1.3 && endIn - dt <= 1.3) { shout('lost', true); sound.bray(); }
        endIn -= dt;
        if (endIn <= 0) finish();
      }
    },
    idle(dt) {
      glow.watch(dt);
      view.aside(true);
      quietFor -= dt;
      if (!demo && (!ended || leftCard())) { demo = true; sound = SILENT; clean(); }
      if (demo) {
        freeze -= dt;
        perform(dt * (freeze > 0 ? 0.12 : 1));
      } else {
        // Behind the end card he goes on about it, and a win keeps raining.
        encore -= dt;
        if (encore <= 0) {
          encore = round.won ? 0.7 : 1.9;
          gordon.shout(0.6, 0.9);
          if (round.won && !kit.reducedMotion) bits.burst(spot.set(Math.random() * 6 - 3, 4.2, -2.5), PARTY[Math.floor(Math.random() * PARTY.length)], 12, 4, 0.09);
        }
      }
      show(dt);
      animate(dt, false);
      const mood: Mood = demo ? 'menu' : round.won ? 'won' : 'lost';
      loud.update({ mood, through: 0, rage: demo ? 0 : rageNow(), course: 0 });
    },
    snapshot: () => ({
      score: demo ? 0 : round.score,
      progress: demo ? 0 : round.won ? 1 : Math.min(1, round.time / ROUND_SECONDS),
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
    render(renderer) { glow.render(renderer); },
    resize(width, height) { view.fit(width, height); view.update(0, rageNow()); },
  };
}

export const gameDefinition: GameDefinition = {
  title: "It's Raw",
  tagline: 'Slap it back. It is still mooing.',
  briefing: 'Every dish on the pass is still alive. Slap it back at the chefs before it reaches the dining room. Three through and you are out. Last 45 seconds, then Gordon ranks you, Donkey to Head Chef.',
  theme: { accent: '#ff5a36', ink: '#fff6e6', surface: '#260a0c' },
  actions: { primary: 'Slap' },
  setup,
};
