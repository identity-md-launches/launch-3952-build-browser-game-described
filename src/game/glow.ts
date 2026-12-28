// The last touch on the picture: whatever is brighter than white glows. Lamps,
// flames, the star of a hit, his hands on a streak. It is skipped on low quality,
// and given up for good on a machine that cannot draw it fast enough.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

export interface Glow {
  render(renderer: THREE.WebGLRenderer): void;
  /** Told how long each frame took, to know when to stop. */
  watch(dt: number): void;
}

/**
 * One glint off a swinging pan can be a thousand times brighter than white, and the glow would smear it over
 * half the picture. So nothing goes into it brighter than this, and nothing that is not a number.
 */
const CAP = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: [
    'uniform sampler2D tDiffuse;',
    'varying vec2 at;',
    'void main() {',
    '  vec4 c = texture2D(tDiffuse, at);',
    '  bool sound = c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0;',
    '  gl_FragColor = vec4(sound ? min(c.rgb, vec3(2.5)) : vec3(0.0), 1.0);',
    '}',
  ].join(' '),
};

/** Below about 34 frames a second for this many seconds, the glow is dropped. */
const SLOW_FRAME = 1 / 34;
const PATIENCE = 2.5;

export function createGlow(kit: Kit, scene: THREE.Scene, camera: THREE.Camera): Glow {
  const size = new THREE.Vector2();
  let composer: EffectComposer | null = null;
  let wide = 0;
  let high = 0;
  let mean = 1 / 60;
  let slowFor = 0;
  let off = false;
  return {
    watch(dt) {
      if (off || dt <= 0) return;
      mean += (dt - mean) * 0.05;
      slowFor = mean > SLOW_FRAME ? slowFor + dt : 0;
      if (slowFor < PATIENCE) return;
      off = true;
      composer?.dispose();
      composer = null;
    },
    render(renderer) {
      if (off || kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (!composer) {
        const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 2 });
        composer = new EffectComposer(renderer, target);
        composer.setPixelRatio(1);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new ShaderPass(CAP));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.22, 0.35, 1.25));
        composer.addPass(new OutputPass());
      }
      if (size.x !== wide || size.y !== high) { wide = size.x; high = size.y; composer.setSize(wide, high); }
      composer.render();
    },
  };
}
