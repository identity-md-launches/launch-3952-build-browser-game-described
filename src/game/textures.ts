// Every surface is drawn here on a canvas from the kit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

type Pen = CanvasRenderingContext2D;

function draw(kit: Kit, width: number, height: number, paint: (pen: Pen) => void): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const pen = canvas.getContext('2d');
  if (pen) paint(pen);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function repeat(texture: THREE.CanvasTexture, x: number, y: number): THREE.CanvasTexture {
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(x, y);
  return texture;
}

/** Square tiles with grout between them. Two colours make a checkerboard. */
export function tiles(kit: Kit, a: string, b: string, grout: string, x: number, y: number): THREE.CanvasTexture {
  return repeat(draw(kit, 256, 256, (pen) => {
    pen.fillStyle = grout;
    pen.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        pen.fillStyle = (row + col) % 2 === 0 ? a : b;
        pen.fillRect(col * 128 + 4, row * 128 + 4, 120, 120);
        pen.fillStyle = 'rgba(255,255,255,0.12)';
        pen.fillRect(col * 128 + 4, row * 128 + 4, 120, 8);
        for (let i = 0; i < 26; i += 1) {
          pen.fillStyle = `rgba(60,40,20,${0.03 + Math.random() * 0.05})`;
          pen.fillRect(col * 128 + 8 + Math.random() * 100, row * 128 + 8 + Math.random() * 100, 3 + Math.random() * 12, 2 + Math.random() * 4);
        }
      }
    }
  }), x, y);
}

/** Brushed steel: long thin scratches. */
export function steel(kit: Kit, x: number, y: number): THREE.CanvasTexture {
  return repeat(draw(kit, 256, 256, (pen) => {
    pen.fillStyle = '#cdd3d8';
    pen.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i += 1) {
      const shade = Math.random() < 0.5 ? 255 : 70;
      pen.fillStyle = `rgba(${shade},${shade},${shade},${Math.random() * 0.07})`;
      pen.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random(), 30 + Math.random() * 120);
    }
  }), x, y);
}

/** A soft weave for jackets, cloths and carpet. */
export function cloth(kit: Kit, base: string, x: number, y: number): THREE.CanvasTexture {
  return repeat(draw(kit, 128, 128, (pen) => {
    pen.fillStyle = base;
    pen.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 128; i += 4) {
      pen.fillStyle = 'rgba(0,0,0,0.06)';
      pen.fillRect(i, 0, 1, 128);
      pen.fillStyle = 'rgba(255,255,255,0.08)';
      pen.fillRect(0, i, 128, 1);
    }
  }), x, y);
}

/** Mottled surface for anything that was recently alive: a base colour with blotches. */
export function mottled(kit: Kit, base: string, spots: string, count: number): THREE.CanvasTexture {
  return draw(kit, 128, 128, (pen) => {
    pen.fillStyle = base;
    pen.fillRect(0, 0, 128, 128);
    pen.fillStyle = spots;
    for (let i = 0; i < count; i += 1) {
      pen.globalAlpha = 0.12 + Math.random() * 0.3;
      pen.beginPath();
      pen.ellipse(Math.random() * 128, Math.random() * 128, 2 + Math.random() * 7, 1 + Math.random() * 4, Math.random() * 3, 0, Math.PI * 2);
      pen.fill();
    }
    pen.globalAlpha = 1;
  });
}

/** Raw beef from above: red meat, white veins, a rim of fat. */
export function beef(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.fillStyle = '#c3202c';
    pen.fillRect(0, 0, 256, 256);
    pen.lineCap = 'round';
    for (let i = 0; i < 30; i += 1) {
      pen.strokeStyle = `rgba(255,214,206,${0.3 + Math.random() * 0.45})`;
      pen.lineWidth = 1 + Math.random() * 5;
      let x = Math.random() * 256;
      let y = Math.random() * 256;
      pen.beginPath();
      pen.moveTo(x, y);
      for (let k = 0; k < 4; k += 1) { x += Math.random() * 60 - 30; y += Math.random() * 60 - 30; pen.lineTo(x, y); }
      pen.stroke();
    }
  });
}

/** A white cow with black patches. */
export function cowhide(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.fillStyle = '#fbf6ee';
    pen.fillRect(0, 0, 256, 256);
    pen.fillStyle = '#221b1a';
    for (let i = 0; i < 9; i += 1) {
      const x = (i % 3) * 86 + 20 + Math.random() * 44;
      const y = Math.floor(i / 3) * 86 + 20 + Math.random() * 44;
      for (let k = 0; k < 5; k += 1) {
        pen.beginPath();
        pen.ellipse(x + Math.random() * 30 - 15, y + Math.random() * 30 - 15, 10 + Math.random() * 14, 8 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2);
        pen.fill();
      }
    }
  });
}

/** A comic burst: a jagged star, white inside a yellow one. */
export function burstStar(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.clearRect(0, 0, 256, 256);
    const star = (outer: number, inner: number, fill: string): void => {
      pen.beginPath();
      for (let i = 0; i < 24; i += 1) {
        const far = i % 2 === 0 ? outer * (0.82 + ((i * 7) % 5) * 0.045) : inner;
        const turn = (i / 24) * Math.PI * 2;
        pen.lineTo(128 + Math.cos(turn) * far, 128 + Math.sin(turn) * far);
      }
      pen.closePath();
      pen.fillStyle = fill;
      pen.fill();
    };
    star(126, 74, '#ff7a1a');
    star(108, 60, '#ffe04a');
    star(74, 40, '#ffffff');
  });
}

/** A thin bright ring that fades to nothing on both sides. */
export function shockRing(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    const fade = pen.createRadialGradient(128, 128, 84, 128, 128, 126);
    fade.addColorStop(0, 'rgba(255,255,255,0)');
    fade.addColorStop(0.7, 'rgba(255,255,255,0.9)');
    fade.addColorStop(1, 'rgba(255,255,255,0)');
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 256, 256);
  });
}

/** The name of the place, stencilled on the steel of the pass and worn by plates. */
export function stencil(kit: Kit, text: string): THREE.CanvasTexture {
  return draw(kit, 1024, 420, (pen) => {
    pen.clearRect(0, 0, 1024, 420);
    pen.font = "900 380px Impact, 'Arial Black', sans-serif";
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillStyle = '#c4151a';
    pen.fillText(text, 512, 222, 990);
    pen.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 260; i += 1) {
      pen.globalAlpha = 0.15 + Math.random() * 0.5;
      pen.fillRect(Math.random() * 1024, Math.random() * 420, 1 + Math.random() * 3, 10 + Math.random() * 60);
    }
    pen.globalAlpha = 1;
    pen.globalCompositeOperation = 'source-over';
  });
}

/** Fish scales. */
export function scales(kit: Kit): THREE.CanvasTexture {
  return repeat(draw(kit, 128, 128, (pen) => {
    pen.fillStyle = '#5f9fc4';
    pen.fillRect(0, 0, 128, 128);
    for (let row = 0; row < 9; row += 1) {
      for (let col = 0; col < 9; col += 1) {
        const x = col * 16 + (row % 2) * 8;
        pen.fillStyle = (row + col) % 3 === 0 ? '#8cc6df' : '#72b0d0';
        pen.beginPath();
        pen.arc(x, row * 16, 9, 0, Math.PI);
        pen.fill();
        pen.strokeStyle = 'rgba(20,50,80,0.45)';
        pen.stroke();
      }
    }
  }), 3, 2);
}

/** A sign with one or two lines of block lettering. */
export function sign(kit: Kit, text: string, paper: string, ink: string): THREE.CanvasTexture {
  return draw(kit, 1024, 160, (pen) => {
    pen.fillStyle = paper;
    pen.fillRect(0, 0, 1024, 160);
    pen.strokeStyle = ink;
    pen.lineWidth = 8;
    pen.strokeRect(12, 12, 1000, 136);
    pen.fillStyle = ink;
    pen.font = "900 104px Impact, 'Arial Black', sans-serif";
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText(text, 512, 86, 940);
  });
}

/** A notice for the wall: two small lines and one enormous word. */
export function board(kit: Kit, lines: [string, string], big: string, paper: string, ink: string): THREE.CanvasTexture {
  return draw(kit, 640, 384, (pen) => {
    pen.fillStyle = paper;
    pen.fillRect(0, 0, 640, 384);
    pen.strokeStyle = ink;
    pen.lineWidth = 14;
    pen.strokeRect(16, 16, 608, 352);
    pen.fillStyle = ink;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.font = "900 58px Impact, 'Arial Black', sans-serif";
    lines.forEach((line, i) => pen.fillText(line, 320, 72 + i * 58, 560));
    pen.font = "900 200px Impact, 'Arial Black', sans-serif";
    pen.fillText(big, 320, 262, 540);
  });
}

/** The mark on the pass where a dish can be slapped: one big hand print on a warning patch. */
export function handPad(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 448, (pen) => {
    pen.clearRect(0, 0, 256, 448);
    pen.strokeStyle = '#ffffff';
    pen.lineWidth = 10;
    pen.setLineDash([34, 20]);
    pen.strokeRect(12, 12, 232, 424);
    pen.setLineDash([]);
    pen.fillStyle = '#ffffff';
    pen.beginPath();
    pen.roundRect(78, 220, 104, 112, 34);
    pen.fill();
    pen.lineCap = 'round';
    pen.lineWidth = 25;
    const fingers = [[92, 236, 78, 142], [118, 228, 114, 112], [145, 228, 151, 118], [169, 238, 184, 150], [172, 300, 214, 246]];
    for (const [x1, y1, x2, y2] of fingers) {
      pen.beginPath();
      pen.moveTo(x1, y1);
      pen.lineTo(x2, y2);
      pen.stroke();
    }
  });
}

/** A round soft shadow. */
export function softDot(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 64, 64, (pen) => {
    const fade = pen.createRadialGradient(32, 32, 6, 32, 32, 32);
    fade.addColorStop(0, 'rgba(0,0,0,0.75)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 64, 64);
  });
}
