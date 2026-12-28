// The room: a steel pass down the middle, stoves either side, and at the far
// end the opening into the dining room, a step up and much better lit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { DINER_FLOOR } from './crew';
import { addBall, addBox, addEyes, addSpike, addTube, bake, matte } from './parts';
import { END_Z, LANES, PASS_TOP, SPAWN_Z, ZONE_Z } from './rules';
import { cloth, handPad, mottled, sign, steel, stencil, tiles } from './textures';

export interface Kitchen {
  /** heat: 0 to 1, how angry the room is. hot: the lane a slap would hit now, 3 for all, or -1. wild: 0 to 1, how far the food is out of hand. */
  update(dt: number, heat: number, hot: number, wild: number): void;
  /** Lights the lane pad for a moment after a slap, or all of them for lane 3, and the sign with it. */
  strike(lane: number): void;
}

const WALL_Z = -5.4;

/** What every shiny thing reflects: a warm room with two strip lights over it. Flat colours, so it is quick to make. */
function reflections(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x6a4a40);
  const card = (color: number, bright: number, w: number, h: number, x: number, y: number, z: number): void => {
    const skin = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    skin.color.set(color).multiplyScalar(bright);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), skin);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  card(0xfff2dc, 7, 7, 1.6, -3, 5, 1);
  card(0xfff2dc, 7, 7, 1.6, 3, 5, -2);
  card(0xffc070, 3, 6, 3, 0, 1.5, -6);
  card(0xd8e4ff, 1.6, 8, 4, 0, 2, 7);
  card(0x3a1c18, 1, 14, 14, 0, -4, 0.01);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  return texture;
}

export function buildKitchen(kit: Kit, scene: THREE.Scene): Kitchen {
  scene.background = new THREE.Color(0x2a1418);
  scene.fog = new THREE.Fog(0x2a1418, 20, 40);
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.55;

  const metal = new THREE.MeshStandardMaterial({ color: 0xffffff, map: steel(kit, 2, 3), roughness: 0.36, metalness: 0.45 });
  const metalDark = new THREE.MeshStandardMaterial({ color: 0x7b848d, map: steel(kit, 1, 1), roughness: 0.45, metalness: 0.5 });
  const floorSkin = matte(0xffffff, 0.45, tiles(kit, '#d9d2c2', '#8d2f2b', '#5a4a40', 9, 9));
  const wallSkin = matte(0xffffff, 0.35, tiles(kit, '#e9efe9', '#dfe8e4', '#9fb0ac', 3, 6));
  const carpet = matte(0xffffff, 0.95, cloth(kit, '#8e1f35', 14, 10));
  const paper = matte(0xffffff, 0.9, cloth(kit, '#e7b765', 8, 3));
  const wood = matte(0x6b3d22, 0.6, cloth(kit, '#ffffff', 1, 6));

  const slab = (material: THREE.Material, w: number, d: number, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), material);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  slab(floorSkin, 26, 26, 0, 0, 5);
  slab(carpet, 26, 12, 0, DINER_FLOOR, WALL_Z - 6);
  addBox(scene, wood, 0, DINER_FLOOR / 2, WALL_Z - 0.1, 26, DINER_FLOOR, 0.3, 0.02);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), paper);
  back.position.set(0, 5, -11.6);
  back.receiveShadow = true;
  scene.add(back);
  for (const x of [-4.6, 0, 4.6]) {
    addBox(scene, wood, x, 4.6, -11.5, 1.7, 1.3, 0.12, 0.03);
    addBox(scene, matte([0x3f7f8c, 0xb0532f, 0x55713a][Math.round(x / 4.6) + 1], 0.8), x, 4.6, -11.42, 1.4, 1.0, 0.1, 0.02);
  }

  // The wall between, with the opening the food must not reach.
  for (const side of [-1, 1]) addBox(scene, wallSkin, side * 8.4, 3.2, WALL_Z, 9, 6.4, 0.4, 0.04);
  addBox(scene, wallSkin, 0, 6.3, WALL_Z, 26, 1.6, 0.42, 0.04);
  for (const side of [-1, 1]) addBox(scene, wood, side * 3.85, 3, WALL_Z + 0.05, 0.28, 6, 0.6, 0.05);
  addBox(scene, wood, 0, 5.45, WALL_Z + 0.05, 8, 0.3, 0.6, 0.05);
  // The name of the place, lit up over the door.
  const lit = sign(kit, "IT'S RAW", '#3a0508', '#fff0c8');
  const neon = new THREE.MeshStandardMaterial({ color: 0xffffff, map: lit, emissive: 0xffffff, emissiveMap: lit, emissiveIntensity: 0.6, roughness: 0.5 });
  const board = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.72), neon);
  // On the beam, so that on an upright phone it hangs below the kit's top row and not behind it.
  board.position.set(0, 5.3, WALL_Z + 0.42);
  scene.add(board);

  // And on the step under it, either side of him, for the views that crop the door.
  const plaque = new THREE.MeshStandardMaterial({ map: lit, emissive: 0xffffff, emissiveMap: lit, emissiveIntensity: 0.25, roughness: 0.5 });
  for (const side of [-1, 1]) {
    const low = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.72), plaque);
    low.position.set(side * 2.55, 0.95, WALL_Z + 0.08);
    scene.add(low);
  }

  // The pass.
  const length = SPAWN_Z + 0.5 - END_Z + 0.25;
  const middle = (SPAWN_Z + 0.5 + END_Z - 0.25) / 2;
  addBox(scene, metal, 0, PASS_TOP - 0.06, middle, 4.5, 0.12, length, 0.05);
  addBox(scene, metalDark, 0, 0.46, middle, 4.1, 0.86, length - 0.4, 0.05);
  for (const side of [-1, 1]) addBox(scene, metalDark, side * 2.24, PASS_TOP + 0.03, middle, 0.08, 0.1, length, 0.03);
  for (const x of [-0.675, 0.675]) addBox(scene, metalDark, x, PASS_TOP + 0.004, middle, 0.035, 0.012, length - 0.3, 0.004);

  // And again on the steel, where every plate slides over it: the sign is out of the picture on a phone on its side.
  const name = new THREE.Mesh(
    new THREE.PlaneGeometry(3.9, 1.75).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: stencil(kit, "IT'S RAW"), transparent: true, roughness: 0.55, depthWrite: false }),
  );
  name.position.set(0, PASS_TOP + 0.008, 0.85);
  name.receiveShadow = true;
  scene.add(name);

  // One hand print per lane, where a dish can be slapped.
  const print = handPad(kit);
  const zone = ZONE_Z - END_Z;
  const pads = LANES.map((x) => {
    const material = new THREE.MeshBasicMaterial({ map: print, color: 0xffb400, transparent: true, opacity: 0.5, depthWrite: false });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.26, zone).rotateX(-Math.PI / 2), material);
    pad.position.set(x, PASS_TOP + 0.012, (ZONE_Z + END_Z) / 2);
    scene.add(pad);
    return { material, glow: 0 };
  });
  const idlePad = new THREE.Color(0xffa200);
  const hotPad = new THREE.Color(0xffff50);

  // Stoves, pots and flames down both sides.
  const flameSkin = new THREE.MeshBasicMaterial({ color: 0xffa02a });
  const copper = new THREE.MeshStandardMaterial({ color: 0xd07a42, roughness: 0.3, metalness: 0.8 });
  const flames: THREE.Mesh[] = [];
  const pots: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    addBox(scene, metalDark, side * 4.6, 0.5, 0, 1.7, 1, 9, 0.06);
    addBox(scene, metal, side * 4.6, 1.02, 0, 1.75, 0.08, 9.05, 0.03);
    for (let i = 0; i < 4; i += 1) {
      const z = -3.3 + i * 2.1;
      const pot = addTube(scene, i % 2 === 0 ? copper : metal, side * 4.5, 1.42, z, 0.44, 0.5);
      pots.push(pot);
      addBall(scene, matte([0xd84b2a, 0x74a63a, 0xe0b040, 0xb03a5a][(i + (side > 0 ? 1 : 0)) % 4], 0.5), side * 4.5, 1.6, z, 0.38, 0.16, 0.38);
      for (let k = 0; k < 5; k += 1) {
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 6), flameSkin);
        flame.position.set(side * 4.5 + Math.sin(k * 1.257) * 0.42, 1.14, z + Math.cos(k * 1.257) * 0.42);
        scene.add(flame);
        flames.push(flame);
      }
    }
  }

  // Dinner looks out of the pots, one more of them every few seconds.
  const pale = matte(0xffffff, 0.45, mottled(kit, '#f6b9a6', '#d4705f', 90));
  const eyeWhite = matte(0xffffff, 0.2);
  const eyeDark = matte(0x15100e, 0.25);
  const yellow = matte(0xf6a21a, 0.5);
  const scarlet = matte(0xe02a1c, 0.5);
  const guests = pots.map((pot, i) => {
    const guest = new THREE.Group();
    addTube(guest, pale, 0, 0.1, 0, 0.13, 0.7);
    addBall(guest, pale, 0, 0.5, 0, 0.25, 0.24, 0.24);
    addEyes(guest, eyeWhite, eyeDark, 0.57, 0.2, 0.13, 0.11, 0.42);
    const bill = addSpike(guest, yellow, 0, 0.46, 0.32, 0.08, 0.22);
    bill.rotation.x = Math.PI / 2;
    for (let k = 0; k < 3; k += 1) addBall(guest, scarlet, 0, 0.74, 0.1 - k * 0.1, 0.06, 0.1, 0.07);
    bake(guest);
    guest.visible = false;
    guest.position.set(pot.position.x, 0, pot.position.z);
    scene.add(guest);
    return { guest, up: 0, turn: pot.position.x > 0 ? -0.9 : 0.9, order: (i * 3) % pots.length };
  });

  // Light: a warm key with the shadows, a red rim that grows with his temper, a bright dining room.
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x6a3a30, 1.15));
  const key = new THREE.DirectionalLight(0xffe6c4, 2.5);
  key.position.set(4.5, 10, 6.5);
  key.target.position.set(0, 0.5, -1.5);
  key.castShadow = true;
  const size = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(size, size);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -7;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 24;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target);
  const dining = new THREE.PointLight(0xffd08a, 60, 14, 1.6);
  dining.position.set(0, 5.4, -7.8);
  scene.add(dining);
  const temper = new THREE.PointLight(0xff2a10, 0, 9, 1.4);
  temper.position.set(0, 3.2, -1.6);
  scene.add(temper);

  let clock = 0;
  let buzz = 0;
  return {
    strike(lane) {
      pads.forEach((pad, i) => { if (lane === 3 || lane === i) pad.glow = 1; });
      buzz = 1;
    },
    update(dt, heat, hot, wild) {
      clock += dt;
      buzz = Math.max(0, buzz - dt * 4);
      neon.emissiveIntensity = 0.55 + heat * 0.35 + buzz * (kit.reducedMotion ? 0.2 : 0.8);
      for (const one of guests) {
        const want = wild * (guests.length + 0.5) > one.order + 1 ? 1 : 0;
        one.up += (want - one.up) * Math.min(1, dt * 7);
        one.guest.visible = one.up > 0.02;
        one.guest.position.y = 0.95 + one.up * 0.72 + Math.sin(clock * 6 + one.order) * 0.07 * one.up;
        one.guest.rotation.set(0, one.turn + Math.sin(clock * 3 + one.order * 2) * 0.5, Math.sin(clock * 9 + one.order) * 0.12);
      }
      pads.forEach((pad, i) => {
        const want = i === hot || hot === 3 ? 1 : 0;
        pad.glow = Math.max(want, pad.glow - dt * 5);
        pad.material.opacity = 0.62 + pad.glow * 0.38;
        pad.material.color.copy(idlePad).lerp(hotPad, pad.glow);
      });
      flames.forEach((flame, i) => { flame.scale.set(1, 0.8 + Math.sin(clock * 17 + i * 1.3) * 0.25 + heat * 1.5 + wild * 1.1, 1 + wild * 0.3); });
      pots.forEach((pot, i) => { pot.rotation.z = Math.sin(clock * 21 + i) * (0.012 + heat * 0.03 + wild * 0.05); });
      temper.intensity = heat * (22 + (kit.reducedMotion ? 0 : Math.sin(clock * 9) * 7));
    },
  };
}
