import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

export const MODEL_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb';

export const TOTAL_DOTS = 66_000;
const CANDIDATE_COUNT = 5 * TOTAL_DOTS; // 330,000
const VOXEL_SIZE = 0.022;
const SHADE_RADIUS = 0.03;

export interface BustPointCloudData {
  geometry: THREE.BufferGeometry;
  minNonBustX: number;
  maxNonBustX: number;
}

export async function fetchGlbWithProgress(
  url: string,
  onProgress: (ratio: number) => void,
  signal?: AbortSignal,
): Promise<ArrayBuffer> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while fetching model`);
  }

  const contentLength = Number(response.headers.get('Content-Length')) || 0;
  if (!response.body) {
    const buf = await response.arrayBuffer();
    onProgress(1);
    return buf;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      received += value.byteLength;
      const ratio =
        contentLength > 0
          ? Math.min(1, received / contentLength)
          : Math.min(0.95, received / 1_500_000);
      onProgress(ratio);
    }
  }

  const merged = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged.buffer;
}

function isLeafCandidate(x: number, y: number, z: number): boolean {
  if (x <= 0.13 || y <= 0.6) return false;
  const dx = x - 0.02;
  const dz = z + 0.06;
  return dx * dx + dz * dz > 0.035;
}

function topEdge(x: number, halfWidth: number): number {
  const u = x / halfWidth;
  return 0.378 - 0.022 * u * u;
}

function lowEdge(x: number, halfWidth: number): number {
  const u = x / halfWidth;
  const nose = x / 0.034;
  return 0.282 + 0.032 * Math.exp(-(nose * nose)) + 0.026 * u * u * u * u;
}

interface VisorDot {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  part: 3 | 4;
}

function buildVisorDots(
  candPos: Float32Array,
  candNorm: Float32Array,
): VisorDot[] {
  // Build front height map: x in [-0.32, 0.32], y in [0.2, 0.45], normal z >= 0.2
  const cellSize = 0.01;
  const minX = -0.32;
  const maxX = 0.32;
  const minY = 0.2;
  const maxY = 0.45;
  const cols = Math.ceil((maxX - minX) / cellSize) + 2;
  const rows = Math.ceil((maxY - minY) / cellSize) + 2;
  const grid = new Float32Array(cols * rows).fill(-Infinity);

  for (let i = 0; i < CANDIDATE_COUNT; i++) {
    const nz = candNorm[i * 3 + 2];
    if (nz < 0.2) continue;
    const x = candPos[i * 3];
    const y = candPos[i * 3 + 1];
    if (x < minX || x > maxX || y < minY || y > maxY) continue;
    const z = candPos[i * 3 + 2];
    const ix = Math.floor((x - minX) / cellSize);
    const iy = Math.floor((y - minY) / cellSize);
    const idx = iy * cols + ix;
    if (z > grid[idx]) {
      grid[idx] = z;
    }
  }

  const faceHeight = (x: number, y: number): number => {
    const ix = Math.floor((x - minX) / cellSize);
    const iy = Math.floor((y - minY) / cellSize);
    let maxZ = -Infinity;
    for (let dy = -1; dy <= 1; dy++) {
      const cy = iy + dy;
      if (cy < 0 || cy >= rows) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const cx = ix + dx;
        if (cx < 0 || cx >= cols) continue;
        const val = grid[cy * cols + cx];
        if (val > maxZ) maxZ = val;
      }
    }
    return maxZ;
  };

  const W = 0.215;
  const clearance = 0.028;

  let frontFace = -Infinity;
  for (let x = -0.06; x <= 0.06 + 1e-6; x += 0.01) {
    for (let y = 0.3; y <= 0.36 + 1e-6; y += 0.01) {
      const h = faceHeight(x, y);
      if (h > frontFace) frontFace = h;
    }
  }
  const front = (Number.isFinite(frontFace) ? frontFace : 0.35) + clearance;

  let wrap = Infinity;
  for (let x = -W; x <= W + 1e-6; x += 0.01) {
    if (Math.abs(x) < 0.05) continue;
    const yLo = lowEdge(x, W);
    const yHi = topEdge(x, W);
    let need = -Infinity;
    for (let y = yLo; y <= yHi + 1e-6; y += 0.005) {
      const h = faceHeight(x, y);
      if (h > need) need = h;
    }
    if (Number.isFinite(need)) {
      const candidateWrap = (front - need - 0.7 * clearance) / (x * x);
      if (candidateWrap < wrap) wrap = candidateWrap;
    }
  }
  if (!Number.isFinite(wrap) || wrap <= 0) {
    wrap = 2.4;
  }

  const dots: VisorDot[] = [];
  const jitter = (amt = 0.0014) => (Math.random() - 0.5) * amt;

  const pushSurfaceDot = (
    x: number,
    y: number,
    zOffset: number,
    part: 3 | 4,
  ) => {
    const z = front - wrap * x * x + zOffset + jitter(0.0012);
    const nx = 2 * wrap * x;
    const nz = 1;
    const invLen = 1 / Math.hypot(nx, nz);
    dots.push({
      x: x + jitter(0.0014),
      y: y + jitter(0.0014),
      z,
      nx: nx * invLen,
      ny: 0,
      nz: nz * invLen,
      part,
    });
  };

  // 950 along top bar (part 3)
  for (let i = 0; i < 950; i++) {
    const x = (Math.random() * 2 - 1) * W;
    const dy = Math.random() * Math.random() * 0.016;
    pushSurfaceDot(x, topEdge(x, W) - dy, 0.004, 3);
  }

  // 380 along lower edge (part 3)
  for (let i = 0; i < 380; i++) {
    const x = (Math.random() * 2 - 1) * W;
    pushSurfaceDot(x, lowEdge(x, W), 0.002, 3);
  }

  // 70 at each end (part 3)
  for (const side of [-1, 1] as const) {
    const x = side * W;
    const yLo = lowEdge(x, W);
    const yHi = topEdge(x, W);
    for (let i = 0; i < 70; i++) {
      const y = yLo + Math.random() * (yHi - yLo);
      pushSurfaceDot(x, y, 0, 3);
    }
  }

  // 1,500 lens dots (part 4)
  for (let i = 0; i < 1500; i++) {
    const x = (Math.random() * 2 - 1) * W;
    const yLo = lowEdge(x, W);
    const yHi = topEdge(x, W);
    const y = yLo + Math.random() * (yHi - yLo);
    pushSurfaceDot(x, y, 0, 4);
  }

  // 70 per side for arms (part 3)
  const endZ = front - wrap * W * W;
  const armY = topEdge(W, W) - 0.008;
  for (const side of [-1, 1] as const) {
    const nx = side * 0.98;
    const nz = 0.2;
    const inv = 1 / Math.hypot(nx, nz);
    for (let i = 0; i < 70; i++) {
      const t = Math.random();
      dots.push({
        x: side * (W + t * 0.03) + jitter(0.0014),
        y: armY + jitter(0.0022),
        z: endZ - t * 0.15 + jitter(0.0014),
        nx: nx * inv,
        ny: 0,
        nz: nz * inv,
        part: 3,
      });
    }
  }

  return dots;
}

function voxelThinBustCandidates(
  candPos: Float32Array,
  nonLeafIndices: number[],
  needed: number,
): number[] {
  const voxels = new Map<string, number[]>();

  for (let k = 0; k < nonLeafIndices.length; k++) {
    const idx = nonLeafIndices[k];
    const vx = Math.floor(candPos[idx * 3] / VOXEL_SIZE);
    const vy = Math.floor(candPos[idx * 3 + 1] / VOXEL_SIZE);
    const vz = Math.floor(candPos[idx * 3 + 2] / VOXEL_SIZE);
    const key = `${vx},${vy},${vz}`;
    let list = voxels.get(key);
    if (!list) {
      list = [];
      voxels.set(key, list);
    }
    list.push(idx);
  }

  const targetPool = Math.ceil(1.8 * needed);
  const counts: number[] = [];
  let maxCount = 0;
  for (const list of voxels.values()) {
    counts.push(list.length);
    if (list.length > maxCount) maxCount = list.length;
  }

  let lo = 1;
  let hi = Math.max(1, maxCount);
  let cap = hi;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    let sum = 0;
    for (let i = 0; i < counts.length; i++) {
      sum += counts[i] < mid ? counts[i] : mid;
    }
    if (sum >= targetPool) {
      cap = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }

  const pool: number[] = [];
  for (const list of voxels.values()) {
    const limit = Math.min(list.length, cap);
    for (let i = 0; i < limit; i++) {
      pool.push(list[i]);
    }
  }

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool.slice(0, needed);
}

function computeShadeAttribute(
  modelPos: Float32Array,
  normals: Float32Array,
  candPos: Float32Array,
): Float32Array {
  const halfCand = Math.floor(CANDIDATE_COUNT / 2);
  const hashGrid = new Map<string, number[]>();

  for (let i = 0; i < halfCand; i++) {
    const cx = Math.floor(candPos[i * 3] / SHADE_RADIUS);
    const cy = Math.floor(candPos[i * 3 + 1] / SHADE_RADIUS);
    const cz = Math.floor(candPos[i * 3 + 2] / SHADE_RADIUS);
    const key = `${cx},${cy},${cz}`;
    let bucket = hashGrid.get(key);
    if (!bucket) {
      bucket = [];
      hashGrid.set(key, bucket);
    }
    bucket.push(i);
  }

  const ridgeRaw = new Float32Array(TOTAL_DOTS);
  const counts = new Float32Array(TOTAL_DOTS);
  const r2Max = SHADE_RADIUS * SHADE_RADIUS;

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const px = modelPos[i * 3];
    const py = modelPos[i * 3 + 1];
    const pz = modelPos[i * 3 + 2];
    const nx = normals[i * 3];
    const ny = normals[i * 3 + 1];
    const nz = normals[i * 3 + 2];

    const gx = Math.floor(px / SHADE_RADIUS);
    const gy = Math.floor(py / SHADE_RADIUS);
    const gz = Math.floor(pz / SHADE_RADIUS);

    let sumDx = 0;
    let sumDy = 0;
    let sumDz = 0;
    let count = 0;

    for (let dz = -1; dz <= 1; dz++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const bucket = hashGrid.get(`${gx + dx},${gy + dy},${gz + dz}`);
          if (!bucket) continue;
          for (let b = 0; b < bucket.length; b++) {
            const ci = bucket[b];
            const ox = candPos[ci * 3] - px;
            const oy = candPos[ci * 3 + 1] - py;
            const oz = candPos[ci * 3 + 2] - pz;
            if (ox * ox + oy * oy + oz * oz <= r2Max) {
              sumDx += ox;
              sumDy += oy;
              sumDz += oz;
              count++;
            }
          }
        }
      }
    }

    counts[i] = count;
    if (count > 0) {
      const avgDot = (sumDx * nx + sumDy * ny + sumDz * nz) / count;
      ridgeRaw[i] = -avgDot / SHADE_RADIUS;
    }
  }

  const absRidge = new Float32Array(TOTAL_DOTS);
  for (let i = 0; i < TOTAL_DOTS; i++) {
    absRidge[i] = Math.abs(ridgeRaw[i]);
  }
  absRidge.sort();
  const p90 = absRidge[Math.floor(TOTAL_DOTS * 0.9)] || 1;

  const sortedCounts = new Float32Array(counts);
  sortedCounts.sort();
  const medianCount = sortedCounts[Math.floor(TOTAL_DOTS * 0.5)] || 1;
  const denom = 0.55 * medianCount;

  const aShade = new Float32Array(TOTAL_DOTS * 2);
  for (let i = 0; i < TOTAL_DOTS; i++) {
    const ridge = Math.max(-1, Math.min(1, ridgeRaw[i] / p90));
    const thin = Math.max(0, Math.min(1, 1 - counts[i] / denom));
    aShade[i * 2] = ridge;
    aShade[i * 2 + 1] = thin;
  }

  return aShade;
}

export async function buildBustPointCloud(
  glbBuffer: ArrayBuffer,
): Promise<BustPointCloudData> {
  const loader = new GLTFLoader();
  const gltf = await loader.parseAsync(glbBuffer, '');
  gltf.scene.updateMatrixWorld(true);

  let firstMesh: THREE.Mesh | null = null;
  gltf.scene.traverse((obj) => {
    if (!firstMesh && (obj as THREE.Mesh).isMesh) {
      firstMesh = obj as THREE.Mesh;
    }
  });

  if (!firstMesh) {
    throw new Error('No mesh found in GLB');
  }

  const mesh = firstMesh as THREE.Mesh;
  const geom = mesh.geometry.clone();
  geom.applyMatrix4(mesh.matrixWorld);
  if (!geom.attributes.normal) {
    geom.computeVertexNormals();
  }

  const samplerMesh = new THREE.Mesh(geom);
  const sampler = new MeshSurfaceSampler(samplerMesh).build();

  const candPos = new Float32Array(CANDIDATE_COUNT * 3);
  const candNorm = new Float32Array(CANDIDATE_COUNT * 3);
  const tmpPos = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();

  const leafIndices: number[] = [];
  const nonLeafIndices: number[] = [];

  for (let i = 0; i < CANDIDATE_COUNT; i++) {
    sampler.sample(tmpPos, tmpNorm);
    if (tmpNorm.lengthSq() > 1e-10) {
      tmpNorm.normalize();
    } else {
      tmpNorm.set(0, 0, 1);
    }
    candPos[i * 3] = tmpPos.x;
    candPos[i * 3 + 1] = tmpPos.y;
    candPos[i * 3 + 2] = tmpPos.z;
    candNorm[i * 3] = tmpNorm.x;
    candNorm[i * 3 + 1] = tmpNorm.y;
    candNorm[i * 3 + 2] = tmpNorm.z;

    if (isLeafCandidate(tmpPos.x, tmpPos.y, tmpPos.z)) {
      leafIndices.push(i);
    } else {
      nonLeafIndices.push(i);
    }
  }

  const visorDots = buildVisorDots(candPos, candNorm);
  const leafKeepCount = Math.min(
    Math.floor(leafIndices.length * 0.6),
    TOTAL_DOTS - visorDots.length,
  );
  const bustNeeded = TOTAL_DOTS - visorDots.length - leafKeepCount;
  const bustIndices = voxelThinBustCandidates(
    candPos,
    nonLeafIndices,
    bustNeeded,
  );

  const modelPos = new Float32Array(TOTAL_DOTS * 3);
  const worldPos = new Float32Array(TOTAL_DOTS * 3);
  const normals = new Float32Array(TOTAL_DOTS * 3);
  const aPart = new Float32Array(TOTAL_DOTS);
  const aRand = new Float32Array(TOTAL_DOTS);

  let minNonBustX = Infinity;
  let maxNonBustX = -Infinity;
  let cursor = 0;

  const writeDot = (
    mx: number,
    my: number,
    mz: number,
    nx: number,
    ny: number,
    nz: number,
    part: number,
  ) => {
    const i3 = cursor * 3;
    modelPos[i3] = mx;
    modelPos[i3 + 1] = my;
    modelPos[i3 + 2] = mz;

    const wx = mx * 2.8;
    const wy = my * 2.8 - 0.68;
    const wz = mz * 2.8;
    worldPos[i3] = wx;
    worldPos[i3 + 1] = wy;
    worldPos[i3 + 2] = wz;

    normals[i3] = nx;
    normals[i3 + 1] = ny;
    normals[i3 + 2] = nz;

    aPart[cursor] = part;
    aRand[cursor] = Math.random();

    if (part > 1.5) {
      if (wx < minNonBustX) minNonBustX = wx;
      if (wx > maxNonBustX) maxNonBustX = wx;
    }
    cursor++;
  };

  for (let i = 0; i < bustIndices.length; i++) {
    const ci = bustIndices[i] * 3;
    writeDot(
      candPos[ci],
      candPos[ci + 1],
      candPos[ci + 2],
      candNorm[ci],
      candNorm[ci + 1],
      candNorm[ci + 2],
      1,
    );
  }

  for (let i = 0; i < leafKeepCount; i++) {
    const ci = leafIndices[i] * 3;
    writeDot(
      candPos[ci],
      candPos[ci + 1],
      candPos[ci + 2],
      candNorm[ci],
      candNorm[ci + 1],
      candNorm[ci + 2],
      2,
    );
  }

  for (let i = 0; i < visorDots.length; i++) {
    const v = visorDots[i];
    writeDot(v.x, v.y, v.z, v.nx, v.ny, v.nz, v.part);
  }

  const aShade = computeShadeAttribute(modelPos, normals, candPos);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(worldPos, 3));
  geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('aPart', new THREE.BufferAttribute(aPart, 1));
  geometry.setAttribute('aRand', new THREE.BufferAttribute(aRand, 1));
  geometry.setAttribute('aShade', new THREE.BufferAttribute(aShade, 2));

  geom.dispose();

  return {
    geometry,
    minNonBustX,
    maxNonBustX,
  };
}
