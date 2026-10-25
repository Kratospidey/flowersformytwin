import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { VHSShader } from './vhs';

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const elastic = (x: number) => { x = clamp(x); return x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1; };

// all nine colours the friend likes
const COLORS: number[] = [
  0xc4162a, // red
  0xff6fa8, // pink
  0xffd23a, // yellow
  0xb69cf0, // lavender
  0xff7b1c, // orange
  0xf7f2ea, // white
  0x7a1022, // maroon
  0xffb08c, // peach
  0x9fd86b, // green
];

function petalGeometry(L: number, W: number, cup: number, curl: number, pointy = 0) {
  const g = new THREE.PlaneGeometry(1, 1, 8, 10);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const cols: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5, v = pos.getY(i) + 0.5;
    const prof = Math.pow(Math.sin(Math.PI * (0.1 + 0.8 * Math.pow(v, 0.85 + pointy * 0.3))), 0.55 + pointy * 0.5);
    const w = W * (0.25 + 0.75 * prof) * (pointy ? 1 : 1);
    const x = (u - 0.5) * 2 * w;
    const y = v * L;
    const z = -cup * Math.pow((u - 0.5) * 2, 2) * W * (0.4 + v) + curl * Math.pow(v, 3) * L;
    pos.setXYZ(i, x, y, z);
    const sh = 0.5 + 0.5 * Math.pow(v, 0.7);
    cols.push(sh, sh, sh);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.computeVertexNormals();
  return g;
}

type Rose = {
  group: THREE.Group; head: THREE.Group; petals: { piv: THREE.Group; k: number; closed: number; open: number }[];
  curve: THREE.CatmullRomCurve3; stem: THREE.Mesh; leaves: { m: THREE.Mesh; u: number; s: number }[];
  delay: number; size: number; hover: number; pulse: number; pick: THREE.Mesh; dir: THREE.Vector3; color: number;
};

export function startBouquet(canvas: HTMLCanvasElement, onDone: () => void, opts: { freezeAt?: number } = {}) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050203);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);

  scene.add(new THREE.HemisphereLight(0xffe8f0, 0x1a0a14, 0.9));
  const key = new THREE.DirectionalLight(0xfff0e0, 2.4); key.position.set(3, 5, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff4f8a, 1.6); rim.position.set(-5, 2, -4); scene.add(rim);
  const fill = new THREE.PointLight(0xffc4a8, 6, 12); fill.position.set(-2, 0, 4); scene.add(fill);

  const world = new THREE.Group(); scene.add(world);
  world.position.y = -0.1;

  // ---------- roses ----------
  const roses: Rose[] = [];
  const DOME = new THREE.Vector3(0, -0.3, 0);
  const R = 2.0;
  const dirs: THREE.Vector3[] = [];
  const addDir = (theta: number, phi: number) => dirs.push(new THREE.Vector3(Math.sin(theta) * Math.cos(phi), Math.cos(theta), Math.sin(theta) * Math.sin(phi)));
  addDir(0, 0);
  for (let i = 0; i < 4; i++) addDir(0.78, 0.35 + i * Math.PI / 2);
  for (let i = 0; i < 4; i++) addDir(1.22, 0.35 + Math.PI / 4 + i * Math.PI / 2);
  // colour order spreads the palette so neighbours contrast
  const order = [0, 5, 4, 1, 3, 2, 6, 7, 8].map((i) => COLORS[i]);
  const sizes = [1.0, 0.92, 0.92, 0.92, 0.92, 0.84, 0.84, 0.84, 0.84];
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3f7a3a, roughness: 0.6 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4c9444, roughness: 0.55, side: THREE.DoubleSide, vertexColors: true });
  const leafGeo = petalGeometry(0.55, 0.2, 0.15, -0.3, 1);
  const petalGeos = [
    petalGeometry(0.34, 0.2, 0.55, 0.0), petalGeometry(0.44, 0.28, 0.45, 0.1),
    petalGeometry(0.54, 0.36, 0.35, 0.22), petalGeometry(0.62, 0.44, 0.22, 0.35),
  ];
  const base = new THREE.Vector3(0, -1.7, 0);

  dirs.forEach((d, i) => {
    const color = order[i];
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.0, side: THREE.DoubleSide, vertexColors: true, emissive: new THREE.Color(color), emissiveIntensity: 0.12 });
    const group = new THREE.Group(); world.add(group);
    const size = sizes[i] * 0.62;
    const headPos = DOME.clone().addScaledVector(d, R);
    const endPos = headPos.clone().addScaledVector(d, -0.18);
    const mid = base.clone().lerp(endPos, 0.55); mid.x += (i % 2 ? 0.15 : -0.15) * 0.5; mid.z += (i % 3 - 1) * 0.12;
    const curve = new THREE.CatmullRomCurve3([base.clone(), base.clone().lerp(endPos, 0.3), mid, endPos]);
    const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.035, 6, false), stemMat);
    group.add(stem);
    const head = new THREE.Group(); group.add(head);
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const rose: Rose = { group, head, petals: [], curve, stem, leaves: [], delay: 0.2 + i * 0.28, size, hover: 0, pulse: 0, pick: null as any, dir: d, color };
    const N = 30;
    for (let p = 0; p < N; p++) {
      const k = p / (N - 1);
      const piv = new THREE.Group();
      piv.rotation.y = p * 2.39996;
      const tilt = new THREE.Group();
      tilt.position.set(0, -0.02 + 0.06 * (1 - k), 0.02 + 0.13 * k);
      const mesh = new THREE.Mesh(petalGeos[Math.min(3, Math.floor(k * 4))], mat);
      mesh.scale.setScalar(size * (0.7 + 0.3 * Math.sin(k * 3)));
      tilt.add(mesh); piv.add(tilt); head.add(piv);
      rose.petals.push({ piv: tilt, k, closed: 0.04 + 0.2 * k, open: 0.2 + 1.35 * Math.pow(k, 1.15) });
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

  // ---------- paper cone ----------
  const coneGroup = new THREE.Group(); coneGroup.position.set(0, -2.2, 0); world.add(coneGroup);
  const ch = 1.85;
  const cg = new THREE.CylinderGeometry(1.4, 0.06, ch, 64, 10, true);
  const cp = cg.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i);
    const v = (y + ch / 2) / ch; const a = Math.atan2(z, x);
    const f = 1 + 0.045 * Math.sin(a * 9 + v * 2) * v + 0.02 * Math.sin(a * 17) * v;
    cp.setXYZ(i, x * f, y + (v > 0.99 ? 0.05 * Math.sin(a * 11) : 0), z * f);
  }
  cg.computeVertexNormals();
  const cone = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: 0xe9d9bd, roughness: 0.92, side: THREE.DoubleSide }));
  cone.position.y = ch / 2; coneGroup.add(cone);
  // ribbon + bow
  const ribMat = new THREE.MeshStandardMaterial({ color: 0xe0566e, roughness: 0.35, emissive: 0x3a0a14, side: THREE.DoubleSide });
  const bow = new THREE.Group(); bow.position.set(0, 1.22, 0.9); coneGroup.add(bow);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.045, 8, 64), ribMat); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0, -0.9); ring.scale.set(1, 1, 1.0); bow.add(ring);
  const loopGeo = new THREE.TorusGeometry(0.2, 0.05, 10, 32);
  const l1 = new THREE.Mesh(loopGeo, ribMat); l1.position.set(-0.22, 0.05, 0.02); l1.scale.set(1.2, 0.8, 0.6); l1.rotation.z = 0.5; bow.add(l1);
  const l2 = new THREE.Mesh(loopGeo, ribMat); l2.position.set(0.22, 0.05, 0.02); l2.scale.set(1.2, 0.8, 0.6); l2.rotation.z = -0.5; bow.add(l2);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10), ribMat); knot.position.set(0, 0.03, 0.04); bow.add(knot);
  const tailGeo = new THREE.PlaneGeometry(0.1, 0.36, 1, 6);
  const t1 = new THREE.Mesh(tailGeo, ribMat); t1.position.set(-0.16, -0.2, 0.02); t1.rotation.z = 0.5; bow.add(t1);
  const t2 = new THREE.Mesh(tailGeo, ribMat); t2.position.set(0.16, -0.22, 0.02); t2.rotation.z = -0.55; bow.add(t2);
  bow.scale.setScalar(0.001);

  // baby's breath filler
  const fillN = 46;
  const filler = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.035, 0), new THREE.MeshStandardMaterial({ color: 0xfff6ee, emissive: 0xfff0e8, emissiveIntensity: 0.6, roughness: 0.6 }), fillN);
  const fpos: THREE.Vector3[] = [];
  for (let i = 0; i < fillN; i++) {
    const th = Math.random() * 1.45, ph = Math.random() * Math.PI * 2, rr = R + 0.35 + Math.random() * 0.4;
    fpos.push(new THREE.Vector3(Math.sin(th) * Math.cos(ph) * rr, DOME.y + Math.cos(th) * rr, Math.sin(th) * Math.sin(ph) * rr));
  }
  world.add(filler);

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

  // ---------- controls + picking ----------
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false; controls.enableZoom = false; controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.minPolarAngle = 1.05; controls.maxPolarAngle = 1.75; controls.autoRotateSpeed = 1.1;
  controls.target.set(0, -0.05, 0);

  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  let hoverIdx = -1; let downX = 0, downY = 0; let lastTouch = 0;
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
      f.v.set((Math.random() - 0.5) * 0.9, 0.5 + Math.random() * 0.8, (Math.random() - 0.5) * 0.9);
      f.spin.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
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
      const g = ease((t - ro.delay) / 2.2);
      ro.stem.geometry.setDrawRange(0, Math.floor(g * 48) * 36);
      ro.stem.visible = g > 0.01;
      const tip = ro.curve.getPoint(clamp(g));
      const bloomP = clamp((t - ro.delay - 1.7) / 2.8);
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
        p.piv.rotation.x = open;
      });
      ro.leaves.forEach((l) => {
        const lg = ease((g - l.u) * 4 + 0.05);
        l.m.scale.setScalar(Math.max(0.001, lg * l.s));
      });
    });
    world.rotation.z = sway; world.rotation.x = Math.sin(t * 0.7) * 0.01;

    const cg2 = ease((t - 3.3) / 1.5);
    coneGroup.scale.set(Math.max(0.001, cg2), Math.max(0.001, cg2), Math.max(0.001, cg2));
    coneGroup.rotation.y = (1 - cg2) * 1.2;
    const bg = elastic((t - 4.8) / 1.0);
    bow.scale.setScalar(Math.max(0.001, bg));

    const fgrow = clamp((t - 5.0) / 1.5);
    for (let i = 0; i < fillN; i++) {
      dummy.position.copy(fpos[i]); dummy.scale.setScalar(Math.max(0.001, fgrow)); dummy.updateMatrix(); filler.setMatrixAt(i, dummy.matrix);
    }
    filler.instanceMatrix.needsUpdate = true;

    fall.forEach((f) => {
      if (!f.m.visible) return;
      const age = t - f.born;
      f.v.y -= 1.1 * dt; f.m.position.addScaledVector(f.v, dt); f.v.multiplyScalar(1 - dt * 0.6);
      f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; f.m.rotation.z += f.spin.z * dt;
      if (age > 2.6) { f.m.scale.multiplyScalar(0.9); if (f.m.scale.x < 0.02) f.m.visible = false; }
    });

    const sp = spGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < SP; i++) { sp.setY(i, ((spArr[i * 3 + 1] + 3 + t * 0.12 + spSeed[i] * 0.2) % 6) - 3); sp.setX(i, spArr[i * 3] + Math.sin(t * 0.6 + spSeed[i]) * 0.15); }
    sp.needsUpdate = true;
    (sparkles.material as THREE.PointsMaterial).opacity = 0.9 * clamp((t - 4.5) / 2);

    if (t > 6.0) controls.autoRotate = hoverIdx < 0 && !opts.freezeAt;
    controls.update();
    vhs.uniforms.time.value = opts.freezeAt ? 3.7 : now / 1000;
    composer.render();
    if (t > 6.2 && !done) { done = true; onDone(); }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
    controls.dispose(); composer.dispose(); renderer.dispose();
  };
}
