import * as THREE from 'three';
import type { BustPointCloudData } from './bustBuilder';

const BUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAssemble;
  uniform float uSize;
  uniform float uGlint;
  uniform float uShine;
  uniform float uSwap;
  uniform float uSwapBand;
  uniform float uVisorBoost;
  uniform float uEnergy;
  uniform vec3 uStageOffset;
  uniform vec2 uHead;
  uniform vec3 uLight;
  uniform vec3 uRingCenter;
  uniform float uRingRadius;

  attribute vec3 aNormal;
  attribute float aPart;
  attribute float aRand;
  attribute vec2 aShade;

  varying float vBright;
  varying float vAlpha;
  varying float vPart;
  varying float vGlint;
  varying float vShine;
  varying float vSwapScan;

  mat3 rotX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      1.0, 0.0, 0.0,
      0.0, c, s,
      0.0, -s, c
    );
  }

  mat3 rotY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      c, 0.0, -s,
      0.0, 1.0, 0.0,
      s, 0.0, c
    );
  }

  void main() {
    // 1. Head turn
    float head = smoothstep(-1.3, -0.6, position.y);
    vec3 pivot = vec3(0.0, -1.0, 0.0);
    mat3 turn = rotY(uHead.x * (0.25 + 0.75 * head)) * rotX(uHead.y * head);

    vec3 p = turn * (position - pivot);
    vec3 rawN = turn * aNormal;
    vec3 n = length(rawN) > 1e-5 ? normalize(rawN) : vec3(0.0, 0.0, 1.0);
    vec3 turnedHome = p + pivot;

    // 1b. Neural face-swap morph & scan band (distinct 3D identity shift + dispersion wave)
    float faceMask = smoothstep(-0.3, 0.25, turnedHome.y) * smoothstep(-0.15, 0.35, turnedHome.z);
    float swapWave = sin(turnedHome.y * 6.0 + aRand * 6.28318);
    p.x += faceMask * uSwap * (turnedHome.x * -0.11 + swapWave * 0.015);
    p.y += faceMask * uSwap * (turnedHome.y * 0.045);
    p.z += faceMask * uSwap * (0.065 + cos(turnedHome.x * 5.0) * 0.02);

    float swapDist = turnedHome.y - uSwapBand;
    float swapScan = exp(-swapDist * swapDist * 16.0);
    // Lift dots forward into a 3D holographic wave as the scan band sweeps
    p += n * (swapScan * (0.045 + 0.035 * aRand));
    p.z += swapScan * 0.06 * sin(aRand * 12.566);

    // 1c. Neural processing shimmer
    p += n * (uEnergy * sin(uTime * 9.0 + aRand * 80.0) * 0.012 * faceMask);

    // 2. Breathing
    p += n * (sin(uTime * 1.4 + aRand * 60.0) * 0.006);
    vec3 home = p + pivot;

    // 3. Entrance
    float r2 = fract(sin(aRand * 91.7) * 43758.5453);
    float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0.0, 1.0);
    float k = -2.0 * t + 2.0;
    float e = t < 0.5
      ? 4.0 * t * t * t
      : 1.0 - (k * k * k) * 0.5;

    float angle = aRand * 6.28318530718;
    float ringR = uRingRadius * (1.0 + (r2 - 0.5) * 0.06);
    vec3 startPos = uRingCenter + vec3(sin(angle), cos(angle), 0.0) * ringR;

    vec3 arc = vec3(
      sin(aRand * 40.0 + uTime * 0.3),
      cos(aRand * 31.0),
      0.9 + r2 * 1.4
    ) * sin(e * 3.14159265) * 0.45;

    vec3 worldPos = mix(startPos, home, e) + arc + uStageOffset;

    // 4. Light terms
    vec3 toLight = uLight - worldPos;
    float dist2 = dot(toLight, toLight);
    float toLightLen = max(sqrt(dist2), 1e-4);
    float lit = max(dot(n, toLight / toLightLen), 0.0) / (1.0 + dist2 * 0.32);
    float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.0);
    vec3 viewN = normalize((viewMatrix * vec4(n, 0.0)).xyz);
    float facing = viewN.z;
    float rf = max(0.0, 1.0 - abs(facing));
    float rim = rf * rf * rf;

    // 5. Brightness
    float b = 0.3 + key * 0.22 + lit * 1.5 + rim * 0.14;
    b *= mix(0.55, 1.0, smoothstep(-0.3, 0.25, facing));

    // 6. Depth (ridge & thin)
    float ridge = aShade.x;
    float thin = aShade.y;
    b *= ridge > 0.0 ? (1.0 + ridge * 0.7) : (1.0 + ridge * 0.5);
    b += thin * (0.26 + key * 0.3);

    // 7. Parts
    if (aPart > 1.5 && aPart < 2.5) b *= 0.9;
    if (aPart > 2.5) b *= 0.78;
    if (aPart > 3.5) b *= 0.7;
    b *= 0.7 + r2 * 0.5;

    // 8. Glint (leaf and visor dots only, on home x)
    float glint = aPart > 1.5
      ? 1.0 - smoothstep(0.0, 0.09, abs(position.x - uGlint))
      : 0.0;
    if (aPart > 2.5) {
      b += uVisorBoost * 0.55;
      glint = max(glint, uVisorBoost * 0.45);
    }
    b += glint * 1.2 + uEnergy * faceMask * 0.25;

    // 9. Shine (on turned home position)
    float band = turnedHome.y - turnedHome.x * 0.5 - uShine;
    float shine = exp(-band * band * 4.0);
    b += shine * 1.3 + swapScan * 1.6;

    // 10. Alpha & 11. Size
    vBright = b;
    vAlpha = mix(0.75, 1.0, e);
    vPart = aPart;
    vGlint = glint;
    vShine = shine;
    vSwapScan = swapScan;

    vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
    gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1.0 + shine * 0.6 + swapScan * 0.5) / -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BUST_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uBlue;
  uniform vec3 uCream;
  uniform float uSwap;

  varying float vBright;
  varying float vAlpha;
  varying float vPart;
  varying float vGlint;
  varying float vShine;
  varying float vSwapScan;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;

    float alpha = exp(-16.0 * r2) * vAlpha;
    vec3 ink = uInk;
    ink = mix(ink, uCream, vShine * 0.6);
    if (vPart > 3.5) {
      vec3 lensTint = mix(uBlue, uCream, uSwap * 0.55);
      ink = mix(ink, lensTint, 0.65);
    }
    ink = mix(ink, uBlue, vGlint * 0.7);
    ink = mix(ink, uBlue, clamp(vSwapScan * 0.9, 0.0, 1.0));

    gl_FragColor = vec4(ink * vBright, alpha);
  }
`;

const LIGHT_VERTEX_SHADER = /* glsl */ `
  uniform float uDpr;
  uniform float uOn;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = 240.0 * uDpr * uOn / -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LIGHT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOn;

  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float core = 1.0 - smoothstep(0.08, 0.14, r);
    float glow = exp(-4.0 * r) * 0.45 + exp(-12.0 * r) * 0.7;
    float a = (core + glow) * uOn;
    gl_FragColor = vec4(vec3(1.0), a);
  }
`;

const DUST_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDpr;
  uniform float uOn;

  attribute float aRand;

  varying float vBright;

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + 6.0 + uTime * (0.03 + aRand * 0.05), 12.0) - 6.0;
    pos.x += sin(uTime * 0.2 + aRand * 40.0) * 0.15;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = 22.0 * uDpr * (0.5 + aRand) / -mvPos.z;
    vBright = (0.1 + aRand * 0.18) * uOn;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uInk;

  varying float vBright;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;
    float alpha = exp(-16.0 * r2);
    gl_FragColor = vec4(uInk * vBright, alpha);
  }
`;

export type StudioStage =
  | 'hero'
  | 'upload'
  | 'analyze'
  | 'select'
  | 'process'
  | 'preview';

export interface NoaSceneOptions {
  container: HTMLElement;
  data: BustPointCloudData;
  reducedMotion: boolean;
  onReady: () => void;
}

export class NoaScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private bustUniforms: {
    uTime: { value: number };
    uAssemble: { value: number };
    uSize: { value: number };
    uGlint: { value: number };
    uShine: { value: number };
    uSwap: { value: number };
    uSwapBand: { value: number };
    uVisorBoost: { value: number };
    uEnergy: { value: number };
    uStageOffset: { value: THREE.Vector3 };
    uHead: { value: THREE.Vector2 };
    uLight: { value: THREE.Vector3 };
    uRingCenter: { value: THREE.Vector3 };
    uRingRadius: { value: number };
    uInk: { value: THREE.Color };
    uBlue: { value: THREE.Color };
    uCream: { value: THREE.Color };
  };
  private lightUniforms: {
    uDpr: { value: number };
    uOn: { value: number };
  };
  private dustUniforms: {
    uTime: { value: number };
    uDpr: { value: number };
    uOn: { value: number };
    uInk: { value: THREE.Color };
  };
  private lightGeometry: THREE.BufferGeometry;
  private dustGeometry: THREE.BufferGeometry;
  private bustGeometry: THREE.BufferGeometry;
  private bustMaterial: THREE.ShaderMaterial;
  private lightMaterial: THREE.ShaderMaterial;
  private dustMaterial: THREE.ShaderMaterial;

  private minNonBustX: number;
  private maxNonBustX: number;
  private reducedMotion: boolean;
  private onReady: () => void;
  private readyFired = false;

  private rafId = 0;
  private startTime = 0;
  private lastTime = 0;

  private pointerActive = false;
  private isTouch = false;
  private lastTouchTime = -Infinity;
  private ndc = new THREE.Vector2();
  private raycaster = new THREE.Raycaster();
  private lightPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.6);
  private targetLight = new THREE.Vector3(-1.4, 1.2, 1.6);
  private currentLight = new THREE.Vector3(-1.4, 1.2, 1.6);
  private targetHead = new THREE.Vector2(0, 0);
  private currentHead = new THREE.Vector2(0, 0);

  private swapTarget = 0;
  private swapStartTime = -Infinity;
  private readonly swapDuration = 1.6;
  private stage: StudioStage = 'hero';
  private stageShineStart = -Infinity;
  private currentOffset = new THREE.Vector3(0, 0, 0);
  private targetOffset = new THREE.Vector3(0, 0, 0);

  private container: HTMLElement;

  constructor(options: NoaSceneOptions) {
    this.container = options.container;
    this.bustGeometry = options.data.geometry;
    this.minNonBustX = options.data.minNonBustX;
    this.maxNonBustX = options.data.maxNonBustX;
    this.reducedMotion = options.reducedMotion;
    this.onReady = options.onReady;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setClearColor(0x0f110d, 1);
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

    const inkColor = new THREE.Color('#c9d4b8');
    const blueColor = new THREE.Color('#7fa8a3');
    const creamColor = new THREE.Color('#f0e5c8');

    this.bustUniforms = {
      uTime: { value: 0 },
      uAssemble: { value: this.reducedMotion ? 1 : 0 },
      uSize: { value: 26 * dpr },
      uGlint: { value: -9 },
      uShine: { value: 99 },
      uSwap: { value: 0 },
      uSwapBand: { value: 99 },
      uVisorBoost: { value: 0 },
      uEnergy: { value: 0 },
      uStageOffset: { value: this.currentOffset },
      uHead: { value: new THREE.Vector2(0, 0) },
      uLight: { value: this.currentLight },
      uRingCenter: { value: new THREE.Vector3(0, -0.15, 0) },
      uRingRadius: { value: 0.5 },
      uInk: { value: inkColor },
      uBlue: { value: blueColor },
      uCream: { value: creamColor },
    };

    this.bustMaterial = new THREE.ShaderMaterial({
      uniforms: this.bustUniforms,
      vertexShader: BUST_VERTEX_SHADER,
      fragmentShader: BUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const bustPoints = new THREE.Points(this.bustGeometry, this.bustMaterial);
    bustPoints.frustumCulled = false;
    this.scene.add(bustPoints);

    // Cursor light
    this.lightGeometry = new THREE.BufferGeometry();
    this.lightGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0, 0]), 3),
    );

    this.lightUniforms = {
      uDpr: { value: dpr },
      uOn: { value: this.reducedMotion ? 1 : 0 },
    };

    this.lightMaterial = new THREE.ShaderMaterial({
      uniforms: this.lightUniforms,
      vertexShader: LIGHT_VERTEX_SHADER,
      fragmentShader: LIGHT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const lightPoints = new THREE.Points(this.lightGeometry, this.lightMaterial);
    lightPoints.frustumCulled = false;
    this.scene.add(lightPoints);

    // Dust (900 points)
    const dustCount = 900;
    const dustPos = new Float32Array(dustCount * 3);
    const dustRand = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = Math.random() * 18 - 9;
      dustPos[i * 3 + 1] = Math.random() * 12 - 6;
      dustPos[i * 3 + 2] = Math.random() * 8 - 6;
      dustRand[i] = Math.random();
    }
    this.dustGeometry = new THREE.BufferGeometry();
    this.dustGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(dustPos, 3),
    );
    this.dustGeometry.setAttribute(
      'aRand',
      new THREE.BufferAttribute(dustRand, 1),
    );

    this.dustUniforms = {
      uTime: { value: 0 },
      uDpr: { value: dpr },
      uOn: { value: this.reducedMotion ? 1 : 0 },
      uInk: { value: inkColor },
    };

    this.dustMaterial = new THREE.ShaderMaterial({
      uniforms: this.dustUniforms,
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const dustPoints = new THREE.Points(this.dustGeometry, this.dustMaterial);
    dustPoints.frustumCulled = false;
    this.scene.add(dustPoints);

    this.handleResize();
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointerleave', this.handlePointerLeave);
    document.addEventListener('mouseleave', this.handlePointerLeave);

    const now = performance.now() / 1000;
    this.startTime = now;
    this.lastTime = now;

    if (this.reducedMotion) {
      this.readyFired = true;
      this.onReady();
    }

    this.rafId = requestAnimationFrame(this.tick);
  }

  public setStage(stage: StudioStage) {
    if (this.stage === stage) return;
    this.stage = stage;
    const isNarrow = this.camera.aspect < 1.0;
    const sx = isNarrow ? 0.25 : 1.0;

    switch (stage) {
      case 'hero':
        this.targetOffset.set(0, 0, 0);
        break;
      case 'upload':
        this.targetOffset.set(1.65 * sx, 0, -0.35);
        this.swapTarget = 0;
        break;
      case 'analyze':
        this.targetOffset.set(-1.55 * sx, 0.05, 0.35);
        break;
      case 'select':
        this.targetOffset.set(1.65 * sx, 0, 0.0);
        break;
      case 'process':
        this.targetOffset.set(-1.55 * sx, 0.05, 0.35);
        break;
      case 'preview':
        this.targetOffset.set(-1.75 * sx, 0, -0.25);
        this.swapTarget = 1;
        if (!this.reducedMotion) {
          this.stageShineStart = performance.now() / 1000 - this.startTime;
        }
        break;
    }

    if (this.reducedMotion) {
      this.currentOffset.copy(this.targetOffset);
    }
  }

  public triggerSwap() {
    this.swapTarget = this.swapTarget === 0 ? 1 : 0;
    if (this.reducedMotion) {
      this.bustUniforms.uSwap.value = this.swapTarget;
      this.bustUniforms.uSwapBand.value = 99;
    } else {
      this.swapStartTime = performance.now() / 1000 - this.startTime;
    }
  }

  private handleResize = () => {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    const aspect = width / Math.max(1, height);
    const tan15 = Math.tan((15 * Math.PI) / 180);
    const distance = Math.max(2.35 / tan15, 1.7 / (tan15 * aspect));

    this.camera.aspect = aspect;
    this.camera.position.set(0, -0.15, distance);
    this.camera.lookAt(0, -0.15, 0);
    this.camera.updateProjectionMatrix();

    const pxToWorld = (2 * distance * tan15) / Math.max(1, height);
    this.bustUniforms.uRingCenter.value.set(0, -0.15, 0);
    this.bustUniforms.uRingRadius.value = 92 * pxToWorld;
    this.bustUniforms.uSize.value = 26 * dpr;
    this.lightUniforms.uDpr.value = dpr;
    this.dustUniforms.uDpr.value = dpr;
  };

  private updatePointer(e: PointerEvent) {
    const rect = this.container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const y = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    this.ndc.set(x, y);
    this.pointerActive = true;
    this.isTouch = e.pointerType === 'touch';
    if (this.isTouch) {
      this.lastTouchTime = performance.now() / 1000;
    }
  }

  private handlePointerMove = (e: PointerEvent) => {
    this.updatePointer(e);
  };

  private handlePointerDown = (e: PointerEvent) => {
    this.updatePointer(e);
  };

  private handlePointerLeave = () => {
    this.pointerActive = false;
  };

  private tick = () => {
    this.rafId = requestAnimationFrame(this.tick);

    const now = performance.now() / 1000;
    const dt = Math.min(0.05, Math.max(0, now - this.lastTime));
    this.lastTime = now;
    const t = now - this.startTime;

    if (this.reducedMotion) {
      this.bustUniforms.uAssemble.value = 1;
      this.bustUniforms.uTime.value = 0;
      this.bustUniforms.uShine.value = 99;
      this.bustUniforms.uGlint.value = -9;
      this.lightUniforms.uOn.value = 1;
      this.dustUniforms.uOn.value = 1;
      this.dustUniforms.uTime.value = 0;

      if (this.pointerActive) {
        this.raycaster.setFromCamera(this.ndc, this.camera);
        this.raycaster.ray.intersectPlane(this.lightPlane, this.currentLight);
      }
      this.bustUniforms.uHead.value.set(0, 0);
      this.bustUniforms.uSwap.value = this.swapTarget;
      this.bustUniforms.uSwapBand.value = 99;
    } else {
      this.bustUniforms.uTime.value = t;
      this.dustUniforms.uTime.value = t;

      const assemble = Math.min(1, t / 2.6);
      this.bustUniforms.uAssemble.value = assemble;

      if (!this.readyFired && assemble > 0.55) {
        this.readyFired = true;
        this.onReady();
      }

      const lightTargetOn = Math.min(1, 1.6 * assemble);
      this.lightUniforms.uOn.value +=
        (lightTargetOn - this.lightUniforms.uOn.value) *
        (1 - Math.exp(-dt * 4));
      this.dustUniforms.uOn.value +=
        (1 - this.dustUniforms.uOn.value) * (1 - Math.exp(-dt * 0.8));

      // Shine: initial (2.34 -> 4.54) or stage preview celebration
      const stageShineElapsed = t - this.stageShineStart;
      if (t >= 2.34 && t <= 4.54) {
        const s = (t - 2.34) / 2.2;
        const easeOut = 1 - (1 - s) * (1 - s);
        this.bustUniforms.uShine.value = 2.8 - easeOut * 7.4;
      } else if (stageShineElapsed >= 0 && stageShineElapsed <= 2.0) {
        const s = stageShineElapsed / 2.0;
        const easeOut = 1 - (1 - s) * (1 - s);
        this.bustUniforms.uShine.value = 2.8 - easeOut * 7.4;
      } else {
        this.bustUniforms.uShine.value = 99;
      }

      // Glint: t = 4.6, then every 4.2 s, duration 0.9 s
      if (t >= 4.6) {
        const phase = (t - 4.6) % 4.2;
        if (phase <= 0.9) {
          const g = phase / 0.9;
          const startX = this.minNonBustX - 0.15;
          const endX = this.maxNonBustX + 0.15;
          this.bustUniforms.uGlint.value = startX + (endX - startX) * g;
        } else {
          this.bustUniforms.uGlint.value = -9;
        }
      } else {
        this.bustUniforms.uGlint.value = -9;
      }

      // Pointer or autonomous orbit
      const touchTimedOut = this.isTouch && now - this.lastTouchTime > 1.5;
      if (this.pointerActive && !touchTimedOut) {
        this.raycaster.setFromCamera(this.ndc, this.camera);
        this.raycaster.ray.intersectPlane(this.lightPlane, this.targetLight);
        this.targetHead.set(0.5 * this.ndc.x, 0.18 * this.ndc.y);

        const lightAlpha = 1 - Math.exp(-dt * 5);
        const headAlpha = 1 - Math.exp(-dt * 3);
        this.currentLight.lerp(this.targetLight, lightAlpha);
        this.currentHead.lerp(this.targetHead, headAlpha);
      } else {
        this.targetLight.set(
          1.9 * Math.sin(0.45 * t),
          0.5 + 0.8 * Math.cos(0.33 * t),
          2.6,
        );
        this.targetHead.set(
          0.35 * Math.sin(0.45 * t),
          0.12 * Math.cos(0.33 * t),
        );

        const orbitAlpha = 1 - Math.exp(-dt * 1.5);
        this.currentLight.lerp(this.targetLight, orbitAlpha);
        this.currentHead.lerp(this.targetHead, orbitAlpha);
      }

      const swapAlpha = 1 - Math.exp(-dt * 3.5);
      this.bustUniforms.uSwap.value +=
        (this.swapTarget - this.bustUniforms.uSwap.value) * swapAlpha;

      const targetVisor =
        this.stage === 'analyze'
          ? 0.9
          : this.stage === 'select'
            ? 0.65
            : this.stage === 'process'
              ? 0.8
              : this.stage === 'preview'
                ? 0.45
                : 0.0;
      const targetEnergy = this.stage === 'process' ? 1.0 : 0.0;
      const stageAlpha = 1 - Math.exp(-dt * 3.0);
      this.currentOffset.lerp(this.targetOffset, 1 - Math.exp(-dt * 2.6));
      this.bustUniforms.uVisorBoost.value +=
        (targetVisor - this.bustUniforms.uVisorBoost.value) * stageAlpha;
      this.bustUniforms.uEnergy.value +=
        (targetEnergy - this.bustUniforms.uEnergy.value) * stageAlpha;

      const swapElapsed = t - this.swapStartTime;
      if (swapElapsed >= 0 && swapElapsed <= this.swapDuration) {
        const s = swapElapsed / this.swapDuration;
        const ease = 1 - (1 - s) * (1 - s);
        this.bustUniforms.uSwapBand.value = 2.2 - ease * 4.4;
      } else if (this.stage === 'analyze') {
        this.bustUniforms.uSwapBand.value = 1.45 * Math.sin(t * 2.2);
      } else if (this.stage === 'process') {
        this.bustUniforms.uSwapBand.value = 1.45 * Math.sin(t * 3.4);
      } else {
        this.bustUniforms.uSwapBand.value = 99;
      }

      this.bustUniforms.uHead.value.set(
        this.currentHead.x,
        -this.currentHead.y,
      );
    }

    const posAttr = this.lightGeometry.getAttribute(
      'position',
    ) as THREE.BufferAttribute;
    posAttr.setXYZ(
      0,
      this.currentLight.x,
      this.currentLight.y,
      this.currentLight.z,
    );
    posAttr.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointerleave', this.handlePointerLeave);
    document.removeEventListener('mouseleave', this.handlePointerLeave);

    this.bustGeometry.dispose();
    this.lightGeometry.dispose();
    this.dustGeometry.dispose();
    this.bustMaterial.dispose();
    this.lightMaterial.dispose();
    this.dustMaterial.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
