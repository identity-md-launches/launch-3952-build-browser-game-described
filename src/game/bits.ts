// Flying bits: juice, feathers, scales and the steam out of Gordon's ears.
// One instanced mesh, so a hundred of them cost one draw.
import * as THREE from 'three';

export interface Bits {
  burst(at: THREE.Vector3, color: number, count: number, speed: number, size: number): void;
  steam(at: THREE.Vector3, side: number): void;
  update(dt: number): void;
}

interface Bit { life: number; span: number; size: number; grow: number; fall: number; at: THREE.Vector3; go: THREE.Vector3 }

export function createBits(scene: THREE.Scene, most: number): Bits {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }), most);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const list: Bit[] = [];
  const tint = new THREE.Color();
  const pose = new THREE.Object3D();
  for (let i = 0; i < most; i += 1) {
    list.push({ life: 0, span: 1, size: 0, grow: 0, fall: 0, at: new THREE.Vector3(), go: new THREE.Vector3() });
    mesh.setColorAt(i, tint);
  }
  let next = 0;
  const take = (color: number): Bit => {
    tint.set(color);
    mesh.setColorAt(next, tint);
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    const bit = list[next];
    next = (next + 1) % most;
    return bit;
  };
  return {
    burst(at, color, count, speed, size) {
      for (let i = 0; i < count; i += 1) {
        const bit = take(color);
        bit.span = bit.life = 0.35 + Math.random() * 0.4;
        bit.size = size * (0.5 + Math.random());
        bit.grow = 0;
        bit.fall = 13;
        bit.at.copy(at);
        const turn = Math.random() * Math.PI * 2;
        bit.go.set(Math.cos(turn) * speed * Math.random(), speed * (0.4 + Math.random() * 0.8), Math.sin(turn) * speed * Math.random());
      }
    },
    steam(at, side) {
      const bit = take(0xffffff);
      bit.span = bit.life = 0.5 + Math.random() * 0.25;
      bit.size = 0.07;
      bit.grow = 0.32;
      bit.fall = -1.5;
      bit.at.copy(at);
      bit.go.set(side * (3 + Math.random()), 0.8 + Math.random(), 0);
    },
    update(dt) {
      list.forEach((bit, i) => {
        bit.life = Math.max(0, bit.life - dt);
        bit.go.y -= bit.fall * dt;
        bit.at.addScaledVector(bit.go, dt);
        const left = bit.life / bit.span;
        pose.position.copy(bit.at);
        pose.scale.setScalar(bit.life > 0 ? (bit.size + bit.grow * (1 - left)) * Math.min(1, left * 2.5) : 0);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
