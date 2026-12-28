// The people around the pass: three chefs who cower at the near end and
// throw the food over their shoulders, and three diners who should never get it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { addBall, addBox, addEyes, addTube, bake, matte } from './parts';
import { CHEF_Z, LANES } from './rules';
import { cloth, mottled } from './textures';

export interface Chefs {
  /** The chef in this lane sends a dish. */
  serve(lane: number): void;
  /** A dish came back into his head. */
  bonk(lane: number): void;
  /** Something heavy landed: everybody leaves the floor. */
  jump(): void;
  update(dt: number, fear: number): void;
}

const SKINS = [0x8a5a3c, 0xf2c09a, 0xc98a5e];

export function buildChefs(kit: Kit, scene: THREE.Scene): Chefs {
  const linen = matte(0xffffff, 0.85, cloth(kit, '#f2f1ea', 2, 2));
  const white = matte(0xffffff, 0.2);
  const dark = matte(0x14100f, 0.3);
  const scarfs = [0x2f7fd0, 0xe0a01c, 0x36a05a].map((color) => matte(color, 0.8));
  const sweat = matte(0x9fdcff, 0.1);
  const chefs = LANES.map((x, i) => {
    const group = new THREE.Group();
    group.position.set(x * 1.02, 0, CHEF_Z + 0.55);
    const skin = matte(SKINS[i], 0.65, mottled(kit, '#ffffff', '#c08a70', 40));
    addBox(group, linen, 0, 0.55, 0, 0.78, 1.1, 0.5, 0.2);
    addBox(group, scarfs[i], 0, 1.08, 0.06, 0.5, 0.14, 0.46, 0.06);
    const head = new THREE.Group();
    head.position.y = 1.12;
    group.add(head);
    addBox(head, skin, 0, 0.3, 0, 0.64, 0.6, 0.56, 0.2);
    addBall(head, skin, 0, 0.24, 0.3, 0.08);
    addEyes(head, white, dark, 0.4, 0.26, 0.15, 0.15, 0.3);
    const mouth = addBox(head, dark, 0, 0.09, 0.28, 0.3, 0.1, 0.06, 0.03);
    const drops = [-1, 1].map((side) => addBall(head, sweat, side * 0.36, 0.5, 0.18, 0.045, 0.075, 0.045));
    const hat = new THREE.Group();
    hat.position.y = 0.58;
    head.add(hat);
    addTube(hat, linen, 0, 0.1, 0, 0.29, 0.22);
    for (let k = 0; k < 5; k += 1) addBall(hat, linen, Math.sin(k * 1.257) * 0.17, 0.3, Math.cos(k * 1.257) * 0.17, 0.19);
    const arms = [-1, 1].map((side) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.42, 0.98, 0);
      group.add(arm);
      addTube(arm, linen, 0, -0.24, 0, 0.11, 0.5);
      addBall(arm, skin, 0, -0.54, 0, 0.14);
      return arm;
    });
    bake(group, [mouth, ...drops]);
    scene.add(group);
    return { group, head, mouth, drops, hat, arms, thrown: 9, hit: 9, seed: i * 2.1 };
  });
  let clock = 0;
  let aloft = 9;
  return {
    jump() { aloft = 0; for (const chef of chefs) chef.hit = 0; },
    serve(lane) { chefs[lane].thrown = 0; },
    bonk(lane) { chefs[lane].hit = 0; },
    update(dt, fear) {
      clock += dt;
      aloft += dt;
      const air = Math.sin(Math.min(1, aloft / 0.45) * Math.PI) * 0.7;
      for (const chef of chefs) {
        chef.thrown += dt;
        chef.hit += dt;
        const toss = Math.max(0, 1 - chef.thrown / 0.35);
        const hit = Math.max(0, 1 - chef.hit / 0.7);
        const shiver = kit.reducedMotion ? 0 : Math.sin(clock * 38 + chef.seed) * (0.012 + fear * 0.03);
        chef.group.scale.set(1 + hit * 0.25, 1 - hit * 0.42 + toss * 0.08 - fear * 0.06, 1 + hit * 0.2);
        chef.group.rotation.set(hit * 0.35 - toss * 0.2, Math.sin(clock * 1.7 + chef.seed) * 0.22, shiver + Math.sin(hit * 14) * 0.2 * hit);
        chef.group.position.y = toss * 0.12 + air;
        chef.head.rotation.set(0, Math.sin(clock * 2.3 + chef.seed) * 0.35 * (1 - hit), 0);
        // The hat goes up when he is hit and comes back down on his head.
        const flight = Math.min(1, chef.hit / 0.75);
        chef.hat.position.y = 0.58 + Math.sin(flight * Math.PI) * 1.3;
        chef.hat.rotation.set(flight * Math.PI * 2, 0, 0);
        chef.mouth.scale.set(1 + Math.sin(clock * 22 + chef.seed) * 0.12, 1 + fear * 1.6 + hit * 2.4, 1);
        chef.drops.forEach((drop, k) => {
          const fall = (clock * (0.8 + fear) + k * 0.5 + chef.seed) % 1;
          drop.position.y = 0.55 - fall * 0.5;
          drop.scale.setScalar(0.03 + 0.04 * (1 - fall));
        });
        chef.arms.forEach((arm, k) => {
          const side = k === 0 ? -1 : 1;
          arm.rotation.x = -2.5 * toss + (1 - toss) * -0.5;
          arm.rotation.z = side * (0.25 + hit * 1.6 + fear * 0.3 + Math.sin(clock * 30 + chef.seed) * 0.05);
        });
      }
    },
  };
}

export interface Diners {
  /** Where the dish that got through lands: the next diner still well. */
  seat(index: number, out: THREE.Vector3): THREE.Vector3;
  poison(index: number): void;
  update(dt: number): void;
  reset(): void;
}

const WELL = [new THREE.Color(0xf2c09a), new THREE.Color(0x9a6a48), new THREE.Color(0xf0b8a0)];
const SICK = new THREE.Color(0x62c83a);
export const DINER_X = [-2.3, 0, 2.3];
export const DINER_Z = -8.6;
export const DINER_FLOOR = 1.5;

export function buildDiners(kit: Kit, scene: THREE.Scene): Diners {
  const white = matte(0xffffff, 0.2);
  const dark = matte(0x14100f, 0.3);
  const hairs = [0x3a2418, 0x15100e, 0xb8b8b8].map((color) => matte(color, 0.7));
  const clothes = [0x20304e, 0xa02848, 0x2c2c34].map((color) => matte(color, 0.75, cloth(kit, '#ffffff', 2, 2)));
  const linen = matte(0xffffff, 0.85, cloth(kit, '#fbf6ea', 4, 4));
  const diners = DINER_X.map((x, i) => {
    const table = new THREE.Group();
    table.position.set(x, DINER_FLOOR, DINER_Z);
    addTube(table, linen, 0, 0.35, 0.75, 0.72, 0.7);
    addBall(table, matte(0xffd27a, 0.3), 0.45, 0.8, 0.7, 0.06, 0.12, 0.06);
    const person = new THREE.Group();
    table.add(person);
    const skin = matte(0xffffff, 0.6);
    addBox(person, clothes[i], 0, 0.55, 0, 0.86, 0.95, 0.5, 0.2);
    addBox(person, skin, 0, 1.35, 0, 0.66, 0.72, 0.56, 0.24);
    addEyes(person, white, dark, 1.42, 0.26, 0.15, 0.11, 0.45);
    const mouth = addBox(person, dark, 0, 1.15, 0.28, 0.26, 0.07, 0.05, 0.02);
    addBox(person, hairs[i], 0, 1.7, -0.04, 0.74, 0.22, 0.62, 0.1);
    if (i === 1) for (const side of [-1, 1]) addBox(person, hairs[i], side * 0.38, 1.35, -0.06, 0.14, 0.75, 0.5, 0.06);
    bake(table, [mouth]);
    scene.add(table);
    return { table, person, skin, mouth, sick: 0, ill: false, seed: i * 1.9 };
  });
  let clock = 0;
  return {
    seat: (index, out) => out.set(DINER_X[index], DINER_FLOOR + 0.75, DINER_Z + 0.75),
    poison(index) { diners[index].ill = true; },
    reset() { for (const diner of diners) { diner.ill = false; diner.sick = 0; } },
    update(dt) {
      clock += dt;
      diners.forEach((diner, i) => {
        diner.sick = diner.ill ? Math.min(1, diner.sick + dt * 1.8) : 0;
        diner.skin.color.copy(WELL[i]).lerp(SICK, Math.min(1, diner.sick * 1.6));
        const wobble = diner.sick * (1 - diner.sick) * 4;
        diner.person.rotation.set(-0.1 + diner.sick * 0.75, 0, Math.sin(clock * 2 + diner.seed) * 0.05 + Math.sin(clock * 26) * 0.12 * wobble);
        diner.person.position.set(0, diner.sick * -0.1, diner.sick * 0.15);
        diner.mouth.scale.y = 1 + wobble * 3 + (diner.ill ? 1.5 : Math.max(0, Math.sin(clock * 5 + diner.seed)) * 0.8);
      });
    },
  };
}
