// It's Raw: every dish is still alive. Slap it back before it reaches the
// dining room. Three through and the round is over; last 45 seconds and see
// what rank he gives you.
//
// This file joins the parts. The rules of the round are in round.ts and
// rules.ts, Gordon in gordon.ts, the food in dishes.ts, the chefs and diners
// in crew.ts, the room in kitchen.ts, the shouting in captions.ts and audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { createBits } from './bits';
import { createCaptions, type Face, type Shout } from './captions';
import { buildChefs, buildDiners } from './crew';
import { buildDishes } from './dishes';
import { buildGordon, GORDON_Z } from './gordon';
import { buildKitchen } from './kitchen';
import { createRound, type Plate, type RoundEvents } from './round';
import { CHEF_Z, LANES, MAX_MISSES, MOVE_SPEED, PASS_TOP, rankFor, REACH, ROUND_SECONDS, type DishKind } from './rules';
import { createView } from './view';

const JUICE: Record<DishKind, number> = { chicken: 0xffd9c8, fish: 0x8fd6f2, steak: 0xd01828 };
/** Seconds between the last thing that happens and the end screen. */
const LOST_PAUSE = 1.5;
const WON_PAUSE = 1.4;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const view = createView(kit);
  const kitchen = buildKitchen(kit, scene);
  const gordon = buildGordon(kit);
  scene.add(gordon.group);
  const chefs = buildChefs(kit, scene);
  const diners = buildDiners(kit, scene);
  const dishes = buildDishes(kit, scene);
  const bits = createBits(scene, kit.quality === 'low' ? 70 : 170);
  const captions = createCaptions(kit);
  const sound = createSound(kit);

  const spot = new THREE.Vector3();
  const seat = new THREE.Vector3();
  let clock = 0;
  let quietFor = 0;
  let steamIn = 0;
  let endIn = 0;
  let ended = false;
  let learned = 0;
  let freeze = 0;
  let missesShown = -1;

  const rageNow = (): number => Math.min(1, round.misses / MAX_MISSES + (round.over && !round.won ? 0.2 : 0));

  const shout = (kind: Shout, urgent: boolean): void => {
    // A slap every half second would cut him off mid-word, so the small ones wait their turn.
    if (!urgent && quietFor > 0) return;
    const text = captions.shout(kind, round.misses);
    const rage = rageNow();
    sound.shout(text, rage);
    gordon.shout(0.35 + text.length * 0.028, 0.65 + rage * 0.5);
    quietFor = urgent ? 1.1 : 0.85;
  };

  const popAt = (plate: Plate, text: string, color: string): void => {
    const at = view.project(spot.set(plate.x, PASS_TOP + 1.1 + plate.y, plate.z));
    captions.pop(text, at.x, at.y, color);
  };

  const events: RoundEvents = {
    served(plate) {
      chefs.serve(plate.lane);
      sound.cry(plate.kind);
    },
    slapped(plate, done, close, points) {
      gordon.slap(plate.x, plate.z);
      kitchen.strike(plate.lane);
      sound.slap(round.combo, close);
      bits.burst(spot.set(plate.x, PASS_TOP + 0.5, plate.z), JUICE[plate.kind], close ? 16 : 10, close ? 5.5 : 4.2, 0.075);
      popAt(plate, close ? `CLOSE! +${points}` : `+${points}`, close ? '#ffe04a' : '#ffffff');
      view.shake(close ? 0.5 : 0.36);
      freeze = kit.reducedMotion ? 0 : 0.035;
      learned += 1;
      shout(done ? plate.kind : 'shoved', false);
    },
    whiffed() {
      gordon.slap(round.x, -2);
      sound.whiff();
    },
    bowled(plate, points) {
      sound.slap(round.combo + 4, true);
      bits.burst(spot.set(plate.x, PASS_TOP + 0.6, plate.z), JUICE[plate.kind], 14, 5, 0.075);
      popAt(plate, `DOUBLE! +${points}`, '#ff9d2e');
      shout('bowled', true);
    },
    hopped() { sound.cry('fish'); },
    landed(plate) {
      chefs.bonk(plate.lane);
      sound.splat();
      dishes.release(plate.id);
      bits.burst(spot.set(LANES[plate.lane], 1.8, CHEF_Z + 0.4), JUICE[plate.kind], 14, 4.6, 0.09);
      view.shake(0.16);
    },
    escaped(plate, misses) {
      diners.seat(Math.min(misses, MAX_MISSES) - 1, seat);
      sound.cry(plate.kind);
      view.shake(0.45 + misses * 0.15);
      shout('missed', true);
    },
  };
  const round = createRound(events);

  /** Draws the dishes where the round says they are. A dish that got through leaps to a diner. */
  const show = (dt: number): void => {
    for (const plate of round.plates) {
      const model = dishes.get(plate);
      model.pose(plate, clock);
      if (plate.state !== 'escaped') continue;
      const leap = Math.min(1, plate.age / 0.6);
      model.group.position.lerp(seat, leap);
      model.group.position.y += Math.sin(leap * Math.PI) * 2.3;
      if (leap >= 1 && plate.age - dt < 0.6) {
        diners.poison(Math.min(round.misses, MAX_MISSES) - 1);
        sound.crash();
        bits.burst(seat, JUICE[plate.kind], 22, 5, 0.12);
      }
    }
    // Food that has gone from the round goes from the room, except what a diner has been given.
    for (const id of shown) if (!round.plates.some((plate) => plate.id === id)) { dishes.release(id); shown.delete(id); }
    for (const plate of round.plates) shown.add(plate.id);
  };
  const shown = new Set<number>();

  const animate = (dt: number, playing: boolean): void => {
    clock += dt;
    const rage = rageNow();
    const target = playing ? round.target() : null;
    gordon.update({ x: round.x, rage, dt, joy: round.over && round.won ? 1 : 0 });
    chefs.update(dt, rage);
    diners.update(dt);
    kitchen.update(dt, rage, target ? target.lane : -1);
    steamIn -= dt;
    if (rage > 0.3 && steamIn <= 0 && !(round.over && round.won)) {
      steamIn = 0.13 - rage * 0.09;
      for (const side of [-1, 1]) bits.steam(gordon.ear(side, spot), side);
    }
    bits.update(dt);
    view.update(dt, rage);
  };

  const readOuts = (): void => {
    kit.hud.objective(round.misses === MAX_MISSES - 1 ? 'Last chance!' : 'Slap it back!');
    if (missesShown !== round.misses) {
      // The kit keeps a meter's first label, so the row is made again when the count changes.
      missesShown = round.misses;
      kit.hud.meter('rage', '', null);
      kit.hud.meter('rage', `Rage ${round.misses}/${MAX_MISSES}`, round.misses / MAX_MISSES);
    }
    kit.hud.counter('score', 'Score', String(round.score));
    kit.hud.counter('time', 'Time', String(Math.max(0, Math.ceil(ROUND_SECONDS - round.time))));
  };

  /** Tells a new player what to press, over the dish it is about, until they have done it twice. */
  const hintFor = (input: InputState): { text: string; x: number; y: number } | null => {
    if (round.over || learned >= 3) return null;
    let next: Plate | null = null;
    for (const plate of round.plates) if (plate.state === 'coming' && plate.push <= 0 && (!next || plate.z < next.z)) next = plate;
    if (!next || next.z > 2) return null;
    const at = view.project(spot.set(next.x, PASS_TOP + 1.35, next.z));
    const apart = next.x - round.x;
    if (Math.abs(apart) > REACH * 0.9) return { text: apart > 0 ? 'MOVE >>' : '<< MOVE', x: at.x, y: at.y };
    if (next !== round.target()) return { text: 'WAIT...', x: at.x, y: at.y };
    const press = input.device === 'touch' ? 'TAP SLAP!' : input.device === 'gamepad' ? 'PRESS A!' : 'CLICK OR SPACE!';
    return { text: press, x: at.x, y: at.y };
  };

  /** His head and raised hands in the view, for the shouting to keep off. */
  const faceNow = (): Face => {
    const over = view.project(spot.set(round.x, 4.35, GORDON_Z));
    const left = view.project(spot.set(round.x - 1.5, 3, GORDON_Z));
    const right = view.project(spot.set(round.x + 1.5, 3, GORDON_Z));
    return { left: left.x, right: right.x, top: over.y };
  };

  const finish = (): void => {
    ended = true;
    const rank = rankFor(round.score, round.won);
    const saved = round.won ? `You lasted the round. ${rank.verdict}` : `Three raw plates got through. ${rank.verdict}`;
    kit.end({
      won: round.won,
      title: rank.name,
      reason: saved,
      results: [
        { label: 'Plates sent back', value: String(round.returned) },
        { label: 'Two for one', value: String(round.bowls) },
        { label: 'Longest streak', value: String(round.bestCombo) },
        { label: 'Lasted', value: `${Math.min(ROUND_SECONDS, Math.floor(round.time))} s` },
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
      view.aside(false);
      sound.ding();
      shout('open', true);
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
        if (round.won) shout('won', true);
      }
      show(dt * pace);
      animate(dt, !round.over);
      sound.update({ playing: !round.over, through: round.time / ROUND_SECONDS, rage: rageNow() });
      readOuts();
      captions.draw(dt, kit.hud.layout(), rageNow(), faceNow(), hintFor(input));
      if (round.over && !ended) {
        endIn -= dt;
        if (endIn <= 0) finish();
      }
    },
    idle(dt) {
      view.aside(true);
      quietFor -= dt;
      show(dt);
      animate(dt, false);
      sound.update({ playing: false, through: 0, rage: rageNow() });
    },
    snapshot: () => ({
      score: round.score,
      progress: Math.min(1, round.time / ROUND_SECONDS),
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
