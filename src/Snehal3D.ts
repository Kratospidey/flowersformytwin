import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VHSShader } from './vhs';
import { makeAsciiShader } from './ascii';
import { petalGeometry } from './Bouquet3D';
import { makeCoquetteWrap } from './coquette';
import { makeFlowerKit, type PetalBloom } from './flowers';
import kk0 from './kk/raspberry.webp';
import kk1 from './kk/dark.webp';
import kk2 from './kk/caramel.webp';
import kk3 from './kk/orange.webp';
import kk4 from './kk/party-ice.webp';
import kk5 from './kk/golden.webp';
import kk6 from './kk/sakura.webp';
import kk7 from './kk/deep-matcha.webp';
import kk8 from './kk/peach.webp';
import kk9 from './kk/cheesecake.webp';
import kk10 from './kk/ocean-salt.webp';
import kk11 from './kk/strawberry.webp';
import kk12 from './kk/daifuku.webp';
import kk13 from './kk/double-berry.webp';
import kk14 from './kk/apple-cinn.webp';
import kk15 from './kk/baskin-robbins.webp';
import kk16 from './kk/ruby-nuts.webp';
import kk17 from './kk/gateau-chocolat.webp';
import kk18 from './kk/iyokan.webp';
import kk19 from './kk/wheat-biscuit.webp';
import kk20 from './kk/nuts-cran.webp';
import kk21 from './kk/white.webp';
import kk22 from './kk/onsen.webp';
import kk23 from './kk/straw-milk.webp';
import kk24 from './kk/yogurt.webp';
const PACKLIST: string[] = [kk0, kk1, kk2, kk3, kk4, kk5, kk6, kk7, kk8, kk9, kk10, kk11, kk12, kk13, kk14, kk15, kk16, kk17, kk18, kk19, kk20, kk21, kk22, kk23, kk24];

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const elastic = (x: number) => { x = clamp(x); return x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1; };

// stylised wrappers: [flavour, main colour, accent colour, text colour]
const FLAVORS: [string, string, string, string][] = [
  ['Original', '#d3122b', '#ffffff', '#ffffff'],
  ['Dark', '#2b1a17', '#d3122b', '#ffffff'],
  ['Sakura', '#f7b6cd', '#ffffff', '#8a1f4a'],
  ['Green Tea', '#7cc243', '#f4ffe4', '#17420f'],
  ['Deep Matcha', '#2f6b34', '#a8dc72', '#ffffff'],
  ['Orange', '#ff8a1c', '#fff1d6', '#ffffff'],
  ['Chunky Caramel', '#c9822b', '#f6dfae', '#3e2108'],
  ['Baskin Robbins', '#ff5fa2', '#4ec3e8', '#ffffff'],
  ['Golden', '#e8b923', '#fff3b8', '#4a3500'],
  ['Milo', '#1f8a4c', '#e9f7e2', '#ffffff'],
  ['Cheesecake', '#fff0c9', '#f19ab5', '#7a2d45'],
  ['Strawberry', '#f0476b', '#ffd6df', '#ffffff'],
  ['Mango', '#ffb400', '#ff7a00', '#ffffff'],
  ['Wheat Biscuit', '#8a5a37', '#e9c9a5', '#ffffff'],
  ['Peanut Butter', '#d99a3a', '#7a4a16', '#ffffff'],
  ['Mint', '#52c9b0', '#e6fff8', '#0c4a3e'],
  ['Gateau Chocolat', '#b3125f', '#ff9ec8', '#ffffff'],
  ['Double Berry', '#5b5fd1', '#d8d9ff', '#ffffff'],
];


function motif(g: CanvasRenderingContext2D, name: string, acc: string) {
  const petal = (x: number, y: number, r: number, col: string, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; for (let i = 0; i < 5; i++) { g.rotate((Math.PI * 2) / 5); g.beginPath(); g.ellipse(0, -r * 0.55, r * 0.38, r * 0.6, 0, 0, 7); g.fill(); } g.fillStyle = '#f7d36b'; g.beginPath(); g.arc(0, 0, r * 0.16, 0, 7); g.fill(); g.restore(); };
  const leaf = (x: number, y: number, len: number, rot: number, col: string) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * 0.5, -len * 0.38, len, 0); g.quadraticCurveTo(len * 0.5, len * 0.38, 0, 0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(len * 0.9, 0); g.stroke(); g.restore(); };
  const dot = (x: number, y: number, r: number, col: string) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const swirl = (cx: number, cy: number, col: string) => { g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); for (let a = 0; a < 11; a += 0.1) { const r = 3 + a * 5; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8); } g.stroke(); };
  const star = (x: number, y: number, r: number, col: string) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, rr = i % 2 ? r * 0.35 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  g.save(); g.globalAlpha = 0.95;
  switch (name) {
    case 'Sakura': petal(40, 150, 26, '#ffffff'); petal(115, 190, 20, '#fde0ea', 0.5); petal(90, 130, 14, '#ffffff', 1); petal(30, 215, 14, '#fde0ea'); petal(130, 120, 10, '#ffffff'); break;
    case 'Green Tea': leaf(30, 210, 70, -0.8, '#2f8a2f'); leaf(70, 220, 80, -1.2, '#4aa63a'); leaf(100, 170, 55, -2.2, '#2f8a2f'); dot(120, 130, 8, '#e9ffd0'); break;
    case 'Deep Matcha': leaf(25, 215, 85, -0.9, '#173f1d'); leaf(70, 225, 90, -1.3, '#245c2b'); leaf(105, 190, 60, -2.1, '#173f1d'); for (let i = 0; i < 14; i++) dot(20 + Math.random() * 120, 120 + Math.random() * 80, 2.5, '#d6f5a8'); break;
    case 'Orange': dot(80, 175, 44, '#ffffff'); dot(80, 175, 38, '#ff9d2e'); for (let i = 0; i < 8; i++) { g.save(); g.translate(80, 175); g.rotate((i * Math.PI) / 4); g.fillStyle = '#ffd37a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-8, -34); g.lineTo(8, -34); g.fill(); g.restore(); } leaf(100, 120, 40, -0.6, '#3a9a3a'); break;
    case 'Chunky Caramel': swirl(80, 175, '#8a4a12'); swirl(80, 175, '#f6dfae'); for (let i = 0; i < 6; i++) dot(30 + i * 20, 232 + (i % 2) * 6, 6, '#8a4a12'); break;
    case 'Baskin Robbins': dot(55, 180, 28, '#ffffff'); dot(105, 170, 28, '#ff9ec7'); dot(80, 140, 28, '#7fd8f2'); g.fillStyle = '#e8b86b'; g.beginPath(); g.moveTo(40, 205); g.lineTo(120, 205); g.lineTo(80, 262); g.fill(); for (let i = 0; i < 10; i++) dot(30 + Math.random() * 100, 120 + Math.random() * 80, 2, '#ffffff'); break;
    case 'Golden': for (let i = 0; i < 9; i++) star(20 + (i % 3) * 60, 130 + Math.floor(i / 3) * 42, 14 + (i % 2) * 6, '#fff3b8'); break;
    case 'Milo': g.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(80, 130 + i * 24, 70, 8, 0, 0, 7); g.globalAlpha = 0.25; g.fill(); } g.globalAlpha = 1; g.fillStyle = '#e4ff9a'; g.font = '800 28px Georgia'; g.textAlign = 'center'; g.fillText('malt', 80, 195); break;
    case 'Cheesecake': g.fillStyle = '#f4d27a'; g.beginPath(); g.moveTo(25, 230); g.lineTo(135, 230); g.lineTo(115, 160); g.lineTo(45, 160); g.fill(); g.fillStyle = '#f19ab5'; g.beginPath(); g.ellipse(80, 160, 36, 12, 0, 0, 7); g.fill(); dot(80, 150, 8, '#c4204f'); break;
    case 'Strawberry': g.fillStyle = '#d0143c'; g.beginPath(); g.moveTo(80, 235); g.quadraticCurveTo(20, 180, 40, 140); g.quadraticCurveTo(80, 120, 120, 140); g.quadraticCurveTo(140, 180, 80, 235); g.fill(); for (let i = 0; i < 12; i++) dot(55 + (i % 4) * 16, 150 + Math.floor(i / 4) * 22, 2.4, '#ffe48a'); leaf(70, 135, 24, -0.8, '#2f8a2f'); leaf(90, 135, 24, -2.3, '#2f8a2f'); break;
    case 'Mango': g.fillStyle = '#ffcb2e'; g.beginPath(); g.ellipse(80, 185, 38, 52, 0.5, 0, 7); g.fill(); g.fillStyle = '#ff7a2a'; g.beginPath(); g.ellipse(95, 200, 24, 38, 0.5, 0, 7); g.globalAlpha = 0.6; g.fill(); g.globalAlpha = 1; leaf(70, 128, 36, -0.6, '#2f8a2f'); break;
    case 'Hojicha': leaf(30, 220, 80, -0.9, '#5a3414'); leaf(75, 225, 85, -1.3, '#7a4a22'); leaf(110, 180, 60, -2.2, '#5a3414'); for (let i = 0; i < 12; i++) dot(20 + Math.random() * 120, 120 + Math.random() * 90, 2.2, '#f1d4ac'); break;
    case 'Peanut Butter': g.fillStyle = '#b9772a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(35 + (i % 3) * 45, 150 + Math.floor(i / 3) * 55, 18, 11, i, 0, 7); g.fill(); g.fillStyle = i % 2 ? '#b9772a' : '#e6b36a'; } swirl(80, 235, '#fff2cf'); break;
    case 'Mint': leaf(40, 220, 75, -0.9, '#2e9d85'); leaf(80, 225, 75, -1.4, '#bff3e4'); leaf(105, 175, 55, -2.2, '#2e9d85'); for (let i = 0; i < 8; i++) dot(20 + Math.random() * 120, 120 + Math.random() * 60, 2.4, '#ffffff'); break;
    case 'Ruby': g.fillStyle = '#ff7fb7'; g.beginPath(); g.moveTo(80, 235); g.bezierCurveTo(10, 180, 30, 120, 80, 160); g.bezierCurveTo(130, 120, 150, 180, 80, 235); g.fill(); star(40, 125, 8, '#ffe6f1'); star(125, 140, 10, '#ffe6f1'); break;
    case 'Blueberry': for (let i = 0; i < 10; i++) { const x = 30 + (i % 4) * 32 + (Math.floor(i / 4) % 2) * 14, y = 140 + Math.floor(i / 4) * 34; dot(x, y, 15, '#3238a0'); dot(x - 4, y - 4, 4, '#9aa0ff'); } break;
    case 'Dark': g.strokeStyle = acc; g.lineWidth = 6; g.globalAlpha = 0.55; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 24, 250); g.lineTo(i * 24 + 90, 120); g.stroke(); } break;
    default: g.fillStyle = acc; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(0, 190); g.quadraticCurveTo(45, 150, 90, 190); g.quadraticCurveTo(125, 220, 160, 180); g.lineTo(160, 215); g.quadraticCurveTo(125, 255, 90, 225); g.quadraticCurveTo(45, 185, 0, 225); g.fill();
  }
  g.restore();
}

function wrapperTex(f: [string, string, string, string]) {
  const c = document.createElement('canvas'); c.width = 160; c.height = 400; const g = c.getContext('2d')!;
  g.fillStyle = f[1]; g.fillRect(0, 0, 160, 400);
  g.fillStyle = f[2]; g.globalAlpha = 0.9;
  g.beginPath(); g.moveTo(0, 250); g.quadraticCurveTo(80, 200, 160, 262); g.lineTo(160, 400); g.lineTo(0, 400); g.fill();
  g.globalAlpha = 0.35; g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(90, 100, 160, 30); g.lineTo(160, 80); g.quadraticCurveTo(90, 150, 0, 110); g.fill(); g.globalAlpha = 1;
  motif(g, f[0], f[2]);
  // red oval logo
  g.fillStyle = '#d3122b'; g.beginPath(); g.ellipse(80, 78, 62, 30, -0.08, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#fff'; g.font = 'italic 800 32px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KitKat', 80, 80);
  // flavour name
  g.fillStyle = f[3]; g.font = '800 30px Georgia, serif';
  const words = f[0].split(' ');
  const ys = words.length === 1 ? [300] : [276, 316];
  words.forEach((w, i) => { let fs = 30; g.font = `800 ${fs}px Georgia, serif`; while (g.measureText(w).width > 140 && fs > 14) { fs -= 2; g.font = `800 ${fs}px Georgia, serif`; } g.fillText(w, 80, ys[i]); });
  g.font = '600 14px Georgia, serif'; g.globalAlpha = 0.85; g.fillText('~ flavour ~', 80, 366); g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

type Bloom = { pivot: THREE.Group; delay: number; seed: number; grow?: boolean; head?: THREE.Object3D; hs?: THREE.Vector3; hq?: THREE.Quaternion; petals?: PetalBloom[] };

export function startSnehal(canvas: HTMLCanvasElement, onDone: () => void, opts: { freezeAt?: number; variant?: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 's' | 'k' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z' } = {}) {
  const variant = opts.variant ?? 'a';
  const sSway = variant === 's' || variant === 'k' || variant === 't' || variant === 'u' || variant === 'v' || variant === 'w' || variant === 'x' || variant === 'y' || variant === 'z';
  const sv = variant === 'b' || variant === 'c' || variant === 'e' || variant === 'f' || variant === 'g' || variant === 'i' || sSway;
  const dual = variant === 'd';
  const grow = variant === 'a' || dual || variant === 'e' || variant === 'f' || variant === 'g' || variant === 'h' || variant === 'i' || sSway;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x14040f);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; (scene as any).environmentIntensity = 0.8; }
  scene.add(new THREE.HemisphereLight(0xffe8f0, 0x1a0a14, 0.5));
  const key = new THREE.DirectionalLight(0xfff0e0, 1.8); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff6fa0, 1.0); rim.position.set(-5, 2, -4); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const mixed = new THREE.Group(), kit = new THREE.Group(); world.add(mixed, kit);
  const blooms: Bloom[] = [];
  const base = new THREE.Vector3(0, -2.3, 0);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3b6b2c, roughness: 0.65 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f8a3c, roughness: 0.5, side: THREE.DoubleSide, vertexColors: true });
  const leafGeo = petalGeometry(0.6, 0.2, 0.15, -0.3, 1);
  const twineMat = new THREE.MeshStandardMaterial({ color: 0xc9a36b, roughness: 1, side: THREE.DoubleSide });

  const dirsFor = (rings: [number, number][]) => { const out: THREE.Vector3[] = []; rings.forEach(([th, n], ri) => { for (let i = 0; i < n; i++) { const ph = (i / n) * Math.PI * 2 + ri * 0.55; out.push(new THREE.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph))); } }); return out; };
  const DOME = new THREE.Vector3(0, -0.6, 0), R = sv ? 1.95 : 1.6;

  const mkStem = (parent: THREE.Group, endPos: THREE.Vector3, radius: number, leaves: boolean, i: number) => {
    const b0 = base.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.14, 0, (Math.random() - 0.5) * 0.14));
    const mid = b0.clone().lerp(endPos, 0.55); mid.x += (i % 2 ? 0.12 : -0.12) * 0.5;
    const curve = new THREE.CatmullRomCurve3([b0, b0.clone().lerp(endPos, 0.3), mid, endPos]);
    parent.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 8, false), stemMat));
    if (leaves) [0.38, 0.6].forEach((u, li) => { const m = new THREE.Mesh(leafGeo, leafMat); m.position.copy(curve.getPoint(u)); m.rotation.set(0, i * 1.9 + li * 3.1, 0); m.rotateX(1.0 - li * 0.2); parent.add(m); });
  };
  const petalMat = (color: number, m: number, rough = 0.42, glow = 0.04) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(m), roughness: rough, side: THREE.DoubleSide, vertexColors: true, emissive: new THREE.Color(color), emissiveIntensity: glow });

  const roseGeos = [petalGeometry(0.36, 0.24, 0.7, 0.0), petalGeometry(0.46, 0.32, 0.55, 0.05), petalGeometry(0.56, 0.4, 0.42, 0.12), petalGeometry(0.64, 0.48, 0.3, 0.2)];
  const makeRose = (color: number, size: number) => {
    const head = new THREE.Group(); const mats = [0.55, 0.72, 0.88, 1].map((m) => petalMat(color, m, 0.42, variant === 'z' ? 0.11 : 0.04));
    const N = 22;
    for (let p = 0; p < N; p++) {
      const k = p / (N - 1); const piv = new THREE.Group(); piv.rotation.y = p * 2.39996;
      const tilt = new THREE.Group(); tilt.position.set(0, -0.02 + 0.06 * (1 - k), 0.02 + 0.13 * k); tilt.rotation.x = 0.2 + 1.15 * Math.pow(k, 1.1);
      const mesh = new THREE.Mesh(roseGeos[Math.min(3, Math.floor(k * 4))], mats[Math.min(3, Math.floor(k * 4))]);
      mesh.scale.setScalar(size * 0.62 * (0.7 + 0.3 * Math.sin(k * 3))); tilt.add(mesh); piv.add(tilt); head.add(piv);
      if (variant === 'k' || variant === 't' || variant === 'v' || variant === 'x' || variant === 'y' || variant === 'z') {
        const petals = petalBlooms.get(head) ?? [];
        petals.push({ tilt, closedAngle: -0.25, openAngle: tilt.rotation.x, delay: k * 0.25 });
        petalBlooms.set(head, petals);
      }
    }
    const cal = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), stemMat); cal.position.y = -0.02; head.add(cal);
    return head;
  };
  const { makeLily, makeTulip, makeLotus, makeSunflower, makeBougain, makePeony, makeWaterlily, makeLotv, makeDaisy, makeLavender, makeFritillary, makeOrchid, makeMarigold, petalBlooms } = makeFlowerKit(sSway);

  // ---- mixed bouquet: roses, tulips, lilies ----
  const buildMixed = (mixed: THREE.Group, forced?: 'lotus' | 'lily' | 'sunflower' | 'tulip') => {
  const mDirs = sv ? dirsFor([[0, 1], [0.55, 6], [1.05, 9]]) : dirsFor([[0, 1], [0.5, 5], [0.98, 8], [1.4, 10]]);
  const roseCols = [0xc8102e, 0xee5f9a, 0xf2c014, 0xa98ad8, 0xee6a0c, 0xf4efe4, 0x7c0f2e, 0xf2a07e, 0x8cc84f];
  const tulCols = [0xe8203c, 0xff8fb8, 0xffc720, 0xff7a1a, 0xb06ad6, 0xfff0e0];
  const lilyCols = sv ? [0xff8fb8, 0xfff4ec, 0xffb08a, 0xff8a2a, 0xffd84a, 0xf2609a, 0xcfa8f0] : [0xff9ec2, 0xfff4ec, 0xff9a3c, 0xf26aa0];
  const kinds = ['rose', 'tulip', 'rose', 'lily', 'rose', 'tulip', 'rose', 'lily', 'rose'];
  const mixHeads: { head: THREE.Group }[] = [];
  mDirs.forEach((d, i) => {
    const kind = forced ?? (variant === 'z' ? (i % 4 === 1 || i % 4 === 3 ? 'rose' : 'marigold') : variant === 'y' ? (i % 3 === 1 ? 'lily' : 'rose') : variant === 'x' ? ['sunflower', 'lily', 'rose', 'orchid'][i % 4] : variant === 'w' ? 'frit' : variant === 'v' ? ['tulip', 'rose', 'rose'][i % 3] : variant === 'u' ? ['lily', 'daisy', 'lavender'][i % 3] : variant === 't' ? ['tulip', 'lily', 'rose'][i % 3] : variant === 'k' ? ['rose', 'sunflower', 'tulip', 'lily'][i % 4] : variant === 's' ? (i % 4 === 0 ? 'peony' : i % 4 === 1 ? 'lily' : i % 4 === 2 ? 'wlily' : 'lotv') : variant === 'i' ? (i % 3 === 0 ? 'lotus' : i % 3 === 1 ? 'tulip' : 'sunflower') : variant === 'h' ? (i % 2 === 0 ? 'tulip' : 'lily') : variant === 'g' ? (i % 2 === 0 ? 'rose' : 'lily') : variant === 'f' ? (i % 2 === 0 ? 'bougain' : 'tulip') : variant === 'e' ? (i % 2 === 0 ? 'sunflower' : 'tulip') : variant === 'c' ? 'tulip' : sv ? 'lily' : i === 0 ? 'lily' : kinds[i % kinds.length]);
    const pivot = new THREE.Group(); pivot.position.copy(base); mixed.add(pivot);
    const group = new THREE.Group(); group.position.copy(base).multiplyScalar(-1); pivot.add(group);
    const headPos = DOME.clone().addScaledVector(d, R + (kind === 'tulip' ? 0.05 : kind === 'lotv' ? 0.35 : kind === 'frit' ? 0.12 : 0));
    if (kind === 'frit') headPos.y += 0.34;
    const endPos = headPos.clone().addScaledVector(d, kind === 'frit' ? -0.02 : -0.15);
    if (kind === 'frit') {
      const out0 = new THREE.Vector3(d.x, 0, d.z);
      if (out0.lengthSq() < 0.02) out0.set(0, 0, 0); else out0.normalize();
      const b0 = base.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.14, 0, (Math.random() - 0.5) * 0.14));
      const upv = new THREE.Vector3(0, 1, 0);
      const rise = b0.clone().addScaledVector(upv, 1.62).addScaledVector(out0, 0.3);
      const crest = endPos.clone().addScaledVector(upv, 0.5).addScaledVector(out0, 0.14);
      const arch = new THREE.CatmullRomCurve3([b0, rise, crest, endPos]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(arch, 36, 0.032, 8, false), stemMat));
      [0.26, 0.48].forEach((u, li) => { const m = new THREE.Mesh(leafGeo, leafMat); m.position.copy(arch.getPoint(u)); m.rotation.set(0, i * 1.9 + li * 3.1, 0); m.rotateX(1.0 - li * 0.2); group.add(m); });
    } else mkStem(group, endPos, kind === 'rose' ? 0.042 : 0.036, true, i);
    const head = kind === 'marigold' ? makeMarigold() : kind === 'orchid' ? makeOrchid() : kind === 'frit' ? makeFritillary(i % 5 === 3) : kind === 'daisy' ? makeDaisy() : kind === 'lavender' ? makeLavender() : kind === 'peony' ? makePeony(i === 0 ? 0xffb0ca : [0xffa2c0, 0xffc4d6][(i >> 2) % 2]) : kind === 'wlily' ? makeWaterlily([0xffd7e6, 0xffbcd6][(i >> 2) % 2]) : kind === 'lotv' ? makeLotv() : kind === 'bougain' ? makeBougain() : kind === 'sunflower' ? makeSunflower() : kind === 'lotus' ? makeLotus(i % 3 === 1) : kind === 'rose' ? makeRose(variant === 'z' ? [0xff0b24, 0xd90020, 0xf51d36][(i >> 1) % 3] : variant === 'y' ? [0xff2f4a, 0xf01c3a, 0xff3d55][(i >> 1) % 3] : variant === 'x' ? 0xf7f2e9 : variant === 'g' ? [0xff9db8, 0xff8dab, 0xffb0c4][i % 3] : variant === 'v' ? (i % 3 === 2 ? 0x4a6fd4 : 0xff7fae) : roseCols[(i * 4) % 9], variant === 'y' ? 0.86 : variant === 'z' ? 0.84 : 0.7 - (i > 7 ? 0.05 : 0)) : kind === 'tulip' ? makeTulip(variant === 'v' ? [0xff8fb8, 0xfff0e0, 0xffb3cf][(i >> 2) % 3] : tulCols[i % tulCols.length]) : makeLily(variant === 'y' ? [0xfff4ec, 0xffeef2][(i >> 1) % 2] : variant === 'x' ? 0xfff5ec : variant === 's' ? [0xffd9e6, 0xffaec6, 0xfbdcc8, 0xff92ba][(i >> 2) % 4] : variant === 'g' ? [0xfff4ec, 0xffd6df, 0xfff0f3][i % 3] : lilyCols[i % lilyCols.length], !sSway && sv && i % 4 === 3 ? 0.45 : 1);
    if (kind === 'lily') head.scale.setScalar(variant === 'y' ? 0.72 : sv ? 0.7 : 0.72);
    if (kind === 'peony') head.scale.setScalar(0.62);
    if (kind === 'wlily') head.scale.setScalar(0.7);
    if (kind === 'lotv') head.scale.setScalar(1.0);
    if (kind === 'lotus') head.scale.setScalar(0.66);
    if (kind === 'sunflower') head.scale.setScalar(variant === 'x' ? 0.8 : 0.95);
    if (kind === 'marigold') head.scale.setScalar(1.14);
    if (kind === 'bougain') head.scale.setScalar(0.8);
    if (kind === 'edel') head.scale.setScalar(1.18);
    if (kind === 'frit') head.scale.setScalar(1.15);
    if (kind === 'orchid') head.scale.setScalar(0.95);
    head.position.copy(endPos);
    const up = new THREE.Vector3(0, 1, 0);
    head.quaternion.setFromUnitVectors(up, kind === 'lavender' ? d.clone().lerp(up, 0.78).normalize() : kind === 'frit' ? new THREE.Vector3(0, 0.82, 0).addScaledVector((d.x * d.x + d.z * d.z) > 0.02 ? new THREE.Vector3(d.x, 0, d.z).normalize() : new THREE.Vector3(), -0.5).normalize() : d);
    group.add(head);
    blooms.push({ pivot, delay: 0.2 + i * (sSway ? 0.145 : grow ? 0.12 : 0.07), seed: i, head, hs: head.scale.clone(), hq: head.quaternion.clone(), petals: petalBlooms.get(head) });
  });
  // light baby's breath
  { const pivot = new THREE.Group(); pivot.position.copy(base); mixed.add(pivot); const grp = new THREE.Group(); grp.position.copy(base).multiplyScalar(-1); pivot.add(grp);
    const n = variant === 'w' ? 360 : sv ? 760 : 520; const inst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.024, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, emissive: 0x887788, emissiveIntensity: variant === 's' ? 0.07 : 0.25 }), n);
    const dummy = new THREE.Object3D(); let c = 0;
    for (let k = 0; k < (variant === 'w' ? 44 : sv ? 90 : 62); k++) { const th = Math.random() * 1.5, ph = Math.random() * 6.28, rr = R + 0.05 + Math.random() * 0.45; const ctr = new THREE.Vector3(Math.sin(th) * Math.cos(ph) * rr, DOME.y + Math.cos(th) * rr, Math.sin(th) * Math.sin(ph) * rr);
      const cv = new THREE.CatmullRomCurve3([base.clone(), base.clone().lerp(ctr, 0.5), ctr]); grp.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 10, 0.008, 4, false), stemMat));
      for (let q = 0; q < 9 && c < n; q++, c++) { dummy.position.copy(ctr).add(new THREE.Vector3((Math.random() - 0.5) * 0.32, (Math.random() - 0.5) * 0.28, (Math.random() - 0.5) * 0.32)); dummy.updateMatrix(); inst.setMatrixAt(c, dummy.matrix); } }
    inst.count = c; grp.add(inst); blooms.push({ pivot, delay: grow ? 1.5 : 1.0, seed: 77, grow: true } as Bloom); }
  const tw = makeCoquetteWrap(); tw.position.set(0, -1.85, 0); mixed.add(tw);
  };
  if (variant === 'd') { buildMixed(mixed, 'lotus'); buildMixed(kit, 'lily'); }  else buildMixed(mixed);

  // ---- KitKat bouquet ----
  const kDirs = dirsFor([[0, 1], [0.45, 6], [0.9, 10], [1.28, 8]]);
  const foil = new THREE.MeshStandardMaterial({ color: 0xcfd3dc, metalness: 0.7, roughness: 0.35 });
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xc8975a, roughness: 0.8 });
  const BW = 0.5, BH = 0.95, BD = 0.075;
  const barGeo = new THREE.BoxGeometry(BW, BH, BD), crimpGeo = new THREE.BoxGeometry(BW, 0.06, BD * 0.6);
  const KR = 1.75;
  (dual ? [] : kDirs).forEach((d, i) => {
    const f = FLAVORS[i % FLAVORS.length];
    const pivot = new THREE.Group(); pivot.position.copy(base); kit.add(pivot);
    const group = new THREE.Group(); group.position.copy(base).multiplyScalar(-1); pivot.add(group);
    const packUrl = PACKLIST[i];
    let bw = BW, bh = BH, bd = BD;
    let packTex: THREE.Texture | null = null; let planeRef: THREE.Mesh | null = null;
    if (packUrl) { packTex = new THREE.TextureLoader().load(packUrl, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; const im = t.image as HTMLImageElement; if (planeRef) planeRef.scale.y = (1.15 * im.height / im.width) / 0.66; }); bw = 1.15; bh = 0.8; bd = 0.04; }
    const yv = d.clone().multiplyScalar(0.55).add(new THREE.Vector3(0, 0.9, 0)).normalize();
    const center = DOME.clone().addScaledVector(d, KR);
    const bottom = center.clone().addScaledVector(yv, -bh / 2);
    const cv = new THREE.CatmullRomCurve3([base.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1)), base.clone().lerp(bottom, 0.5), bottom]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 20, 0.022, 6, false), stickMat));
    const tex = packTex ?? wrapperTex(f);
    const wrap = new THREE.MeshStandardMaterial({ map: tex, roughness: packTex ? 0.4 : 0.28, metalness: packTex ? 0.0 : 0.15, transparent: !!packTex, alphaTest: packTex ? 0.5 : 0, side: packTex ? THREE.DoubleSide : THREE.FrontSide });
    const bar = packTex ? (planeRef = new THREE.Mesh(new THREE.PlaneGeometry(bw, 0.66), wrap)) : new THREE.Mesh(barGeo, [foil, foil, foil, foil, wrap, wrap]);
    const y = yv; const out = new THREE.Vector3(d.x * 0.6, 0, d.z * 0.6 + 1.0); const z = out.clone().addScaledVector(y, -out.dot(y)).normalize(); const x = new THREE.Vector3().crossVectors(y, z).normalize();
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    bar.quaternion.copy(q); bar.position.copy(center);
    if (!packTex) [-1, 1].forEach((s) => { const cr = new THREE.Mesh(crimpGeo, foil); cr.position.set(0, s * (BH / 2), 0); bar.add(cr); });
    group.add(bar);
    blooms.push({ pivot, delay: 0.3 + i * (grow ? 0.1 : 0.07), seed: 40 + i, grow: true } as Bloom);
  });
  if (variant !== 'd') { const tw2 = makeCoquetteWrap(0xf2536f, 0xfff3f6); tw2.position.set(0, -1.85, 0); kit.add(tw2); }

  // glow + sparkles
  const mkTex = (inner: string, outer: string) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); };
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: mkTex('rgba(255,90,150,0.5)', 'rgba(255,90,150,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(16, 16, 1); glow.position.set(0, 0, -4); scene.add(glow);
  const SP = 90; const spGeo = new THREE.BufferGeometry(); const spArr = new Float32Array(SP * 3);
  for (let i = 0; i < SP; i++) { spArr[i * 3] = (Math.random() - 0.5) * 10; spArr[i * 3 + 1] = (Math.random() - 0.5) * 9; spArr[i * 3 + 2] = (Math.random() - 0.5) * 4; }
  spGeo.setAttribute('position', new THREE.BufferAttribute(spArr, 3));
  const spk = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xffc9d8, size: 0.025, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
  spk.visible = !window.matchMedia('(pointer: coarse)').matches; scene.add(spk);

  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false; controls.enableZoom = false; controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.minPolarAngle = 1.2; controls.maxPolarAngle = 1.75; controls.target.set(0, 0, 0);
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  const onWinMove = (e: PointerEvent) => { tmx = (e.clientX / window.innerWidth) * 2 - 1; tmy = (e.clientY / window.innerHeight) * 2 - 1; };
  window.addEventListener('pointermove', onWinMove);
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));  const asciiOn = !/noascii/.test(location.search);
  const ascii = new ShaderPass(makeAsciiShader() as any); ascii.enabled = asciiOn; composer.addPass(ascii);

  const vhs = new ShaderPass(VHSShader as any); composer.addPass(vhs);

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h;
    const portrait = camera.aspect < 1;
    if (sv) { mixed.position.set(0, 0, 0); mixed.scale.setScalar(1.12); kit.visible = false; const H1 = 6.4, W1 = 5.8; const d1 = Math.max(H1 / (2 * 0.344), W1 / (2 * 0.344 * camera.aspect)) * 1.04; const dv = camera.position.clone().sub(controls.target); if (dv.lengthSq() < 0.01) dv.set(0, 0.2, 1); camera.position.copy(controls.target).add(dv.normalize().multiplyScalar(d1)); camera.updateProjectionMatrix(); vhs.uniforms.res.value = [w * renderer.getPixelRatio(), h * renderer.getPixelRatio()]; ascii.uniforms.res.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio()); ascii.uniforms.cell.value = Math.max(4, Math.round(4.5 * renderer.getPixelRatio())); ascii.uniforms.amount.value = variant === 's' ? 0.32 : variant === 'w' ? 0.22 : variant === 'y' ? 0.38 : variant === 'z' ? 0.4 : 0.6; return; }
    if (portrait) { mixed.position.set(0, 2.4, 0); kit.position.set(0, -2.5, 0); mixed.scale.setScalar(0.88); } else { mixed.position.set(-2.8, 0, 0); kit.position.set(2.6, 0, 0); mixed.scale.setScalar(1.0); }
    const H = portrait ? 10.6 : 5.6, W = portrait ? 5.0 : 12.0;
    const dist = Math.max(H / (2 * 0.344), W / (2 * 0.344 * camera.aspect)) * 1.04;
    const dirv = camera.position.clone().sub(controls.target); if (dirv.lengthSq() < 0.01) dirv.set(0, 0.2, 1);
    camera.position.copy(controls.target).add(dirv.normalize().multiplyScalar(dist));
    camera.updateProjectionMatrix(); vhs.uniforms.res.value = [w * renderer.getPixelRatio(), h * renderer.getPixelRatio()];
    ascii.uniforms.res.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio()); ascii.uniforms.cell.value = Math.max(4, Math.round(4.5 * renderer.getPixelRatio())); ascii.uniforms.amount.value = 0.2;
  };
  camera.position.set(0, 1.0, 12); resize(); window.addEventListener('resize', resize);

  const _e = new THREE.Euler(), _q = new THREE.Quaternion();
  const stemDuration = sSway ? 2.15 : 1.4;
  const petalDuration = 2.5;
  const fadeMaterials = new Map<THREE.Group, THREE.Material[]>();
  if (sSway) {
    for (const { pivot } of blooms) {
      if (pivot.parent !== mixed) continue;
      const copies = new Map<THREE.Material, THREE.Material>();
      pivot.traverse(object => {
        if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
        const original: THREE.Material = object.material;
        let material = copies.get(original);
        if (!material) {
          material = original.clone();
          copies.set(original, material);
        }
        object.material = material;
      });
      fadeMaterials.set(pivot, [...copies.values()]);
    }
  }
  const doneAt = sSway
    ? Math.max(...blooms.flatMap(b => (b.petals ?? []).map(petal => b.delay + stemDuration + petal.delay + petalDuration)))
    : grow ? 5.2 : 4.2;
  let raf = 0, done = false; const t0 = performance.now();
  let bloomStart: number | undefined;
  const frame = (now: number) => {
    const start = sSway ? (bloomStart ?? now) : t0;
    const t = opts.freezeAt ?? (reduce ? 99 : (now - start) / 1000);
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    blooms.forEach((b, i) => {
      if (sSway && b.pivot.parent === mixed) {
        const elapsed = t - b.delay;
        const growth = clamp(elapsed / stemDuration);
        b.pivot.visible = growth > 0;
        b.pivot.scale.setScalar(growth);
        const materials = fadeMaterials.get(b.pivot);
        if (materials) {
          const opacity = ease(elapsed / 0.65);
          for (const material of materials) {
            material.opacity = opacity;
            material.transparent = opacity < 1;
          }
        }
        if (b.head && b.hs && b.petals) {
          const sinceStemGrew = elapsed - stemDuration;
          const swelling = ease(sinceStemGrew / petalDuration);
          b.head.scale.copy(b.hs).multiplyScalar(THREE.MathUtils.lerp(0.34, 1, swelling));
          for (const { tilt, closedAngle, openAngle, delay } of b.petals) {
            const opening = ease((sinceStemGrew - delay) / petalDuration);
            tilt.rotation.x = THREE.MathUtils.lerp(closedAngle, openAngle, opening);
            tilt.scale.setScalar(THREE.MathUtils.lerp(0.64, 1, opening));
          }
        }
      } else if (grow && (b.head || b.grow)) {
        const p = Math.min(1, Math.max(0, (t - b.delay) / stemDuration)); const gy = Math.max(0.001, 1 - Math.pow(1 - p, 3)); const gx = Math.max(0.001, Math.min(1, p * 3));
        b.pivot.scale.set(gx, gy, gx);
        if (b.head && b.hs) { const ho = Math.max(0.001, elastic((t - b.delay - 0.95) / 1.5)); b.head.scale.copy(b.hs).multiplyScalar(ho); }
      } else { const g = Math.max(0.001, elastic((t - b.delay) / 1.6)); b.pivot.scale.setScalar(g); }
      b.pivot.rotation.z = -mx * (0.1 + (i % 5) * 0.012) + Math.sin(t * 0.9 + b.seed * 0.7) * 0.014 + (sSway ? Math.sin(t * 1.7 + b.seed * 1.9) * 0.006 : 0);
      b.pivot.rotation.x = my * 0.05 + Math.sin(t * 0.7 + b.seed) * (sSway ? 0.01 : 0.008);
      if (sSway && b.head && b.hq) { _e.set(Math.sin(t * 0.8 + b.seed * 1.3) * 0.035, 0, Math.cos(t * 0.62 + b.seed * 0.9) * 0.028); _q.setFromEuler(_e); b.head.quaternion.copy(b.hq).multiply(_q); }
    });
    world.rotation.y = Math.sin(t * 0.35) * 0.1 * (1 - ease((t - 8) / 2));
    controls.update(); vhs.uniforms.time.value = opts.freezeAt ? 3.7 : now / 1000; composer.render();
    // Start the continuous bloom timeline after the initial render and shader setup.
    if (sSway && bloomStart === undefined) bloomStart = performance.now();
    if (t > doneAt && !done) { done = true; onDone(); }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); for (const materials of fadeMaterials.values()) for (const material of materials) material.dispose(); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onWinMove); controls.dispose(); composer.dispose(); renderer.dispose(); };
}
