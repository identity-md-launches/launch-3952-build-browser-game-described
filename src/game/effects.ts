// The answer to a hit, in light: a comic star, a ring that runs out from it and
// a flash on everything near. Also the rings of a scream.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { burstStar, shockRing } from './textures';

export interface Effects {
  /** A slap landed here. size 1 for a plate, more for a cow. */
  pow(at: THREE.Vector3, size: number): void;
  /** Rings out of his mouth, one after another. */
  scream(at: THREE.Vector3, count: number): void;
  /** A ring along the pass, from something heavy. */
  thump(at: THREE.Vector3): void;
  update(dt: number, camera: THREE.Camera): void;
}

interface Card {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  /** Seconds since it appeared, below zero while it waits its turn. */
  age: number;
  span: number;
  from: number;
  to: number;
  turn: number;
  /** Flat on the pass, not facing the camera. */
  flat: boolean;
}

export function createEffects(kit: Kit, scene: THREE.Scene): Effects {
  const square = new THREE.PlaneGeometry(1, 1);
  const deck = (map: THREE.Texture, count: number, color: number): Card[] => {
    const cards: Card[] = [];
    for (let i = 0; i < count; i += 1) {
      const material = new THREE.MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false });
      const mesh = new THREE.Mesh(square, material);
      mesh.visible = false;
      mesh.renderOrder = 5;
      scene.add(mesh);
      cards.push({ mesh, material, age: 9, span: 1, from: 0, to: 1, turn: 0, flat: false });
    }
    return cards;
  };
  const stars = deck(burstStar(kit), 5, 0xffffff);
  for (const star of stars) star.material.color.multiplyScalar(1.2);
  const rings = deck(shockRing(kit), 9, 0xffd8a0);
  let nextStar = 0;
  let nextRing = 0;
  const flash = new THREE.PointLight(0xfff0b0, 0, 8, 1.3);
  scene.add(flash);
  let bright = 0;

  const deal = (card: Card, at: THREE.Vector3, wait: number, span: number, from: number, to: number, flat: boolean): void => {
    card.mesh.position.copy(at);
    card.age = -wait;
    card.span = span;
    card.from = from;
    card.to = to;
    card.flat = flat;
    card.turn = Math.random() * 6.28;
  };
  const ring = (at: THREE.Vector3, wait: number, span: number, from: number, to: number, flat: boolean): void => {
    deal(rings[nextRing], at, wait, span, from, to, flat);
    nextRing = (nextRing + 1) % rings.length;
  };

  return {
    pow(at, size) {
      deal(stars[nextStar], at, 0, 0.17 + size * 0.03, 0.7 * size, 1.9 * size, false);
      nextStar = (nextStar + 1) % stars.length;
      ring(at, 0.02, 0.26, 0.8 * size, 3 * size, false);
      flash.position.copy(at);
      // Held off a little, and further from something as big and white as a cow, so that it lights and does not bleach.
      flash.position.y += 0.9 + size * 0.5;
      flash.position.z += 0.6;
      bright = kit.reducedMotion ? 4 : 10;
    },
    scream(at, count) { for (let i = 0; i < count; i += 1) ring(at, i * 0.13, 0.55, 0.5, 7 + count, false); },
    thump(at) { for (let i = 0; i < 3; i += 1) ring(at, i * 0.08, 0.5, 2, 9, true); },
    update(dt, camera) {
      bright = Math.max(0, bright - bright * dt * 13 - dt * 4);
      flash.intensity = bright;
      for (const cards of [stars, rings]) {
        for (const card of cards) {
          card.age += dt;
          const through = card.age / card.span;
          card.mesh.visible = through >= 0 && through < 1;
          if (!card.mesh.visible) continue;
          if (card.flat) card.mesh.rotation.set(-Math.PI / 2, 0, 0);
          else { card.mesh.quaternion.copy(camera.quaternion); card.mesh.rotateZ(card.turn); }
          const ease = 1 - (1 - through) * (1 - through);
          card.mesh.scale.setScalar(card.from + (card.to - card.from) * ease);
          card.material.opacity = Math.min(1, (1 - through) * (cards === stars ? 2.4 : 0.9));
        }
      }
    },
  };
}
