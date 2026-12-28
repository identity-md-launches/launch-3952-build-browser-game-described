// The camera: fixed, looking down the pass at Gordon from the chefs' end. It
// is set back for the shape of the view so that all three lanes and his head
// fit, on a desktop and on a phone either way up.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export interface View {
  camera: THREE.PerspectiveCamera;
  fit(width: number, height: number): void;
  /** On the title and end screens a card stands on the left of a wide view and across an upright one: he moves out from behind it. */
  aside(on: boolean): void;
  shake(force: number): void;
  /** Jumps a little closer and settles back, at a hit. */
  punch(force: number): void;
  /** 0 to 1: moves in on him, for the end of a lost round. */
  close(amount: number): void;
  update(dt: number, rage: number): void;
  /** Where a place in the room is in the view, 0 to 1 across and down. */
  project(at: THREE.Vector3): { x: number; y: number };
}

interface Shot { from: THREE.Vector3; to: THREE.Vector3 }

const FOV = 40;

/** What must be in the picture: the top of his hair, his hands at either end of his walk, and the chefs. */
const HEAD = new THREE.Vector3(0, 4.3, -3.75);
const SIDES = [new THREE.Vector3(2.5, 2.6, -3.75), new THREE.Vector3(1.95, 1.0, 4.6)];
const AIM_Y = 1.4;
const FEET = new THREE.Vector3(0, 0.75, 4.65);

export function createView(kit: Kit): View {
  const camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.1, 80);
  const shot: Shot = { from: new THREE.Vector3(0, 7, 11), to: new THREE.Vector3(0, 1.4, -1.2) };
  const point = new THREE.Vector3();
  const look = new THREE.Vector3();
  let trauma = 0;
  let clock = 0;
  let push = 0;
  let kick = 0;
  let near = 0;
  let wide = true;
  let slide = 0;
  let lift = 0;
  let away = 0;
  let gone = 0;
  return {
    camera,
    fit(width, height) {
      const aspect = width / Math.max(1, height);
      wide = aspect > 1.05;
      // How upright the view is, 0 for a desktop to 1 for a phone held up. A tall view looks down more steeply.
      const tall = Math.min(1, Math.max(0, (1.25 - aspect) / 0.75));
      const pitch = 0.46 + tall * 0.24;
      // The shouting has the top of a tall view and the kit's read-outs have the bottom.
      const roof = 0.84 - tall * 0.31;
      const floor = -0.97 + tall * 0.28;
      const half = Math.tan((FOV * Math.PI) / 360);
      const up = Math.cos(pitch);
      const back = Math.sin(pitch);
      // How far down the view a place is, and how far across, from a camera at this distance.
      const down = (at: THREE.Vector3, z: number, distance: number): number => {
        const y = at.y - AIM_Y;
        const along = at.z - z;
        return (y * up - along * back) / ((distance - y * back - along * up) * half);
      };
      const across = (at: THREE.Vector3, z: number, distance: number): number =>
        at.x / ((distance - (at.y - AIM_Y) * back - (at.z - z) * up) * half * aspect);
      let distance = 8;
      let z = 0;
      for (; distance < 60; distance += 0.25) {
        // Slide the aim along the pass until the chefs stand on the bottom line, then see if his hair fits.
        let low = -8;
        let high = 8;
        for (let i = 0; i < 18; i += 1) {
          z = (low + high) / 2;
          if (down(FEET, z, distance) < floor) low = z; else high = z;
        }
        if (down(HEAD, z, distance) <= roof && SIDES.every((at) => across(at, z, distance) < 0.97)) break;
      }
      shot.to.set(0, AIM_Y, z);
      shot.from.set(0, AIM_Y + back * distance, z + up * distance);
      slide = half * aspect * distance * 0.42;
      lift = (half * distance * 0.33) / back;
    },
    aside(on) { away = on ? 1 : 0; },
    shake(force) { if (!kit.reducedMotion) trauma = Math.min(1, trauma + force); },
    punch(force) { if (!kit.reducedMotion) kick = Math.min(1, kick + force); },
    close(amount) { near = kit.reducedMotion ? 0 : amount; },
    update(dt, rage) {
      clock += dt;
      trauma = Math.max(0, trauma - dt * 2.6);
      push += ((kit.reducedMotion ? 0 : rage) - push) * Math.min(1, dt * 3);
      kick = Math.max(0, kick - dt * 6);
      const jolt = trauma * trauma * 0.34;
      camera.position.copy(shot.from).lerp(shot.to, push * 0.05 + kick * 0.05 + near * (wide ? 0.16 : 0.08));
      gone += (away - gone) * (kit.reducedMotion || dt === 0 ? 1 : Math.min(1, dt * 7));
      look.copy(shot.to);
      const left = wide ? gone * slide : 0;
      const up = wide ? 0 : gone * lift;
      look.x -= left;
      look.z += up;
      camera.position.x += Math.sin(clock * 67) * jolt - left;
      camera.position.z += up;
      camera.position.y += Math.sin(clock * 83 + 1) * jolt;
      camera.lookAt(look);
      camera.rotateZ(Math.sin(clock * 59 + 2) * jolt * 0.12);
    },
    project(at) {
      point.copy(at).project(camera);
      return { x: point.x * 0.5 + 0.5, y: 0.5 - point.y * 0.5 };
    },
  };
}
