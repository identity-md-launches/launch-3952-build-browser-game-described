// Gordon: a very large head on a very white jacket. Built from simple shapes.
// He faces the kitchen and the camera, slides along the end of the pass and
// slaps. The angrier he is, the redder, the bigger and the louder he gets.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { addBall, addBox, addEyes, addSpike, addTube, bake, matte } from './parts';
import { cloth, mottled } from './textures';

export interface GordonState {
  x: number;
  /** 0 calm to 1 furious. */
  rage: number;
  dt: number;
  /** 0 to 1: how pleased he is, only at the end of a won round. */
  joy: number;
  /** 0 to 1: how big his slapping hands have grown on a streak. */
  power: number;
  /** 0 to 1: a lost round, his head swelling until it goes off. */
  boil: number;
}

export interface Gordon {
  group: THREE.Group;
  /** Where his ears are, for the steam. */
  ear(side: number, out: THREE.Vector3): THREE.Vector3;
  slap(x: number, z: number): void;
  shout(seconds: number, force: number): void;
  update(state: GordonState): void;
  reset(): void;
  /** How much room his head takes now: half its width and the top of his hair. */
  size(): { half: number; top: number; chin: number };
}

export const GORDON_Z = -3.75;
const SKIN = new THREE.Color(0xf0b48c);
const RED = new THREE.Color(0xf0220f);
const GLOW = new THREE.Color(0xff8a10);

export function buildGordon(kit: Kit): Gordon {
  const group = new THREE.Group();
  group.position.z = GORDON_Z;
  const skin = matte(0xffffff, 0.62, mottled(kit, '#ffffff', '#e8b8a0', 60));
  skin.color.copy(SKIN);
  // His hands are their own skin, so that they can glow on a streak.
  const palm = matte(0xffffff, 0.55, mottled(kit, '#ffffff', '#e8b8a0', 60));
  const crease = matte(0xffffff, 0.8);
  const jacket = matte(0xffffff, 0.8, cloth(kit, '#f4f4f0', 3, 3));
  const trim = matte(0x16181d, 0.6);
  const hair = matte(0xf2c14a, 0.55, mottled(kit, '#ffffff', '#a86f12', 90));
  const white = matte(0xffffff, 0.25);
  const blue = matte(0x1f5fae, 0.25);
  const dark = matte(0x3a0a0c, 0.7);
  const tongue = matte(0xd8485a, 0.5);

  // Body.
  const body = new THREE.Group();
  group.add(body);
  addBox(body, jacket, 0, 1.35, 0, 1.35, 1.5, 0.8, 0.3);
  addBox(body, trim, 0, 0.35, 0, 1.0, 0.8, 0.6, 0.15);
  addTube(body, jacket, 0, 2.08, 0, 0.42, 0.24);
  for (const side of [-1, 1]) for (let i = 0; i < 3; i += 1) addBall(body, trim, side * 0.24, 1.86 - i * 0.28, 0.41, 0.055);

  // Head: the whole joke is in it, so it is as wide as his shoulders.
  const head = new THREE.Group();
  head.position.set(0, 2.15, 0.1);
  group.add(head);
  addBox(head, skin, 0, 0.78, 0, 1.5, 1.6, 1.25, 0.42);
  addBox(head, skin, 0, 0.16, 0.12, 1.02, 0.42, 1.08, 0.2);
  for (const side of [-1, 1]) addBall(head, skin, side * 0.8, 0.72, -0.02, 0.17, 0.27, 0.15);
  addBox(head, skin, 0, 0.72, 0.72, 0.27, 0.42, 0.34, 0.12);
  const eyes = addEyes(head, white, blue, 0.96, 0.6, 0.31, 0.19, 0.5);
  const brows: THREE.Mesh[] = [];
  for (const side of [-1, 1]) brows.push(addBox(head, hair, side * 0.34, 1.21, 0.68, 0.52, 0.14, 0.2, 0.06));
  for (let i = 0; i < 3; i += 1) addBox(head, crease, 0, 1.33 + i * 0.075, 0.625 - i * 0.02, 0.62 - i * 0.12, 0.022, 0.03, 0.01);
  for (const side of [-1, 1]) {
    const line = addBox(head, crease, side * 0.36, 0.52, 0.63, 0.03, 0.34, 0.03, 0.01);
    line.rotation.z = side * 0.35;
  }
  // The mouth: a hole, teeth at the top of it and a tongue at the bottom, stretched by shouting.
  const mouth = new THREE.Group();
  mouth.position.set(0, 0.44, 0.6);
  head.add(mouth);
  addBox(mouth, dark, 0, -0.14, 0, 0.62, 0.34, 0.12, 0.06);
  addBox(mouth, white, 0, -0.02, 0.05, 0.54, 0.09, 0.08, 0.03);
  addBox(mouth, tongue, 0, -0.26, 0.05, 0.34, 0.09, 0.06, 0.03);
  // Blond spikes, swept up and forward.
  for (let i = 0; i < 26; i += 1) {
    const row = Math.floor(i / 7);
    const across = ((i % 7) - 3) / 3;
    const lock = addSpike(head, hair, across * 0.66, 1.62 - Math.abs(across) * 0.14 + (i % 2) * 0.05, 0.48 - row * 0.32, 0.2, 0.52);
    lock.rotation.set(0.75 - row * 0.32, 0, -across * 0.6 + (i % 3) * 0.12 - 0.1);
  }

  // Arms: each hangs from a shoulder and ends in a hand far too large.
  const arms: THREE.Group[] = [];
  const hands: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.72, 1.85, 0.05);
    group.add(arm);
    addBall(arm, jacket, 0, 0, 0, 0.26);
    addTube(arm, jacket, 0, -0.42, 0, 0.19, 0.8);
    addTube(arm, trim, 0, -0.82, 0, 0.21, 0.08);
    const hand = new THREE.Group();
    hand.position.y = -1.08;
    arm.add(hand);
    addBox(hand, palm, 0, 0, 0, 0.5, 0.46, 0.18, 0.08);
    for (let i = 0; i < 4; i += 1) addBox(hand, palm, -0.185 + i * 0.123, -0.37, 0, 0.105, 0.36, 0.14, 0.05);
    const thumb = addBox(hand, palm, -side * 0.31, -0.04, 0, 0.12, 0.34, 0.14, 0.05);
    thumb.rotation.z = -side * 0.7;
    arms.push(arm);
    hands.push(hand);
  }

  // The brows are moved one at a time; everything else in a group moves as one piece.
  bake(group, brows);

  let clock = 0;
  let slapAge = 9;
  let slapArm = 0;
  let reach = 0;
  let aim = 0;
  let shoutLeft = 0;
  let shoutForce = 0;
  let open = 0;
  let lean = 0;
  let red = 0;
  let last = 0;
  let grown = 0;

  return {
    group,
    ear: (side, out) => out.set(side * 0.95 * head.scale.x, 2.15 + 0.8 * head.scale.y, 0).add(group.position),
    size: () => ({ half: Math.max(1.5, 0.95 * head.scale.x), top: 2.15 + 2.2 * head.scale.y, chin: 2.15 }),
    slap(x, z) {
      slapAge = 0;
      slapArm = x > group.position.x + 0.05 ? 1 : x < group.position.x - 0.05 ? 0 : 1 - slapArm;
      reach = Math.min(1.7, Math.max(0, z - GORDON_Z - 1.2));
      aim = Math.max(-0.6, Math.min(0.6, x - group.position.x));
    },
    shout(seconds, force) {
      shoutLeft = Math.max(shoutLeft, seconds);
      shoutForce = force;
    },
    reset() { slapAge = 9; shoutLeft = 0; red = 0; grown = 0; group.position.x = 0; last = 0; },
    update({ x, rage, dt, joy, power, boil }) {
      clock += dt;
      slapAge += dt;
      shoutLeft = Math.max(0, shoutLeft - dt);
      const shaking = kit.reducedMotion ? 0 : rage;
      const drift = dt > 0 ? (x - last) / dt : 0;
      last = x;
      lean += (Math.max(-0.35, Math.min(0.35, -drift * 0.035)) - lean) * Math.min(1, dt * 12);

      // A slap is out in a sixteenth of a second and back in a fifth.
      const out = slapAge < 0.07 ? slapAge / 0.07 : Math.max(0, 1 - (slapAge - 0.1) / 0.2);
      const swing = Math.min(1, out);
      group.position.set(x + aim * swing * 0.5, swing * reach * 0.3 + Math.abs(Math.sin(clock * 9)) * 0.05 * (1 + joy * 5), GORDON_Z + swing * reach);
      group.rotation.set(swing * 0.18, 0, lean);

      arms.forEach((arm, i) => {
        const side = i === 0 ? -1 : 1;
        const busy = i === slapArm ? swing : 0;
        const wave = Math.sin(clock * (6 + rage * 10) + i * 2) * (0.08 + rage * 0.18) + joy * Math.sin(clock * 14) * 0.3;
        arm.rotation.x = (-2.35 + wave) * (1 - busy) + -1.15 * busy;
        arm.rotation.z = side * 0.5 * (1 - busy) - side * 0.3 * busy;
        hands[i].scale.setScalar(1.05 + grown * 0.85 + busy * (0.75 + grown * 0.35));
      });

      grown += (power - grown) * Math.min(1, dt * 9);
      red += (rage - red) * Math.min(1, dt * 5);
      const pulse = red > 0.6 ? Math.sin(clock * 12) * 0.08 : 0;
      skin.color.copy(SKIN).lerp(RED, Math.min(1, red * 0.92 + pulse));
      palm.color.copy(skin.color);
      palm.emissive.copy(GLOW).multiplyScalar(grown * grown * (0.55 + (kit.reducedMotion ? 0 : Math.sin(clock * 16) * 0.2)));
      crease.color.copy(skin.color).multiplyScalar(0.62);
      skin.emissive.copy(RED).multiplyScalar(red * 0.16);

      const talk = shoutLeft > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(clock * 24)) : 0.12;
      open += (talk * (shoutLeft > 0 ? shoutForce : 1) - open) * Math.min(1, dt * 26);
      mouth.scale.set(1 + open * 0.28 + joy * 0.4, 0.3 + open * 1.45, 1);
      // He swells sideways more than up, so that he stays in the picture. A lost round blows him up like a balloon.
      const swell = boil * (1 + (kit.reducedMotion ? 0 : Math.sin(clock * 47) * 0.05));
      head.scale.set(1 + red * 0.3 + open * 0.08 + swell * 0.7, 1 + red * 0.12 + open * 0.06 + swell * 0.3, 1 + red * 0.2 + open * 0.07 + swell * 0.5);
      head.rotation.x = -open * 0.16 + swing * 0.1;
      head.rotation.z = Math.sin(clock * 31) * 0.05 * shaking * (shoutLeft > 0 ? 1.6 : 0.6);
      head.position.x = Math.sin(clock * 43) * 0.03 * shaking;
      brows[0].rotation.z = -(0.32 + red * 0.35) * (1 - joy * 1.6);
      brows[1].rotation.z = (0.32 + red * 0.35) * (1 - joy * 1.6);
      brows[0].position.y = brows[1].position.y = 1.21 - red * 0.05 + joy * 0.14;
      eyes.scale.setScalar(1 + open * 0.18 + red * 0.12);
    },
  };
}
