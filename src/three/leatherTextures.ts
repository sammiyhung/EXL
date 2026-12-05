import * as THREE from 'three';

export interface LeatherTextures {
  albedoMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface HardwareTextureSet {
  brushedNormal: THREE.CanvasTexture;
  claspPlateMap: THREE.CanvasTexture;
  claspPlateNormal: THREE.CanvasTexture;
  dispose: () => void;
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Generates seamless procedural pebbled calfskin heightfield + normal + roughness + base grain maps.
 * Zero external files / zero 404s.
 */
export function createProceduralLeatherTextures(maxAnisotropy: number): LeatherTextures {
  const size = 512;
  const cells = 34;

  // Precompute heightfield for pebble leather grain
  const height = new Float32Array(size * size);

  for (let py = 0; py < size; py++) {
    const gy = (py / size) * cells;
    const cy = Math.floor(gy);
    for (let px = 0; px < size; px++) {
      const gx = (px / size) * cells;
      const cx = Math.floor(gx);

      let minD1 = 999;
      let minD2 = 999;
      let cellTone = 0.5;

      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const nx = (cx + ox + cells) % cells;
          const ny = (cy + oy + cells) % cells;
          const rx = cx + ox + 0.18 + hash2d(nx, ny) * 0.64;
          const ry = cy + oy + 0.18 + hash2d(nx + 43, ny + 19) * 0.64;
          const dx = gx - rx;
          const dy = gy - ry;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < minD1) {
            minD2 = minD1;
            minD1 = d;
            cellTone = hash2d(nx + 9, ny + 71);
          } else if (d < minD2) {
            minD2 = d;
          }
        }
      }

      // Crease valley between pebbles + rounded dome crown + fine pore micro-noise
      const edge = Math.min(1, Math.max(0, (minD2 - minD1) * 2.3));
      const dome = Math.pow(edge, 0.52) * (0.85 + cellTone * 0.18);
      const finePore = (hash2d(px * 0.7, py * 0.7) - 0.5) * 0.08;
      height[py * size + px] = Math.max(0, Math.min(1, dome + finePore));
    }
  }

  // 1. Albedo micro-variation texture (neutral warm luminance multiplier so material.color tints cleanly)
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;
  const aImg = aCtx.createImageData(size, size);

  // 2. Tangent-space normal map
  const normCanvas = document.createElement('canvas');
  normCanvas.width = size;
  normCanvas.height = size;
  const nCtx = normCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);

  // 3. Roughness map (creases rougher ~0.72, pebble crowns slightly burnished ~0.38)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);

  const strength = 3.2;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const idx = y * size + x;
      const p = idx * 4;

      const h = height[idx];
      // Subtle shading inside leather valleys
      const shade = Math.round(192 + h * 63);
      aImg.data[p] = shade;
      aImg.data[p + 1] = Math.round(shade * 0.985);
      aImg.data[p + 2] = Math.round(shade * 0.96);
      aImg.data[p + 3] = 255;

      // Finite-difference normal
      const dx = (height[y * size + xp] - height[y * size + xm]) * strength;
      const dy = (height[yp * size + x] - height[ym * size + x]) * strength;
      const len = Math.sqrt(dx * dx + dy * dy + 1);
      const nx = (-dx / len) * 0.5 + 0.5;
      const ny = (-dy / len) * 0.5 + 0.5;
      const nz = (1 / len) * 0.5 + 0.5;
      nImg.data[p] = Math.round(nx * 255);
      nImg.data[p + 1] = Math.round(ny * 255);
      nImg.data[p + 2] = Math.round(nz * 255);
      nImg.data[p + 3] = 255;

      // Roughness value (100..195)
      const rVal = Math.round(192 - h * 88);
      rImg.data[p] = rVal;
      rImg.data[p + 1] = rVal;
      rImg.data[p + 2] = rVal;
      rImg.data[p + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const configureRepeat = (tex: THREE.CanvasTexture, isColor: boolean) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.2, 3.2);
    tex.anisotropy = maxAnisotropy;
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  const albedoMap = configureRepeat(new THREE.CanvasTexture(albedoCanvas), true);
  const normalMap = configureRepeat(new THREE.CanvasTexture(normCanvas), false);
  const roughnessMap = configureRepeat(new THREE.CanvasTexture(roughCanvas), false);

  return {
    albedoMap,
    normalMap,
    roughnessMap,
    dispose: () => {
      albedoMap.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates brushed directional metal normal map + engraved EXL clasp plate map.
 */
export function createHardwareTextures(maxAnisotropy: number): HardwareTextureSet {
  // Brushed metal streaks
  const bSize = 256;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = bSize;
  bCanvas.height = bSize;
  const bCtx = bCanvas.getContext('2d')!;
  bCtx.fillStyle = 'rgb(128,128,255)';
  bCtx.fillRect(0, 0, bSize, bSize);

  for (let y = 0; y < bSize; y++) {
    const streak = 116 + Math.floor(hash2d(y, 17) * 24);
    bCtx.fillStyle = `rgb(128, ${streak}, 255)`;
    bCtx.fillRect(0, y, bSize, 1);
  }

  const brushedNormal = new THREE.CanvasTexture(bCanvas);
  brushedNormal.wrapS = THREE.RepeatWrapping;
  brushedNormal.wrapT = THREE.RepeatWrapping;
  brushedNormal.repeat.set(2, 2);
  brushedNormal.anisotropy = maxAnisotropy;

  // Engraved EXL Clasp Plate (Albedo + Height -> Normal)
  const pSize = 512;
  const pCanvas = document.createElement('canvas');
  pCanvas.width = pSize;
  pCanvas.height = pSize;
  const pCtx = pCanvas.getContext('2d')!;

  pCtx.fillStyle = '#EAE0CE';
  pCtx.fillRect(0, 0, pSize, pSize);

  // Fine hairline border
  pCtx.strokeStyle = '#6D5232';
  pCtx.lineWidth = 8;
  pCtx.strokeRect(32, 32, pSize - 64, pSize - 64);

  // Engraved EXL monogram
  pCtx.fillStyle = '#4A341C';
  pCtx.font = '600 132px "Cormorant Garamond", Georgia, serif';
  pCtx.textAlign = 'center';
  pCtx.textBaseline = 'middle';
  pCtx.fillText('EXL', pSize / 2, pSize / 2 - 14);

  pCtx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  pCtx.fillStyle = '#5D4428';
  pCtx.fillText('EXCEPTIONAL LEATHER', pSize / 2, pSize / 2 + 86);

  const claspPlateMap = new THREE.CanvasTexture(pCanvas);
  claspPlateMap.colorSpace = THREE.SRGBColorSpace;
  claspPlateMap.anisotropy = maxAnisotropy;

  // Matching bump/normal canvas
  const pnCanvas = document.createElement('canvas');
  pnCanvas.width = pSize;
  pnCanvas.height = pSize;
  const pnCtx = pnCanvas.getContext('2d')!;
  pnCtx.fillStyle = 'rgb(128,128,255)';
  pnCtx.fillRect(0, 0, pSize, pSize);
  pnCtx.strokeStyle = 'rgb(100,100,200)';
  pnCtx.lineWidth = 8;
  pnCtx.strokeRect(32, 32, pSize - 64, pSize - 64);

  const claspPlateNormal = new THREE.CanvasTexture(pnCanvas);
  claspPlateNormal.anisotropy = maxAnisotropy;

  return {
    brushedNormal,
    claspPlateMap,
    claspPlateNormal,
    dispose: () => {
      brushedNormal.dispose();
      claspPlateMap.dispose();
      claspPlateNormal.dispose();
    },
  };
}

/**
 * Generates soft radial contact shadow texture for grounding the bag on its plinth.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(6, 4, 3, 0.72)');
  grad.addColorStop(0.5, 'rgba(6, 4, 3, 0.34)');
  grad.addColorStop(1, 'rgba(6, 4, 3, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
