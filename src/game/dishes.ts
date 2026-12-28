// The food, all of it alive, and less and less like food: a plucked chicken, a
// fish and a steak with horns, then a tower of chickens, a shark and a whole cow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { addBall, addBox, addEyes, addSpike, addTube, bake, matte } from './parts';
import { COW_FALL, PASS_TOP, type DishKind } from './rules';
import type { Plate } from './round';
import { beef, cowhide, mottled, scales, softDot } from './textures';

export interface DishModel {
  kind: DishKind;
  group: THREE.Group;
  /** Places the dish and moves its limbs. */
  pose(plate: Plate, clock: number): void;
}

export interface Dishes {
  get(plate: Plate): DishModel;
  release(id: number): void;
  clear(): void;
}

interface Built { food: THREE.Group; wriggle(clock: number, panic: number): void }

export function buildDishes(kit: Kit, scene: THREE.Scene): Dishes {
  const china = matte(0xffffff, 0.22);
  const rim = matte(0x2b5fa8, 0.3);
  const raw = matte(0xffffff, 0.38, mottled(kit, '#f6b9a6', '#d4705f', 90));
  const pink = matte(0xffffff, 0.4, mottled(kit, '#f2a493', '#c55a4c', 60));
  const comb = matte(0xe02a1c, 0.5);
  const beak = matte(0xf6a21a, 0.5);
  const bone = matte(0xfff3dc, 0.5);
  const fishSkin = matte(0xffffff, 0.24, scales(kit));
  const belly = matte(0xe9f3f4, 0.35);
  const fin = matte(0xf2793a, 0.5);
  const meat = matte(0xffffff, 0.42, beef(kit));
  const fat = matte(0xffe9d6, 0.55, mottled(kit, '#ffffff', '#e2b8a0', 40));
  const nose = matte(0xf0a0a0, 0.5);
  const leaf = matte(0x4fa02d, 0.7, mottled(kit, '#ffffff', '#1f5a10', 50));
  const white = matte(0xffffff, 0.2);
  const dark = matte(0x15100e, 0.25);
  const hide = matte(0xffffff, 0.7, cowhide(kit));
  const hoof = matte(0x3a2a24, 0.6);
  const brass = new THREE.MeshStandardMaterial({ color: 0xf2b62c, roughness: 0.3, metalness: 0.6 });
  const grey = matte(0x6f8796, 0.35, mottled(kit, '#ffffff', '#7f97a6', 50));
  const gum = matte(0xd2465a, 0.45);
  const plateShape = new THREE.LatheGeometry([[0, 0.02], [0.4, 0.02], [0.46, 0.05], [0.62, 0.12], [0.63, 0.15], [0.45, 0.09], [0, 0.07]].map(([x, y]) => new THREE.Vector2(x, y)), 28);
  const shadowShape = new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2);
  const shadowSkin = new THREE.MeshBasicMaterial({ map: softDot(kit), transparent: true, opacity: 0.6, depthWrite: false });

  const chicken = (): Built => {
    const food = new THREE.Group();
    addBall(food, raw, 0, 0.42, 0, 0.42, 0.36, 0.48);
    addBall(food, raw, 0, 0.55, 0.16, 0.34, 0.27, 0.3);
    const neck = new THREE.Group();
    neck.position.set(0, 0.64, 0.24);
    food.add(neck);
    addTube(neck, pink, 0, 0.13, 0, 0.12, 0.34);
    addBall(neck, raw, 0, 0.36, 0.03, 0.22, 0.21, 0.21);
    addEyes(neck, white, dark, 0.41, 0.17, 0.12, 0.1, 0.42);
    const bill = addSpike(neck, beak, 0, 0.32, 0.3, 0.075, 0.2);
    bill.rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i += 1) addBall(neck, comb, 0, 0.56 + (i === 1 ? 0.04 : 0), 0.12 - i * 0.1, 0.06, 0.09, 0.07);
    const limbs: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Group();
      leg.position.set(side * 0.27, 0.46, -0.12);
      food.add(leg);
      addBall(leg, raw, side * 0.08, 0.12, 0, 0.17, 0.27, 0.17);
      addTube(leg, bone, side * 0.1, 0.44, 0, 0.05, 0.26);
      addBall(leg, bone, side * 0.1, 0.58, 0, 0.08);
      limbs.push(leg);
      const wing = new THREE.Group();
      wing.position.set(side * 0.36, 0.52, 0.16);
      food.add(wing);
      addBall(wing, pink, side * 0.14, 0, 0, 0.22, 0.09, 0.14);
      limbs.push(wing);
    }
    return {
      food,
      wriggle(clock, panic) {
        limbs[0].rotation.set(Math.sin(clock * 15) * 0.6, 0, 0.35);
        limbs[2].rotation.set(-Math.sin(clock * 15) * 0.6, 0, -0.35);
        limbs[1].rotation.z = -Math.sin(clock * 24) * (0.6 + panic * 0.4);
        limbs[3].rotation.z = Math.sin(clock * 24) * (0.6 + panic * 0.4);
        neck.rotation.set(Math.sin(clock * 9) * 0.28, Math.sin(clock * 5) * 0.5, 0);
        food.position.y = Math.abs(Math.sin(clock * 11)) * 0.07;
      },
    };
  };

  const fish = (): Built => {
    const food = new THREE.Group();
    const front = new THREE.Group();
    front.position.y = 0.34;
    food.add(front);
    addBall(front, fishSkin, 0, 0, 0.12, 0.27, 0.27, 0.5);
    addBall(front, belly, 0, -0.08, 0.16, 0.235, 0.22, 0.44);
    addEyes(front, white, dark, 0.13, 0.42, 0.18, 0.12, 0.5);
    addBall(front, fin, 0, -0.06, 0.6, 0.12, 0.09, 0.07);
    addBall(front, dark, 0, -0.06, 0.645, 0.07, 0.05, 0.05);
    addBox(front, fin, 0, 0.3, 0.05, 0.05, 0.2, 0.36, 0.02);
    const tail = new THREE.Group();
    tail.position.set(0, 0.34, -0.26);
    food.add(tail);
    addBall(tail, fishSkin, 0, 0, -0.1, 0.17, 0.19, 0.26);
    for (const side of [-1, 1]) {
      const lobe = addBox(tail, fin, 0, side * 0.15, -0.42, 0.06, 0.32, 0.18, 0.03);
      lobe.rotation.x = side * 0.6;
    }
    food.rotation.y = 0.25;
    return {
      food,
      wriggle(clock, panic) {
        const flop = Math.sin(clock * 13);
        front.rotation.set(-Math.max(0, flop) * 0.4, flop * 0.3, flop * 0.35);
        tail.rotation.set(Math.max(0, flop) * 0.7, -flop * 0.6, flop * 0.35);
        food.position.y = Math.max(0, flop) * (0.16 + panic * 0.14);
      },
    };
  };

  const steak = (): Built => {
    const food = new THREE.Group();
    const slab = new THREE.Group();
    slab.position.y = 0.24;
    food.add(slab);
    addBox(slab, fat, 0, 0, -0.06, 1.08, 0.27, 0.86, 0.13);
    addBox(slab, meat, 0, 0.03, -0.04, 0.96, 0.29, 0.75, 0.13);
    addBox(slab, bone, 0, 0.05, -0.34, 0.12, 0.29, 0.34, 0.05);
    const face = new THREE.Group();
    face.position.set(0, 0.24, 0.28);
    slab.add(face);
    addBox(face, meat, 0, 0.12, 0, 0.56, 0.5, 0.4, 0.16);
    addBox(face, nose, 0, 0.0, 0.2, 0.44, 0.24, 0.2, 0.09);
    for (const side of [-1, 1]) {
      addBall(face, dark, side * 0.1, 0.02, 0.3, 0.04, 0.05, 0.03);
      const horn = addSpike(face, bone, side * 0.32, 0.42, 0, 0.09, 0.36);
      horn.rotation.z = -side * 0.55;
      const lug = addBall(face, meat, side * 0.4, 0.2, 0, 0.17, 0.08, 0.06);
      lug.rotation.z = -side * 0.3;
    }
    addEyes(face, white, dark, 0.24, 0.19, 0.14, 0.11, 0.5);
    for (let i = 0; i < 4; i += 1) {
      const sprig = addBall(food, leaf, -0.42 + (i % 2) * 0.12, 0.14, -0.4 + i * 0.12, 0.13, 0.05, 0.09);
      sprig.rotation.y = i;
    }
    return {
      food,
      wriggle(clock, panic) {
        face.rotation.set(-0.12 + Math.sin(clock * 4) * 0.2 - panic * 0.35, 0, Math.sin(clock * 3) * 0.14);
        slab.scale.set(1 + Math.sin(clock * 8) * 0.03, 1 - Math.sin(clock * 8) * 0.08, 1);
        slab.rotation.z = Math.sin(clock * 6) * 0.05;
      },
    };
  };

  /** Three chickens in a tower, each standing on the last. */
  const flock = (): Built => {
    const food = new THREE.Group();
    const birds: THREE.Group[] = [];
    const wings: THREE.Group[] = [];
    let under: THREE.Object3D = food;
    for (let i = 0; i < 3; i += 1) {
      const bird = new THREE.Group();
      bird.position.y = i === 0 ? 0.24 : 0.4;
      bird.scale.setScalar(i === 0 ? 1 : 0.86);
      under.add(bird);
      const skin = i === 1 ? pink : raw;
      addBall(bird, skin, 0, 0, 0, 0.36, 0.27, 0.36);
      addBall(bird, skin, 0, 0.14, 0.24, 0.17, 0.17, 0.16);
      addEyes(bird, white, dark, 0.2, 0.36, 0.1, 0.09, 0.42);
      const bill = addSpike(bird, beak, 0, 0.1, 0.46, 0.06, 0.16);
      bill.rotation.x = Math.PI / 2;
      addBall(bird, comb, 0, 0.31, 0.24, 0.05, 0.08, 0.1);
      for (const side of [-1, 1]) {
        const wing = new THREE.Group();
        wing.position.set(side * 0.3, 0.05, 0);
        bird.add(wing);
        addBall(wing, skin, side * 0.14, 0, 0, 0.2, 0.07, 0.12);
        wings.push(wing);
      }
      birds.push(bird);
      under = bird;
    }
    return {
      food,
      wriggle(clock, panic) {
        birds.forEach((bird, i) => {
          bird.rotation.z = Math.sin(clock * 7 + i * 0.9) * (0.1 + panic * 0.25);
          bird.rotation.y = Math.sin(clock * 4 + i * 2.2) * 0.45;
        });
        wings.forEach((wing, i) => { wing.rotation.z = (i % 2 === 0 ? -1 : 1) * Math.sin(clock * 26 + i) * (0.7 + panic * 0.4); });
        food.position.y = Math.abs(Math.sin(clock * 10)) * 0.06;
      },
    };
  };

  /** A shark on a dinner plate, jaws first. */
  const shark = (): Built => {
    const food = new THREE.Group();
    const front = new THREE.Group();
    front.position.y = 0.36;
    food.add(front);
    addBall(front, grey, 0, 0.02, 0, 0.36, 0.33, 0.6);
    addBall(front, belly, 0, -0.08, 0.06, 0.32, 0.26, 0.52);
    const sail = addSpike(front, grey, 0, 0.42, -0.08, 0.2, 0.46);
    sail.scale.x = 0.06;
    sail.rotation.x = -0.35;
    for (const side of [-1, 1]) {
      const flipper = addSpike(front, grey, side * 0.42, -0.08, 0.05, 0.16, 0.42);
      flipper.scale.z = 0.05;
      flipper.rotation.z = -side * 1.9;
    }
    addEyes(front, white, dark, 0.24, 0.42, 0.2, 0.11, 0.5);
    // Two jaws that open and shut on nothing.
    const upper = new THREE.Group();
    const lower = new THREE.Group();
    for (const [jaw, way] of [[upper, 1], [lower, -1]] as Array<[THREE.Group, number]>) {
      jaw.position.set(0, -0.02, 0.4);
      front.add(jaw);
      addBall(jaw, way > 0 ? grey : belly, 0, way * 0.05, 0.1, 0.27, 0.09, 0.26);
      addBall(jaw, gum, 0, way * 0.015, 0.1, 0.23, 0.05, 0.22);
      for (let i = 0; i < 7; i += 1) {
        const turn = (i / 6 - 0.5) * 2.4;
        const tooth = addSpike(jaw, white, Math.sin(turn) * 0.21, -way * 0.055, 0.1 + Math.cos(turn) * 0.2, 0.035, 0.11);
        if (way > 0) tooth.rotation.x = Math.PI;
      }
    }
    const tail = new THREE.Group();
    tail.position.set(0, 0.36, -0.45);
    food.add(tail);
    addBall(tail, grey, 0, 0, -0.08, 0.15, 0.15, 0.24);
    for (const side of [-1, 1]) {
      const lobe = addSpike(tail, grey, 0, side * 0.2, -0.32, 0.13, 0.42);
      lobe.scale.x = 0.05;
      lobe.rotation.x = side > 0 ? -0.5 : Math.PI + 0.5;
    }
    return {
      food,
      wriggle(clock, panic) {
        const sway = Math.sin(clock * 9);
        front.rotation.set(-0.08, sway * 0.26, sway * 0.12);
        tail.rotation.set(0, -sway * 0.7, 0);
        const bite = Math.max(0, Math.sin(clock * 14));
        upper.rotation.x = -0.15 - bite * (0.45 + panic * 0.3);
        lower.rotation.x = 0.15 + bite * (0.45 + panic * 0.3);
        food.position.y = Math.max(0, Math.sin(clock * 9 + 1)) * 0.08;
      },
    };
  };

  /** A whole cow, sitting on it. */
  const cow = (): Built => {
    const food = new THREE.Group();
    const body = new THREE.Group();
    body.position.y = 0.36;
    food.add(body);
    addBall(body, hide, 0, 0, -0.08, 0.42, 0.36, 0.56);
    for (const [x, z] of [[-0.34, 0.24], [0.34, 0.24], [-0.36, -0.36], [0.36, -0.36]]) {
      addBall(body, hide, x, -0.2, z, 0.14, 0.11, 0.24);
      addBall(body, hoof, x * 1.05, -0.24, z + 0.22, 0.1, 0.08, 0.08);
    }
    const face = new THREE.Group();
    face.position.set(0, 0.24, 0.42);
    body.add(face);
    addBox(face, hide, 0, 0.08, 0, 0.36, 0.42, 0.32, 0.13);
    addBox(face, nose, 0, -0.08, 0.17, 0.36, 0.22, 0.2, 0.09);
    for (const side of [-1, 1]) {
      addBall(face, dark, side * 0.09, -0.05, 0.27, 0.035, 0.045, 0.02);
      const horn = addSpike(face, bone, side * 0.17, 0.36, 0, 0.055, 0.22);
      horn.rotation.z = -side * 0.45;
      const lug = addBall(face, hide, side * 0.28, 0.2, -0.02, 0.14, 0.07, 0.05);
      lug.rotation.z = -side * 0.35;
    }
    addEyes(face, white, dark, 0.17, 0.16, 0.1, 0.09, 0.5);
    addBall(face, brass, 0, -0.3, 0.12, 0.09, 0.1, 0.09);
    const tail = new THREE.Group();
    tail.position.set(0, 0.14, -0.6);
    body.add(tail);
    addTube(tail, hide, 0, 0.16, 0, 0.03, 0.36);
    addBall(tail, hoof, 0, 0.38, 0, 0.07, 0.1, 0.07);
    return {
      food,
      wriggle(clock, panic) {
        face.rotation.set(-0.1 + Math.sin(clock * 3.4) * 0.12 - panic * 0.4, Math.sin(clock * 1.9) * 0.3, Math.sin(clock * 5) * 0.08);
        body.scale.set(1 + Math.sin(clock * 6) * 0.025, 1 - Math.sin(clock * 6) * 0.05, 1);
        tail.rotation.z = Math.sin(clock * 8) * 0.8;
        food.position.y = 0;
      },
    };
  };

  const build = (kind: DishKind): Built => {
    if (kind === 'chicken') return chicken();
    if (kind === 'fish') return fish();
    if (kind === 'steak') return steak();
    if (kind === 'flock') return flock();
    return kind === 'shark' ? shark() : cow();
  };

  const make = (kind: DishKind): DishModel => {
    const group = new THREE.Group();
    const lift = new THREE.Group();
    group.add(lift);
    const plateMesh = new THREE.Mesh(plateShape, china);
    plateMesh.castShadow = true;
    plateMesh.receiveShadow = true;
    lift.add(plateMesh);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.02, 6, 32).rotateX(Math.PI / 2), rim);
    band.position.y = 0.135;
    lift.add(band);
    const built = build(kind);
    bake(built.food);
    // The food grows through the round and the plate does not, which is the joke.
    const portion = new THREE.Group();
    portion.position.y = 0.06;
    portion.add(built.food);
    lift.add(portion);
    const shadow = new THREE.Mesh(shadowShape, shadowSkin);
    shadow.position.y = 0.015;
    group.add(shadow);
    scene.add(group);
    return {
      kind,
      group,
      pose(plate, clock) {
        const seed = plate.id * 1.7;
        const flying = plate.state !== 'coming';
        built.wriggle(clock * (flying ? 1.7 : 1) + seed, flying || plate.push > 0 ? 1 : 0);
        group.position.set(plate.x, PASS_TOP, plate.z);
        lift.position.set(0, plate.y, 0);
        lift.rotation.set(0, 0, 0);
        lift.scale.setScalar(1);
        portion.scale.setScalar(plate.size);
        shadow.visible = plate.state !== 'escaped';
        shadow.scale.setScalar(Math.max(0.5, 1 - plate.y * 0.35));
        // A chef throws it over his shoulder: up, down on the steel with a squash, and off it goes.
        const thrown = plate.state === 'coming' && !plate.giant ? Math.min(1, plate.age / 0.3) : 1;
        if (thrown < 1) lift.position.y += Math.sin(thrown * Math.PI) * 0.7;
        if (plate.giant) {
          // Rump first, so what he slaps is the back of a cow. She squashes when she lands and at every slap.
          const landed = plate.state === 'coming' && plate.y <= 0 ? Math.max(0, 1 - plate.age / 0.35) : 0;
          const hit = plate.state === 'coming' ? plate.push : 0;
          group.position.z += 1.8;
          lift.scale.set(3.6 * (1 + landed * 0.2), 2.5 * (1 - landed * 0.45 + hit * 0.12), 2.9 * (1 - hit * 0.2));
          lift.rotation.set(hit * 0.16, 0, Math.sin(clock * 34) * hit * 0.06);
          shadow.scale.setScalar(plate.y > 0 ? 1 + 1.6 * 1.4 * Math.min(1, plate.age / COW_FALL) : 3);
          if (flying) lift.rotation.set(-plate.age * 7, plate.age * 2, 0);
          return;
        }
        if (plate.state === 'flung') {
          lift.rotation.set(plate.age * 11, plate.age * 4, Math.sin(seed) * plate.age * 5);
          // Flattened by the hand, then long with speed.
          const flat = Math.max(0, 1 - plate.age / 0.1);
          lift.scale.set(1 + flat * 0.55, 1 - flat * 0.5, 1 + flat * 0.2);
        } else if (plate.push > 0) lift.rotation.set(plate.push * 0.05, 0, Math.sin(clock * 40) * plate.push * 0.02);
        else if (plate.hop >= 0) lift.rotation.set(0, 0, Math.sin(plate.hop * Math.PI * 2) * 0.35);
        else {
          lift.rotation.z = Math.sin(clock * 17 + seed) * 0.045 + (1 - thrown) * 0.5;
          const squash = plate.state === 'coming' && thrown >= 1 ? Math.max(0, 1 - (plate.age - 0.3) / 0.22) : 0;
          lift.scale.set(1 + squash * 0.3, 1 - squash * 0.35, 1 + squash * 0.3);
        }
      },
    };
  };

  const spare: DishModel[] = [];
  const used = new Map<number, DishModel>();
  // A few of each before play, so the first of a kind does not stall a frame.
  for (const kind of ['chicken', 'chicken', 'chicken', 'fish', 'fish', 'steak', 'steak', 'flock', 'flock', 'flock', 'flock', 'shark', 'shark', 'cow', 'cow'] as DishKind[]) {
    const model = make(kind);
    model.group.visible = false;
    spare.push(model);
  }
  const release = (id: number): void => {
    const model = used.get(id);
    if (!model) return;
    model.group.visible = false;
    model.group.scale.setScalar(1);
    used.delete(id);
    spare.push(model);
  };
  return {
    get(plate) {
      const known = used.get(plate.id);
      if (known) return known;
      const at = spare.findIndex((model) => model.kind === plate.kind);
      const model = at >= 0 ? spare.splice(at, 1)[0] : make(plate.kind);
      model.group.visible = true;
      used.set(plate.id, model);
      return model;
    },
    release,
    clear() { for (const id of [...used.keys()]) release(id); },
  };
}
