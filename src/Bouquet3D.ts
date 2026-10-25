import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VHSShader } from './vhs';
import { makeAsciiShader } from './ascii';
import { makeCoquetteWrap } from './coquette';

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const elastic = (x: number) => { x = clamp(x); return x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1; };

// all nine colours the friend likes
const COLORS: number[] = [
  0xc8102e, // red
  0xee5f9a, // pink
  0xf2c014, // yellow
  0xa98ad8, // lavender
  0xee6a0c, // orange
  0xf4efe4, // white
  0x7c0f2e, // maroon
  0xf2a07e, // peach
  0x8cc84f, // green
];

export function petalGeometry(L: number, W: number, cup: number, curl: number, pointy = 0) {
  const g = new THREE.PlaneGeometry(1, 1, 14, 16);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const cols: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5, v = pos.getY(i) + 0.5;
    const prof = pointy ? Math.pow(Math.sin(Math.PI * (0.1 + 0.8 * Math.pow(v, 1.15))), 1.0) : Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * Math.pow(v, 0.8))), 0.42);
    const w = W * (pointy ? 0.15 + 0.85 * prof : 0.12 + 0.88 * prof);
    const x = (u - 0.5) * 2 * w;
    const y = v * L;
    let z = -cup * Math.pow((u - 0.5) * 2, 2) * W * (0.4 + v) + curl * Math.pow(v, 3) * L;
    if (!pointy) z += 0.045 * L * Math.sin(u * 11 + L * 7) * Math.pow(v, 2.2);
    pos.setXYZ(i, x, y, z);
    let sh: number;
    if (pointy) { sh = 0.62 + 0.38 * (1 - Math.abs(u - 0.5) * 2) * 0.6 + 0.15 * Math.pow(Math.cos((u - 0.5) * 40), 2) * v; }
    else { sh = 0.34 + 0.66 * Math.pow(v, 0.75); sh *= 0.93 + 0.07 * Math.cos(u * 34 + v * 3); sh += 0.1 * Math.pow(Math.abs(u - 0.5) * 2, 3) * v; }
    sh = Math.min(1, sh);
    cols.push(sh, sh, sh);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.computeVertexNormals();
  return g;
}

type Rose = {
  group: THREE.Group; head: THREE.Group; petals: { piv: THREE.Group; k: number; closed: number; open: number }[];
  curve: THREE.CatmullRomCurve3; stem: THREE.Mesh; thorns: { m: THREE.Mesh; u: number }[]; leaves: { m: THREE.Mesh; u: number; s: number }[];
  delay: number; size: number; hover: number; pulse: number; pick: THREE.Mesh; dir: THREE.Vector3; color: number;
};

export function startBouquet(canvas: HTMLCanvasElement, onDone: () => void, opts: { freezeAt?: number } = {}) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14040f);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; (scene as any).environmentIntensity = 0.75; }

  scene.add(new THREE.HemisphereLight(0xffe8f0, 0x1a0a14, 0.5));
  const key = new THREE.DirectionalLight(0xfff0e0, 1.8); key.position.set(3, 5, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff6fa0, 1.0); rim.position.set(-5, 2, -4); scene.add(rim);
  const fill = new THREE.PointLight(0xffc4a8, 3, 12); fill.position.set(-2, 0, 4); scene.add(fill);

  const world = new THREE.Group(); scene.add(world);
  world.position.y = 0.15;

  // ---------- roses ----------
  const roses: Rose[] = [];
  const swayPivots: THREE.Group[] = [];
  const mxs = new Array(40).fill(0), mys = new Array(40).fill(0);
  const DOME = new THREE.Vector3(0, -0.55, 0);
  const R = 1.62;
  const dirs: THREE.Vector3[] = [];
  const addDir = (theta: number, phi: number) => dirs.push(new THREE.Vector3(Math.sin(theta) * Math.cos(phi), Math.cos(theta), Math.sin(theta) * Math.sin(phi)));
  const rings: [number, number][] = [[0, 1], [0.5, 6], [0.98, 10], [1.4, 13]];
  rings.forEach(([th, n], ri) => { for (let i = 0; i < n; i++) addDir(th, (i / n) * Math.PI * 2 + ri * 0.5); });
  // spread the palette so neighbours differ
  const order = dirs.map((_, i) => COLORS[(i * 4) % 9]);
  const sizes = dirs.map((_, i) => (i === 0 ? 0.74 : i < 7 ? 0.7 : i < 17 ? 0.66 : 0.6));
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3b6b2c, roughness: 0.65, metalness: 0.0 });
  const thornMat = new THREE.MeshStandardMaterial({ color: 0x6b3a2a, roughness: 0.6 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f8a3c, roughness: 0.5, side: THREE.DoubleSide, vertexColors: true });
  const leafGeo = petalGeometry(0.55, 0.2, 0.15, -0.3, 1);
  const petalGeos = [
    petalGeometry(0.36, 0.24, 0.7, 0.0), petalGeometry(0.46, 0.32, 0.55, 0.05),
    petalGeometry(0.56, 0.4, 0.42, 0.12), petalGeometry(0.64, 0.48, 0.3, 0.2),
  ];
  const base = new THREE.Vector3(0, -2.3, 0);
  const thornGeo = new THREE.ConeGeometry(0.022, 0.08, 5);

  dirs.forEach((d, i) => {
    const color = order[i];
    const mats = [0.55, 0.72, 0.88, 1].map((m) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(m), roughness: 0.42, metalness: 0, side: THREE.DoubleSide, vertexColors: true, emissive: new THREE.Color(color), emissiveIntensity: 0.04 }));
    const pivot = new THREE.Group(); pivot.position.copy(base); world.add(pivot); const group = new THREE.Group(); group.position.copy(base).multiplyScalar(-1); pivot.add(group); swayPivots.push(pivot);
    const size = sizes[i] * 0.62;
    const headPos = DOME.clone().addScaledVector(d, R);
    const endPos = headPos.clone().addScaledVector(d, -0.18);
    const mid = base.clone().lerp(endPos, 0.55); mid.x += (i % 2 ? 0.15 : -0.15) * 0.5; mid.z += (i % 3 - 1) * 0.12;
    const b0 = base.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.14, 0, (Math.random() - 0.5) * 0.14));
    const curve = new THREE.CatmullRomCurve3([b0, b0.clone().lerp(endPos, 0.3), mid, endPos]);
    const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.042, 8, false), stemMat);
    group.add(stem);
    const thorns: { m: THREE.Mesh; u: number }[] = [];
    for (let q = 0; q < 6; q++) {
      const u = 0.12 + q * 0.07 + Math.random() * 0.03; const m = new THREE.Mesh(thornGeo, thornMat);
      m.position.copy(curve.getPoint(u)); const a = Math.random() * Math.PI * 2; const dir = new THREE.Vector3(Math.cos(a), 0.5, Math.sin(a)).normalize();
      m.position.addScaledVector(dir, 0.03); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); m.visible = false; group.add(m); thorns.push({ m, u });
    }
    const head = new THREE.Group(); group.add(head);
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const rose: Rose = { group, head, petals: [], curve, stem, leaves: [], thorns, delay: 0.15 + i * 0.07, size, hover: 0, pulse: 0, pick: null as any, dir: d, color };
    const N = 24;
    for (let p = 0; p < N; p++) {
      const k = p / (N - 1);
      const piv = new THREE.Group();
      piv.rotation.y = p * 2.39996;
      const tilt = new THREE.Group();
      tilt.position.set(0, -0.02 + 0.06 * (1 - k), 0.02 + 0.13 * k);
      const mesh = new THREE.Mesh(petalGeos[Math.min(3, Math.floor(k * 4))], mats[Math.min(3, Math.floor(k * 4))]);
      mesh.scale.setScalar(size * (0.7 + 0.3 * Math.sin(k * 3)));
      tilt.add(mesh); piv.add(tilt); head.add(piv);
      rose.petals.push({ piv: tilt, k, closed: 0.06 + 0.2 * k, open: 0.2 + 1.2 * Math.pow(k, 1.1) });
    }
    // little green calyx
    const cal = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), stemMat); cal.position.y = -0.02; head.add(cal);
    // leaves
    [0.35, 0.58].forEach((u, li) => {
      const m = new THREE.Mesh(leafGeo, leafMat);
      const pt = curve.getPoint(u);
      m.position.copy(pt);
      m.rotation.set(0, (i * 1.9 + li * 3.1), 0);
      m.rotateX(1.0 - li * 0.2);
      m.scale.setScalar(0.001);
      group.add(m);
      rose.leaves.push({ m, u, s: 1 - li * 0.15 });
    });
    const pick = new THREE.Mesh(new THREE.SphereGeometry(0.5 * size, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
    pick.position.copy(headPos); pick.userData.rose = i; group.add(pick);
    rose.pick = pick;
    roses.push(rose);
  });

  // coquette satin wrap + bow
  const twine = makeCoquetteWrap(); twine.position.set(0, -1.85, 0); twine.scale.setScalar(0.001); world.add(twine);
  const twine2 = new THREE.Group();

  // baby's breath filler: wiry sprays tucked between the roses
  const fillPivot = new THREE.Group(); fillPivot.position.copy(base); world.add(fillPivot);
  const fillGroup = new THREE.Group(); fillGroup.position.copy(base).multiplyScalar(-1); fillPivot.add(fillGroup);
  const fillN = 640;
  const filler = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.026, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, emissive: 0x887788, emissiveIntensity: 0.25 }), fillN);
  const fpos: THREE.Vector3[] = [];
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x4f7a3a, roughness: 0.8 });
  const fcols = [0xffffff, 0xffffff, 0xffffff, 0xffe8f2, 0xe6dcff, 0xfff7d0];
  const centers: THREE.Vector3[] = [];
  for (let c = 0; c < 68; c++) {
    const th = Math.random() * 1.5, ph = Math.random() * Math.PI * 2, rr = R - 0.05 + Math.random() * 0.55;
    const ctr = new THREE.Vector3(Math.sin(th) * Math.cos(ph) * rr, DOME.y + Math.cos(th) * rr, Math.sin(th) * Math.sin(ph) * rr);
    centers.push(ctr);
    const b0 = base.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1));
    const cv = new THREE.CatmullRomCurve3([b0, b0.clone().lerp(ctr, 0.45), ctr]);
    fillGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 12, 0.009, 4, false), wireMat));
    for (let k = 0; k < 9; k++) fpos.push(ctr.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.34, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.34)));
  }
  { const cc = new THREE.Color(); for (let i = 0; i < fillN && i < fpos.length; i++) { cc.setHex(fcols[i % fcols.length]); filler.setColorAt(i, cc); } }
  filler.count = Math.min(fillN, fpos.length);
  fillGroup.add(filler);

  // falling petals (spawned on click)
  const fall: { m: THREE.Mesh; v: THREE.Vector3; spin: THREE.Vector3; born: number }[] = [];
  const fallGeo = petalGeometry(0.22, 0.14, 0.4, 0.2);
  for (let i = 0; i < 60; i++) {
    const m = new THREE.Mesh(fallGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, vertexColors: true, roughness: 0.5 }));
    m.visible = false; scene.add(m);
    fall.push({ m, v: new THREE.Vector3(), spin: new THREE.Vector3(), born: -99 });
  }
  let fallIdx = 0;

  // drifting sparkles
  const SP = 90; const spGeo = new THREE.BufferGeometry();
  const spArr = new Float32Array(SP * 3), spSeed: number[] = [];
  for (let i = 0; i < SP; i++) { spArr[i * 3] = (Math.random() - 0.5) * 7; spArr[i * 3 + 1] = (Math.random() - 0.5) * 6; spArr[i * 3 + 2] = (Math.random() - 0.5) * 4; spSeed.push(Math.random() * 10); }
  spGeo.setAttribute('position', new THREE.BufferAttribute(spArr, 3));
  const sparkles = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xffc9d8, size: 0.02, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(sparkles);

  // ---------- greenery (leafy collar so the bouquet reads full) ----------
  const green = new THREE.Group(); green.position.copy(base); world.add(green);
  const bigLeaf = petalGeometry(1.1, 0.34, 0.12, -0.25, 1);
  const greenLeaves: { m: THREE.Mesh; d: number }[] = [];
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(bigLeaf, leafMat);
    const yaw = (i / 26) * Math.PI * 2 + (i % 2) * 0.12;
    m.rotation.order = 'YXZ';
    m.rotation.y = yaw; m.rotation.x = 1.15 - (i % 3) * 0.28;
    m.position.set(0, 1.3 + (i % 3) * 0.12, 0);
    m.scale.setScalar(0.001);
    green.add(m); greenLeaves.push({ m, d: 1.6 + i * 0.04 });
  }

  // ---------- soft glow backdrop + colourful bokeh ----------
  const mkTex = (inner: string, outer: string) => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  };
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: mkTex('rgba(255,90,150,0.55)', 'rgba(255,90,150,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(11, 11, 1); glow.position.set(0, 0.3, -3); scene.add(glow);
  const glow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: mkTex('rgba(255,170,60,0.35)', 'rgba(255,170,60,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow2.scale.set(7, 7, 1); glow2.position.set(-1.5, 1.2, -2.5); scene.add(glow2);
  const BK = 70; const bkGeo = new THREE.BufferGeometry();
  const bkPos = new Float32Array(BK * 3), bkCol = new Float32Array(BK * 3), bkSeed: number[] = [];
  const tmpC = new THREE.Color();
  for (let i = 0; i < BK; i++) {
    bkPos[i * 3] = (Math.random() - 0.5) * 9; bkPos[i * 3 + 1] = (Math.random() - 0.5) * 7; bkPos[i * 3 + 2] = -2 + Math.random() * 5;
    tmpC.setHex(COLORS[i % 9]); bkCol.set([tmpC.r, tmpC.g, tmpC.b], i * 3); bkSeed.push(Math.random() * 10);
  }
  bkGeo.setAttribute('position', new THREE.BufferAttribute(bkPos, 3)); bkGeo.setAttribute('color', new THREE.BufferAttribute(bkCol, 3));
  const bokeh = new THREE.Points(bkGeo, new THREE.PointsMaterial({ size: 0.22, map: mkTex('rgba(255,255,255,0.9)', 'rgba(255,255,255,0)'), vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(bokeh);

  // floating hearts (cute)
  const heartTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(32, 56); g.bezierCurveTo(4, 36, 6, 10, 24, 12); g.bezierCurveTo(30, 13, 32, 18, 32, 20); g.bezierCurveTo(32, 18, 34, 13, 40, 12); g.bezierCurveTo(58, 10, 60, 36, 32, 56); g.fill(); return new THREE.CanvasTexture(c); })();
  const HN = 7; const hGeo = new THREE.BufferGeometry(); const hPos = new Float32Array(HN * 3), hCol = new Float32Array(HN * 3), hSeed: number[] = [];
  const hc = [0xff4fa8, 0xff1f4b, 0xffa07a, 0xb78cff, 0xffe21a];
  for (let i = 0; i < HN; i++) { hPos[i * 3] = (Math.random() - 0.5) * 8; hPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5; hPos[i * 3 + 2] = -1 + Math.random() * 4; tmpC.setHex(hc[i % 5]); hCol.set([tmpC.r, tmpC.g, tmpC.b], i * 3); hSeed.push(Math.random() * 10); }
  hGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3)); hGeo.setAttribute('color', new THREE.BufferAttribute(hCol, 3));
  const hearts = new THREE.Points(hGeo, new THREE.PointsMaterial({ size: 0.26, map: heartTex, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, alphaTest: 0.2 }));
  scene.add(hearts);
  if (window.matchMedia('(pointer: coarse)').matches) { bokeh.visible = false; sparkles.visible = false; hearts.visible = false; }

  // ---------- controls + picking ----------
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false; controls.enableZoom = false; controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.minPolarAngle = 1.05; controls.maxPolarAngle = 1.75; controls.autoRotateSpeed = 1.1;
  controls.target.set(0, -0.05, 0);

  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  let hoverIdx = -1; let mx = 0, my = 0, tmx = 0, tmy = 0;
  const onWinMove = (e: PointerEvent) => { tmx = (e.clientX / window.innerWidth) * 2 - 1; tmy = (e.clientY / window.innerHeight) * 2 - 1; };
  window.addEventListener('pointermove', onWinMove); let downX = 0, downY = 0; let lastTouch = 0;
  const pickAt = (cx: number, cy: number) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(roses.map((r) => r.pick), false);
    return hits.length ? (hits[0].object.userData.rose as number) : -1;
  };
  const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse') { hoverIdx = pickAt(e.clientX, e.clientY); canvas.style.cursor = hoverIdx >= 0 ? 'pointer' : 'grab'; } };
  const onDown = (e: PointerEvent) => { downX = e.clientX; downY = e.clientY; };
  let tNow = 0;
  const burst = (i: number) => {
    const ro = roses[i]; ro.pulse = 1;
    const wp = new THREE.Vector3(); ro.pick.getWorldPosition(wp);
    for (let n = 0; n < 9; n++) {
      const f = fall[fallIdx++ % fall.length];
      (f.m.material as THREE.MeshStandardMaterial).color.setHex(ro.color);
      f.m.position.copy(wp).add(new THREE.Vector3((Math.random() - 0.5) * 0.4, (Math.random() - 0.2) * 0.3, (Math.random() - 0.5) * 0.4));
      f.v.set((Math.random() - 0.5) * 0.5, 0.25 + Math.random() * 0.45, (Math.random() - 0.5) * 0.5);
      f.spin.set(Math.random() * 1.2, Math.random() * 1.2, Math.random() * 1.2);
      f.m.scale.setScalar(1); f.m.visible = true; f.born = tNow;
    }
  };
  const onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    const i = pickAt(e.clientX, e.clientY);
    if (i >= 0) burst(i);
  };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp);

  // ---------- post: VHS ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const asciiOn = !/noascii/.test(location.search);
  const ascii = new ShaderPass(makeAsciiShader() as any); ascii.enabled = asciiOn; composer.addPass(ascii);
  const vhs = new ShaderPass(VHSShader as any);
  composer.addPass(vhs);

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h;
    const dist = 8.7 + Math.max(0, 0.95 - camera.aspect) * 7.5;
    const dirv = camera.position.clone().sub(controls.target); if (dirv.lengthSq() < 0.01) dirv.set(0, 0.35, 1);
    camera.position.copy(controls.target).add(dirv.normalize().multiplyScalar(dist));
    camera.updateProjectionMatrix();
    vhs.uniforms.res.value = [w * renderer.getPixelRatio(), h * renderer.getPixelRatio()];
    ascii.uniforms.res.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio()); ascii.uniforms.cell.value = Math.max(4, Math.round(4.5 * renderer.getPixelRatio()));
  };
  camera.position.set(0, 1.6, 8.7);
  resize();
  window.addEventListener('resize', resize);

  let raf = 0, done = false; const t0 = performance.now(); let last = t0;
  const tmp = new THREE.Vector3(); const dummy = new THREE.Object3D();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = opts.freezeAt ?? (reduce ? 99 : (now - t0) / 1000); tNow = t;
    const sway = Math.sin(t * 0.9) * 0.012;

    roses.forEach((ro, i) => {
      const g = ease((t - ro.delay) / 1.8);
      ro.stem.geometry.setDrawRange(0, Math.floor(g * 48) * 36);
      ro.stem.visible = g > 0.01; ro.thorns.forEach((th) => { th.m.visible = g > th.u + 0.02; });
      const tip = ro.curve.getPoint(clamp(g));
      const bloomP = clamp((t - ro.delay - 1.3) / 2.3);
      ro.head.visible = g > 0.05;
      ro.head.position.copy(tip).addScaledVector(ro.dir, 0.18 * ease(g));
      const target = hoverIdx === i ? 1 : 0;
      ro.hover += (target - ro.hover) * Math.min(1, dt * 8);
      ro.pulse = Math.max(0, ro.pulse - dt * 1.4);
      const bud = 0.28 + 0.1 * g;
      const s = (bud + (1 - bud) * ease(bloomP)) * ease(g) * (1 + 0.07 * ro.hover + 0.1 * Math.sin(ro.pulse * Math.PI)) * (1 + 0.012 * Math.sin(t * 1.6 + i));
      ro.head.scale.setScalar(Math.max(0.001, s));
      ro.petals.forEach((p) => {
        const pp = ease(clamp(bloomP * 1.7 - (1 - p.k) * 0.7));
        const open = p.closed + (p.open - p.closed) * pp + 0.12 * ro.hover * p.k + 0.25 * Math.sin(ro.pulse * Math.PI) * p.k;
        p.piv.rotation.x = open + Math.sin(t * 2.2 + i * 1.7 + p.k * 7) * 0.03 * bloomP;
      });
      ro.leaves.forEach((l) => {
        const lg = ease((g - l.u) * 4 + 0.05);
        l.m.scale.setScalar(Math.max(0.001, lg * l.s));
      });
    });
    mx += (tmx - mx) * Math.min(1, dt * 3); my += (tmy - my) * Math.min(1, dt * 3);
    for (let i = 0; i < mxs.length; i++) { const k = Math.min(1, dt * (2.2 + (i % 5) * 0.5)); mxs[i] += (mx - mxs[i]) * k; mys[i] += (my - mys[i]) * k; }
    swayPivots.forEach((pv, i) => {
      const ph = i * 0.9;
      const lag = mxs[i % mxs.length];
      pv.rotation.z = -lag * 0.16 + Math.sin(t * 1.15 + ph) * 0.04 + Math.sin(t * 0.5) * 0.02;
      pv.rotation.x = mys[i % mys.length] * 0.07 + Math.cos(t * 0.9 + ph * 1.3) * 0.03;
    });
    green.rotation.z = -mx * 0.06 + Math.sin(t * 1.0 + 1) * 0.03;
    world.rotation.z = sway; world.rotation.y = Math.sin(t * 0.45) * 0.28 + mx * 0.22;

    { const tg = ease((t - 3.0) / 1.0); twine.scale.setScalar(Math.max(0.001, tg)); twine2.scale.setScalar(Math.max(0.001, tg)); }

    greenLeaves.forEach((gl, i) => { const gg = ease((t - 2.2 - i * 0.05) / 1.2); gl.m.scale.setScalar(Math.max(0.001, gg * 0.9)); });
    glow.material.opacity = 0.75 + 0.25 * Math.sin(t * 1.3); glow2.material.opacity = 0.7 + 0.3 * Math.sin(t * 0.9 + 2);
    { const bp = bkGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < BK; i++) { bp.setY(i, ((bkPos[i * 3 + 1] + 3.5 + t * (0.04 + (i % 5) * 0.012)) % 7) - 3.5); bp.setX(i, bkPos[i * 3] + Math.sin(t * 0.5 + bkSeed[i]) * 0.3); }
      bp.needsUpdate = true; (bokeh.material as THREE.PointsMaterial).opacity = 0.85 * clamp((t - 1.0) / 2); }
    { const hp = hGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < HN; i++) { hp.setY(i, ((hPos[i * 3 + 1] + 3.25 + t * (0.07 + (i % 4) * 0.016)) % 6.5) - 3.25); hp.setX(i, hPos[i * 3] + Math.sin(t * 0.8 + hSeed[i]) * 0.35); }
      hp.needsUpdate = true; (hearts.material as THREE.PointsMaterial).opacity = clamp((t - 5.5) / 1.5); }
    const fgrow = ease((t - 2.8) / 2.2);
    fillPivot.rotation.z = -mxs[3] * 0.12 + Math.sin(t * 1.0 + 0.7) * 0.035; fillPivot.rotation.x = mys[3] * 0.06;
    for (let i = 0; i < filler.count; i++) {
      dummy.position.copy(fpos[i]); dummy.scale.setScalar(Math.max(0.001, fgrow)); dummy.updateMatrix(); filler.setMatrixAt(i, dummy.matrix);
    }
    filler.instanceMatrix.needsUpdate = true;

    fall.forEach((f) => {
      if (!f.m.visible) return;
      const age = t - f.born;
      f.v.y -= 0.4 * dt; f.m.position.addScaledVector(f.v, dt); f.v.multiplyScalar(1 - dt * 1.4);
      f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; f.m.rotation.z += f.spin.z * dt;
      if (age > 5.0) { f.m.scale.multiplyScalar(0.9); if (f.m.scale.x < 0.02) f.m.visible = false; }
    });

    const sp = spGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < SP; i++) { sp.setY(i, ((spArr[i * 3 + 1] + 3 + t * 0.05 + spSeed[i] * 0.2) % 6) - 3); sp.setX(i, spArr[i * 3] + Math.sin(t * 0.6 + spSeed[i]) * 0.15); }
    sp.needsUpdate = true;
    (sparkles.material as THREE.PointsMaterial).opacity = 0.9 * clamp((t - 4.5) / 2);

    if (t > 6.0) controls.autoRotate = false;
    controls.update();
    vhs.uniforms.time.value = opts.freezeAt ? 3.7 : now / 1000;
    composer.render();
    if (t > 6.6 && !done) { done = true; onDone(); }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onWinMove); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
    controls.dispose(); composer.dispose(); renderer.dispose();
  };
}
