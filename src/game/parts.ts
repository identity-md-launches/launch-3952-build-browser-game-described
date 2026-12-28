// Small helpers for building characters out of simple shapes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const ball = new THREE.SphereGeometry(1, 16, 11);
const tube = new THREE.CylinderGeometry(1, 1, 1, 16);
const spike = new THREE.ConeGeometry(1, 1, 8);

export function matte(color: number, roughness = 0.75, map: THREE.Texture | null = null): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({ color, roughness });
  if (map) material.map = map;
  return material;
}

function place(mesh: THREE.Mesh, parent: THREE.Object3D, x: number, y: number, z: number, across: number): THREE.Mesh {
  mesh.position.set(x, y, z);
  // Eyes, buttons and creases throw no shadow anyone would see.
  mesh.castShadow = across > 0.24;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function addBall(parent: THREE.Object3D, material: THREE.Material, x: number, y: number, z: number, rx: number, ry = rx, rz = rx): THREE.Mesh {
  const mesh = place(new THREE.Mesh(ball, material), parent, x, y, z, rx + ry);
  mesh.scale.set(rx, ry, rz);
  return mesh;
}

export function addTube(parent: THREE.Object3D, material: THREE.Material, x: number, y: number, z: number, radius: number, length: number): THREE.Mesh {
  const mesh = place(new THREE.Mesh(tube, material), parent, x, y, z, radius + length / 2);
  mesh.scale.set(radius, length, radius);
  return mesh;
}

export function addSpike(parent: THREE.Object3D, material: THREE.Material, x: number, y: number, z: number, radius: number, length: number): THREE.Mesh {
  const mesh = place(new THREE.Mesh(spike, material), parent, x, y, z, radius + length / 2);
  mesh.scale.set(radius, length, radius);
  return mesh;
}

export function addBox(parent: THREE.Object3D, material: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, round = 0.12): THREE.Mesh {
  const corner = Math.min(round, w / 2.1, h / 2.1, d / 2.1);
  return place(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, corner), material), parent, x, y, z, Math.min(w, h) * 2);
}

/** Two white eyes with pupils, as one group. Returns it so a character can blink or stare. */
export function addEyes(parent: THREE.Object3D, white: THREE.Material, dark: THREE.Material, y: number, z: number, apart: number, size: number, pupil = 0.45): THREE.Group {
  const eyes = new THREE.Group();
  eyes.position.set(0, y, z);
  for (const side of [-1, 1]) {
    addBall(eyes, white, side * apart, 0, 0, size, size, size * 0.7);
    addBall(eyes, dark, side * apart, 0, size * 0.55, size * pupil, size * pupil, size * 0.3);
  }
  parent.add(eyes);
  return eyes;
}

/**
 * Joins the pieces of a character that never move against each other: in every group, all the shapes of one
 * material become one. A whole cow is then a handful of draws and not forty. keep: pieces that are moved on their own.
 */
export function bake(root: THREE.Object3D, keep: THREE.Object3D[] = []): void {
  const groups: THREE.Object3D[] = [];
  root.traverse((part) => { if (!(part instanceof THREE.Mesh)) groups.push(part); });
  for (const group of groups) {
    const byMaterial = new Map<THREE.Material, THREE.Mesh[]>();
    for (const part of group.children) {
      if (!(part instanceof THREE.Mesh) || part.children.length > 0 || keep.includes(part)) continue;
      const material = part.material as THREE.Material;
      const list = byMaterial.get(material) ?? [];
      list.push(part);
      byMaterial.set(material, list);
    }
    for (const [material, list] of byMaterial) {
      if (list.length < 2) continue;
      const shapes = list.map((mesh) => {
        mesh.updateMatrix();
        const from = mesh.geometry as THREE.BufferGeometry;
        return (from.index ? from.toNonIndexed() : from.clone()).applyMatrix4(mesh.matrix);
      });
      const joined = mergeGeometries(shapes);
      if (!joined) continue;
      const mesh = new THREE.Mesh(joined, material);
      mesh.castShadow = list.some((one) => one.castShadow);
      mesh.receiveShadow = true;
      group.remove(...list);
      group.add(mesh);
    }
  }
}
