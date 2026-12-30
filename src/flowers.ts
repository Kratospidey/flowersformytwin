import * as THREE from 'three';

const rnd = (() => { let s = 12345; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

function tex(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 128, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const gray = (v: number) => { const n = Math.round(v * 255); return `rgb(${n},${n},${n})`; };

// greyscale petal textures: multiplied by the petal colour, so one texture works for every colour
export const lilyTex = () => tex((g, w, h) => {
  g.fillStyle = gray(0.98); g.fillRect(0, 0, w, h);
  // y=0 is the petal tip, y=h the base
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, gray(1)); gr.addColorStop(0.6, gray(0.93)); gr.addColorStop(1, gray(0.55));
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = gray(0.72); g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h * 0.08); g.lineTo(w / 2, h); g.stroke();
  g.strokeStyle = gray(0.85); g.lineWidth = 1.5;
  for (let i = -3; i <= 3; i++) { if (!i) continue; g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w / 2 + i * 14, h * 0.5, w / 2 + i * 9, h * 0.1); g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = w / 2 + (rnd() - 0.5) * w * 0.55, y = h * (0.45 + rnd() * 0.45); g.fillStyle = gray(0.38 + rnd() * 0.15); g.beginPath(); g.arc(x, y, 1.2 + rnd() * 2.2, 0, 7); g.fill(); }
});
export const tulipTex = () => tex((g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, gray(1)); gr.addColorStop(0.55, gray(0.9)); gr.addColorStop(1, gray(0.6));
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 22; i++) { const x = rnd() * w; g.strokeStyle = gray(0.8 + rnd() * 0.12); g.lineWidth = 1 + rnd() * 2; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + (w / 2 - x) * 0.3, h * 0.5, w / 2 + (x - w / 2) * 0.35, 0); g.stroke(); }
  const fl = g.createLinearGradient(0, 0, w, 0); fl.addColorStop(0, 'rgba(255,255,255,0)'); fl.addColorStop(0.5, 'rgba(255,255,255,0.35)'); fl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = fl; g.fillRect(0, 0, w, h * 0.8);
});

export const lotusTex = (tipHex: string, baseHex: string) => tex((g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, tipHex); gr.addColorStop(0.45, '#ffc3d9'); gr.addColorStop(1, baseHex);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(190,70,120,0.28)'; g.lineWidth = 1.4;
  for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(w / 2 + i * 3, h); g.quadraticCurveTo(w / 2 + i * 13, h * 0.5, w / 2 + i * 5, h * 0.04); g.stroke(); }
  const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(255,255,255,0.25)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(255,255,255,0.2)');
  g.fillStyle = sh; g.fillRect(0, 0, w, h);
});
export function lotusPetalGeo(L: number, W: number, cup: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 12, 24);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    const prof = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.7))), 0.6);
    const w = W * (0.12 + 0.88 * prof) * (v > 0.93 ? 1 - (v - 0.93) * 6 : 1);
    const z = -cup * W * e * e * (0.5 + v) + curl * Math.pow(v, 3) * L;
    p.setXYZ(i, (u - 0.5) * 2 * w, v * L, z);
  }
  g.computeVertexNormals(); return g;
}

export function edelweissPetalGeo(L: number, W: number, cup: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 16, 32);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    const prof = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.82))), 0.55);
    const tip = v > 0.94 ? 1 - Math.pow((v - 0.94) / 0.06, 1.6) * 0.85 : 1;
    const w = W * (0.22 + 0.78 * prof) * tip;
    const z = -cup * W * e * e * (0.55 + 0.45 * v) + curl * Math.pow(v, 2.2) * L + 0.012 * L * Math.sin(v * 10 + e * 1.5) * Math.pow(e, 2) * Math.pow(v, 3);
    p.setXYZ(i, (u - 0.5) * 2 * w, v * L, z);
  }
  g.computeVertexNormals(); return g;
}

// snake's head fritillary tepal: built in bell space, hanging along -Y, bulging out along +Z
export function fritPetalGeo(L: number, W: number, flare: number, cup: number) {
  const g = new THREE.PlaneGeometry(1, 1, 12, 26);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    // v = 0 at the neck, 1 at the mouth edge
    const prof = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.6))), 0.62);
    const tip = v > 0.86 ? 1 - Math.pow((v - 0.86) / 0.14, 1.5) * 0.8 : 1;
    const w = W * (0.16 + 0.84 * prof) * tip;
    const z = flare * L * Math.pow(v, 1.7) - cup * W * e * e * (0.3 + 0.7 * v);
    p.setXYZ(i, (u - 0.5) * 2 * w, -v * L, z);
  }
  g.computeVertexNormals(); return g;
}

// marigold petal: a small ruffled fan, narrow at the base, wide and frilled at the tip
// (built in head space, growing along +Y from the centre)
export function marigoldPetalGeo(L: number, W: number, cup: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 18, 14);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    const prof = Math.pow(v, 0.5);
    const frill = 1 + 0.14 * Math.sin(v * 7.2 + u * 11.5) * v;
    const w = W * (0.16 + 0.84 * prof) * frill;
    const z = -cup * W * e * e * (0.45 + 0.55 * v) + curl * Math.pow(v, 2.2) * L + 0.05 * L * Math.sin(u * Math.PI * 4) * Math.pow(v, 1.6);
    p.setXYZ(i, (u - 0.5) * 2 * w, v * L, z);
  }
  g.computeVertexNormals(); return g;
}

export function lilyPetalGeo(L: number, W: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 14, 30);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    const prof = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 0.72))), 0.75);
    const w = W * (0.16 + 0.84 * prof) * (v > 0.97 ? 0.3 : 1);
    const z = curl * Math.pow(v, 2.4) * L + 0.05 * L * Math.sin(v * 17 + e * 2) * Math.pow(e, 1.6) * v - 0.05 * L * Math.exp(-Math.pow((u - 0.5) * 7, 2)) * (1 - v * 0.5) - 0.12 * W * e * e;
    p.setXYZ(i, (u - 0.5) * 2 * w, v * L, z);
  }
  g.computeVertexNormals(); return g;
}
export function tulipPetalGeo(L: number, W: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 12, 20);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const e = Math.abs(u - 0.5) * 2;
    const prof = Math.pow(Math.max(0, Math.sin(Math.PI * (0.05 + 0.9 * Math.pow(v, 0.8)))), 0.5);
    const w = W * (0.22 + 0.78 * prof) * (v > 0.96 ? 0.55 : 1);
    const z = -0.5 * W * e * e * (0.6 + v) + curl * Math.pow(v, 3) * L;
    p.setXYZ(i, (u - 0.5) * 2 * w, v * L, z);
  }
  g.computeVertexNormals(); return g;
}

const stamenMat = new THREE.MeshStandardMaterial({ color: 0xf2f0d8, roughness: 0.6 });
const antherMat = new THREE.MeshStandardMaterial({ color: 0xa8470f, roughness: 0.8 });
const pistilMat = new THREE.MeshStandardMaterial({ color: 0x9bc86a, roughness: 0.6 });

export type PetalBloom = {
  tilt: THREE.Group;
  closedAngle: number;
  openAngle: number;
  delay: number;
};

export function makeFlowerKit(animatePetals = false) {
  const petalBlooms = new WeakMap<THREE.Group, PetalBloom[]>();
  const addPetalBloom = (head: THREE.Group, tilt: THREE.Group, closedAngle: number, delay: number) => {
    if (!animatePetals) return;
    let petals = petalBlooms.get(head);
    if (!petals) {
      petals = [];
      petalBlooms.set(head, petals);
    }
    petals.push({ tilt, closedAngle, openAngle: tilt.rotation.x, delay });
  };

  const lt = lilyTex(), tt = tulipTex();
  const lg = lilyPetalGeo(1.0, 0.3, 0.75), tg = tulipPetalGeo(0.95, 0.3, 0.06);
  const lilyMat = (c: number, m = 1) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(m), map: lt, roughness: 0.42, side: THREE.DoubleSide, emissive: new THREE.Color(c), emissiveIntensity: 0.05 });
  const tulipMat = (c: number, m = 1) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(m), map: tt, roughness: 0.3, side: THREE.DoubleSide, emissive: new THREE.Color(c), emissiveIntensity: 0.05 });
  const makeLily = (color: number, open = 1) => {
    const head = new THREE.Group(); const a = lilyMat(color, 1), b = lilyMat(color, 0.9);
    for (let p = 0; p < 6; p++) {
      const piv = new THREE.Group(); piv.rotation.y = p * (Math.PI / 3);
      const tilt = new THREE.Group(); tilt.position.z = 0.02; tilt.rotation.x = (0.28 + 0.62 * open) + (p % 2) * 0.1 * open;
      const m = new THREE.Mesh(lg, p % 2 ? b : a); m.scale.set(p % 2 ? 0.82 : 0.95, 0.8, 1); tilt.add(m); piv.add(tilt); head.add(piv);
      addPetalBloom(head, tilt, -0.45, p % 2 ? 0 : 0.12);
    }
    if (open > 0.5) {
      for (let s = 0; s < 6; s++) {
        const ang = s * (Math.PI / 3) + 0.3; const dir = new THREE.Vector3(Math.sin(ang) * (0.3 + 0.12 * (s % 2)), 0.6, Math.cos(ang) * (0.3 + 0.12 * (s % 2)));
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.01, 0.75, 5), stamenMat); st.position.copy(dir.clone().multiplyScalar(0.5)); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); head.add(st);
        const an = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.07, 3, 6), antherMat); an.position.copy(dir.clone().multiplyScalar(1.0)); an.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dir.z, 0.2, -dir.x).normalize()); head.add(an);
      }
      const pis = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.8, 5), pistilMat); pis.position.set(0, 0.42, 0.04); pis.rotation.x = 0.1; head.add(pis);
    }
    return head;
  };
  const makeTulip = (color: number) => {
    const head = new THREE.Group(); const a = tulipMat(color, 1), b = tulipMat(color, 0.85);
    for (let p = 0; p < 6; p++) {
      const inner = p >= 3; const piv = new THREE.Group(); piv.rotation.y = (p % 3) * (Math.PI * 2 / 3) + (inner ? Math.PI / 3 : 0);
      const tilt = new THREE.Group(); tilt.position.z = inner ? 0.06 : 0.1; tilt.rotation.x = inner ? 0.02 : 0.1;
      const m = new THREE.Mesh(tg, inner ? b : a); m.scale.set(inner ? 0.95 : 1.05, inner ? 1.0 : 0.96, 1); tilt.add(m); piv.add(tilt); head.add(piv);
      addPetalBloom(head, tilt, -0.35, inner ? 0 : 0.15);
    }
    const cal = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0x4c7a32, roughness: 0.6 })); cal.position.y = -0.02; head.add(cal);
    return head;
  };
  const lotusMats: Record<string, THREE.MeshStandardMaterial> = {};
  const lotusMat = (k: string, tip: string, base: string) => lotusMats[k] ??= new THREE.MeshStandardMaterial({ map: lotusTex(tip, base), roughness: 0.38, side: THREE.DoubleSide, emissive: new THREE.Color(0xff7aa8), emissiveIntensity: 0.05 });
  const lotusGeos = [lotusPetalGeo(1.0, 0.27, 0.6, -0.35), lotusPetalGeo(0.92, 0.25, 0.8, -0.2), lotusPetalGeo(0.78, 0.22, 1.0, -0.1)];
  const pod = new THREE.MeshStandardMaterial({ color: 0xe9c93a, roughness: 0.55 });
  const makeLotus = (deep = false) => {
    const head = new THREE.Group();
    const m = deep ? lotusMat('d', '#ff3d8a', '#ffe9f1') : lotusMat('p', '#ff8fbe', '#fff6f2');
    const rings: [number, number, number, number, number][] = [[7, 0.95, 0, 0, 0], [7, 0.68, 1, 0.45, 0.0], [6, 0.42, 1, 0.2, 0.05], [5, 0.2, 2, 0.5, 0.1]];
    rings.forEach(([n, tl, gi, off, lift], ri) => {
      for (let q = 0; q < n; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / n) * Math.PI * 2 + ri * 0.4 + off;
        const tilt = new THREE.Group(); tilt.position.set(0, lift * 0.3, 0.04 + 0.03 * ri); tilt.rotation.x = tl;
        const mesh = new THREE.Mesh(lotusGeos[gi], m); mesh.scale.set(1, 0.95 - ri * 0.03, 1); tilt.add(mesh); piv.add(tilt); head.add(piv);
      }
    });
    const seed = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.05, 0.1, 14), pod); seed.position.y = 0.2; head.add(seed);
    const top = new THREE.Mesh(new THREE.CircleGeometry(0.1, 14), new THREE.MeshStandardMaterial({ color: 0xb9d36a, roughness: 0.7 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.255; head.add(top);
    for (let s = 0; s < 22; s++) { const a = (s / 22) * Math.PI * 2; const r = 0.13 + 0.06 * (s % 2);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.2, 4), pod); st.position.set(Math.sin(a) * r, 0.2, Math.cos(a) * r); st.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35); head.add(st); }
    return head;
  };
  const sunTex = tex((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffd21f'); gr.addColorStop(0.6, '#ffbf0a'); gr.addColorStop(1, '#d98a00');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(150,80,0,0.3)'; g.lineWidth = 1.5;
    for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(w / 2 + i * 4, h); g.lineTo(w / 2 + i * 10, h * 0.05); g.stroke(); }
  });
  const discTex = tex((g, w, h) => {
    g.fillStyle = '#3a1d08'; g.fillRect(0, 0, w, h);
    const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); rg.addColorStop(0, '#2a1204'); rg.addColorStop(0.55, '#4b2a0c'); rg.addColorStop(0.85, '#7a4a14'); rg.addColorStop(1, '#a8741f');
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { const a = i * 2.39996, r = Math.sqrt(i / 420) * w * 0.47; g.fillStyle = i % 3 ? 'rgba(20,8,0,0.55)' : 'rgba(210,150,50,0.45)'; g.beginPath(); g.arc(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 2 + r * 0.012, 0, 7); g.fill(); }
  }, 256, 256);
  const sunMat = new THREE.MeshStandardMaterial({ map: sunTex, roughness: 0.45, side: THREE.DoubleSide, emissive: new THREE.Color(0xffa800), emissiveIntensity: 0.06 });
  const sunGeos = [lotusPetalGeo(0.62, 0.11, 0.25, -0.45), lotusPetalGeo(0.56, 0.1, 0.3, -0.3)];
  const discMat = new THREE.MeshStandardMaterial({ map: discTex, roughness: 0.85 });
  const makeSunflower = () => {
    const head = new THREE.Group();
    [[17, 1.3, 0, 0.0], [17, 1.15, 1, 0.18]].forEach(([n, tl, gi, off], ri) => {
      for (let q = 0; q < (n as number); q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / (n as number)) * Math.PI * 2 + (off as number);
        const tilt = new THREE.Group(); tilt.position.set(0, ri * 0.02, 0.2); tilt.rotation.x = (tl as number) + ((q % 3) - 1) * 0.06;
        const m = new THREE.Mesh(sunGeos[gi as number], sunMat); tilt.add(m); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, -0.25, ri * 0.15);
      }
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.24, 0.1, 28), [discMat, discMat, new THREE.MeshStandardMaterial({ color: 0x4a7a2a }).clone()].map((x, i) => i === 0 ? new THREE.MeshStandardMaterial({ color: 0x5a3510, roughness: 0.9 }) : x)[0]);
    disc.position.y = 0.03; head.add(disc);
    const top = new THREE.Mesh(new THREE.CircleGeometry(0.27, 28), discMat); top.rotation.x = -Math.PI / 2; top.position.y = 0.085; head.add(top);
    return head;
  };
  const bgTex = tex((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff3fa4'); gr.addColorStop(0.55, '#e0198a'); gr.addColorStop(1, '#a50f66');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,200,230,0.35)'; g.lineWidth = 1;
    for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(w / 2 + i, h); g.quadraticCurveTo(w / 2 + i * 12, h * 0.5, w / 2 + i * 7, h * 0.06); g.stroke(); }
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  });
  const bgMat = new THREE.MeshStandardMaterial({ map: bgTex, roughness: 0.75, side: THREE.DoubleSide, emissive: new THREE.Color(0xff2a9a), emissiveIntensity: 0.07 });
  const bgBract = lotusPetalGeo(0.5, 0.3, 0.35, 0.15);
  const bgTube = new THREE.MeshStandardMaterial({ color: 0xfff6ee, roughness: 0.6 });
  const makeBougain = () => {
    const head = new THREE.Group();
    const clusters: [number, number, number][] = [[0, 0.12, 0], [0.34, -0.05, 0.1], [-0.3, 0.02, -0.12], [0.1, -0.2, 0.3], [-0.12, 0.3, 0.22]];
    clusters.forEach(([cx, cy, cz], ci) => {
      const cl = new THREE.Group(); cl.position.set(cx, cy, cz); cl.rotation.set(0.5 * Math.sin(ci * 2.1), ci * 1.3, 0.25 * Math.cos(ci));
      for (let b = 0; b < 3; b++) {
        const piv = new THREE.Group(); piv.rotation.y = (b / 3) * Math.PI * 2 + 0.4;
        const tilt = new THREE.Group(); tilt.rotation.x = 0.85 + 0.12 * ((ci + b) % 3); tilt.position.z = 0.02;
        const m = new THREE.Mesh(bgBract, bgMat); m.scale.setScalar(0.85 + 0.15 * ((ci * 3 + b) % 3) / 2); tilt.add(m); piv.add(tilt); cl.add(piv);
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.16, 6), bgTube); fl.position.set(Math.sin(piv.rotation.y) * 0.03, 0.09, Math.cos(piv.rotation.y) * 0.03); cl.add(fl);
      }
      head.add(cl);
    });
    return head;
  };

  // peony: dense layered rosette of cupped petals
  const peonyGeos = [lotusPetalGeo(1.0, 0.34, 0.85, -0.12), lotusPetalGeo(0.9, 0.3, 0.6, -0.06), lotusPetalGeo(0.72, 0.26, 0.4, 0.0)];
  const makePeony = (color: number) => {
    const head = new THREE.Group();
    const mats = [tulipMat(color, 1), tulipMat(color, 0.95), tulipMat(color, 0.88)];
    const rings: [number, number, number, number][] = [[10, 1.15, 0, 0], [8, 0.8, 1, 0.06], [6, 0.5, 1, 0.12], [5, 0.28, 2, 0.18]];
    rings.forEach(([n, tl, gi, lift], ri) => {
      for (let q = 0; q < n; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / n) * Math.PI * 2 + ri * 0.45;
        const tilt = new THREE.Group(); tilt.position.set(0, (lift as number) * 0.5, 0.05 - ri * 0.012); tilt.rotation.x = tl as number;
        const mesh = new THREE.Mesh(peonyGeos[gi as number], mats[ri === 0 ? 0 : ri === 3 ? 2 : 1]); mesh.scale.set(1, 0.92 - ri * 0.04, 1); tilt.add(mesh); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, 0.10, ri * 0.12);
      }
    });
    const cal = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), pistilMat); cal.position.y = -0.02; head.add(cal);
    return head;
  };
  // water lily: wide, nearly flat pointed petals around a yellow centre
  const wlGeos = [lilyPetalGeo(0.9, 0.16, 0.3), lilyPetalGeo(0.72, 0.14, 0.22)];
  const makeWaterlily = (color: number) => {
    const head = new THREE.Group(); const m1 = lilyMat(color, 1), m2 = lilyMat(color, 0.94);
    const rings: [number, number, number][] = [[13, 1.45, 0], [10, 1.18, 0], [7, 0.85, 1]];
    rings.forEach(([n, tl, gi], ri) => {
      for (let q = 0; q < n; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / n) * Math.PI * 2 + ri * 0.33;
        const tilt = new THREE.Group(); tilt.position.set(0, 0.03 * ri, 0.02); tilt.rotation.x = tl as number;
        const mesh = new THREE.Mesh(wlGeos[gi as number], ri === 2 ? m2 : m1); tilt.add(mesh); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, -0.2, ri * 0.12);
      }
    });
    const cc = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.1, 12), pod); cc.position.y = 0.08; head.add(cc);
    for (let s = 0; s < 16; s++) { const a = (s / 16) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.16, 4), pod);
      st.position.set(Math.sin(a) * 0.13, 0.1, Math.cos(a) * 0.13); st.rotation.set(Math.cos(a) * 0.55, 0, -Math.sin(a) * 0.55); head.add(st); }
    return head;
  };
  // lily of the valley: arching stalk with hanging white bells and basal leaves
  const lotvBellGeo = tulipPetalGeo(0.2, 0.105, 0.32);
  const makeLotv = () => {
    const head = new THREE.Group();
    const stemG = new THREE.MeshStandardMaterial({ color: 0x4a7d33, roughness: 0.6 });
    const bellMat = lilyMat(0xfefef4, 1);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.45, 0), new THREE.Vector3(0.28, 0.75, 0.02), new THREE.Vector3(0.5, 0.9, 0.04)]);
    head.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.014, 6, false), stemG));
    const NB = 7;
    for (let b = 0; b < NB; b++) {
      const u = 0.34 + b * 0.1;
      const p = curve.getPoint(u);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.08, 4), stemG);
      ped.position.set(p.x + 0.03, p.y - 0.03, p.z); ped.rotation.z = 0.6; head.add(ped);
      const bell = new THREE.Group(); bell.position.set(p.x + 0.06, p.y - 0.09, p.z);
      for (let q = 0; q < 5; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / 5) * Math.PI * 2;
        const tilt = new THREE.Group(); tilt.position.y = 0.03; tilt.rotation.x = Math.PI - 0.42;
        const m = new THREE.Mesh(lotvBellGeo, bellMat); tilt.add(m); piv.add(tilt); bell.add(piv);
        addPetalBloom(head, tilt, Math.PI - 0.2, b * 0.055);
      }
      head.add(bell);
    }
    const leafG = lilyPetalGeo(0.65, 0.14, 0.25);
    const lf = new THREE.MeshStandardMaterial({ color: 0x2f8a3c, roughness: 0.5, side: THREE.DoubleSide });
    [[0.5, 0.15], [-0.6, 2.6]].forEach(([rz, ry]) => {
      const m = new THREE.Mesh(leafG, lf); m.rotation.set(0, ry, rz); m.position.y = 0.02; head.add(m);
    });
    return head;
  };
  const makeDaisy = () => {
    const head = new THREE.Group();
    const ray = lotusPetalGeo(0.36, 0.068, 0.22, -0.07);
    const white = new THREE.MeshStandardMaterial({ color: 0xfffefa, roughness: 0.55, side: THREE.DoubleSide });
    for (let p = 0; p < 15; p++) {
      const piv = new THREE.Group(); piv.rotation.y = p * Math.PI * 2 / 15;
      const tilt = new THREE.Group(); tilt.position.z = 0.085; tilt.rotation.x = 1.43 + (p % 3) * 0.06;
      tilt.add(new THREE.Mesh(ray, white)); piv.add(tilt); head.add(piv);
      addPetalBloom(head, tilt, -0.18, (p % 3) * 0.06);
    }
    const disc = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 12), new THREE.MeshStandardMaterial({ color: 0xffc21b, roughness: 0.85 }));
    disc.scale.y = 0.48; disc.position.y = 0.025; head.add(disc);
    return head;
  };
  const makeLavender = () => {
    const head = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.022, 1.36, 7), new THREE.MeshStandardMaterial({ color: 0x567747 }));
    stem.position.y = 0.68; head.add(stem);
    const bud = new THREE.SphereGeometry(1, 8, 6);
    const violet = [0x7544ba, 0x9860df, 0xb78af4].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.6 }));
    for (let r = 0; r < 11; r++) {
      const t = r / 10, size = 1 - 0.42 * t;
      for (let p = 0; p < 5; p++) {
        const piv = new THREE.Group(); piv.rotation.y = p * Math.PI * 2 / 5 + r * 0.61;
        const tilt = new THREE.Group(); tilt.position.y = 0.32 + 1.02 * t + (p % 2) * 0.018; tilt.rotation.x = 0.91 - 0.46 * t;
        const floret = new THREE.Mesh(bud, violet[(p + r) % 3]);
        floret.scale.set(0.051, 0.103, 0.051).multiplyScalar(size); floret.position.y = 0.092 * size;
        tilt.add(floret); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, 0.18, t * 0.22);
      }
    }
    return head;
  };

  // edelweiss: broad woolly white star petals around a felted yellow heart
  const edTex = tex((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, gray(1)); gr.addColorStop(0.5, gray(1)); gr.addColorStop(0.88, gray(0.96)); gr.addColorStop(1, gray(0.9));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 340; i++) { const x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(255,255,255,${0.18 + rnd() * 0.45})`; g.lineWidth = 0.8 + rnd(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 8, y + (rnd() - 0.5) * 8); g.stroke(); }
    for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(232,231,220,${0.03 + rnd() * 0.08})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.4, 0, 7); g.fill(); }
    const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(226,224,210,0.10)'); sh.addColorStop(0.45, 'rgba(255,255,255,0.16)'); sh.addColorStop(1, 'rgba(226,224,210,0.10)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
    g.strokeStyle = gray(0.9); g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h * 0.06); g.lineTo(w / 2, h); g.stroke();
  });
  const edMat = (m = 1) => new THREE.MeshStandardMaterial({ color: new THREE.Color(0xf2fbff).multiplyScalar(m), map: edTex, roughness: 0.55, side: THREE.DoubleSide, emissive: new THREE.Color(0xf6fdff), emissiveIntensity: 0.52 });
  const edGeos = [edelweissPetalGeo(0.58, 0.132, 0.44, 0.07), edelweissPetalGeo(0.48, 0.115, 0.4, 0.055)];
  const edHeart = new THREE.MeshStandardMaterial({ color: 0xdfcf74, roughness: 0.95 });
  const edFloret = [0xffd11a, 0xf0b90a, 0xffe667].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.78, emissive: new THREE.Color(color), emissiveIntensity: 0.12 }));
  const edFuzz = new THREE.MeshStandardMaterial({ color: 0xe9e7d2, roughness: 0.98 });
  const makeEdelweiss = () => {
    const head = new THREE.Group();
    const outer = edMat(1), inner = edMat(0.96);
    const rings: [number, number, number, number][] = [[11, 1.3, 0, 0], [9, 1.1, 1, 0.015]];
    rings.forEach(([n, tl, gi, lift], ri) => {
      for (let q = 0; q < n; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / n) * Math.PI * 2 + ri * 0.39;
        const tilt = new THREE.Group(); tilt.position.set(0, lift, 0.03 + 0.02 * ri); tilt.rotation.x = tl + ((q % 3) - 1) * 0.045;
        const mesh = new THREE.Mesh(edGeos[gi], ri === 0 ? outer : inner);
        mesh.scale.set(ri === 0 ? 1 : 0.94, ri === 0 ? 1 : 0.9, 1); tilt.add(mesh); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, -0.1, ri * 0.12);
      }
    });
    // felted yellow heart: a shallow cushion of tiny florets ringed by woolly bracts
    const base = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12), edFuzz); base.scale.y = 0.34; base.position.y = 0.095; head.add(base);
    const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 12), edHeart); cushion.scale.y = 0.38; cushion.position.y = 0.125; head.add(cushion);
    for (let f = 0; f < 46; f++) {
      const a = f * 2.39996, r = Math.sqrt((f + 0.6) / 46) * 0.122;
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.031, 8, 6), edFloret[f % 3]);
      fl.position.set(Math.cos(a) * r, 0.168 + 0.03 * (1 - (r / 0.122) * (r / 0.122)), Math.sin(a) * r);
      fl.scale.y = 0.8; head.add(fl);
    }
    const calyx = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), new THREE.MeshStandardMaterial({ color: 0x8fa07a, roughness: 0.9 })); calyx.scale.y = 0.7; calyx.position.y = 0.02; head.add(calyx);
    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * Math.PI * 2 + 0.2;
      const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.1, 3), edFuzz);
      hair.position.set(Math.cos(a) * 0.15, 0.12, Math.sin(a) * 0.15); hair.rotation.set(Math.cos(a) * 0.95, 0, -Math.sin(a) * 0.95); head.add(hair);
    }
    return head;
  };
  // snake's head fritillary: nodding bells, purple-maroon with a faint checkerboard, a few white
  const fritTex = (base: string, light: string, dark: string) => tex((g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const n = 3, cw = w / n, ch = h / n;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      g.globalAlpha = 0.8;
      g.fillStyle = (r + c) % 2 ? light : dark;
      g.fillRect(c * cw + 1.5, r * ch + 1.5, cw - 3, ch - 3);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + rnd() * 0.05})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 3, 0, 7); g.fill(); }
    const sh = g.createLinearGradient(0, 0, 0, h); sh.addColorStop(0, 'rgba(255,255,255,0.12)'); sh.addColorStop(0.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.22)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
  }, 128, 128);
  const fritPurpleTex = fritTex('#a23470', '#e79cc4', '#54163c');
  const fritWhiteTex = fritTex('#f6f0e6', '#ffffff', '#c8bab2');
  const fritMatP = new THREE.MeshStandardMaterial({ map: fritPurpleTex, roughness: 0.45, side: THREE.DoubleSide, emissive: new THREE.Color(0xb03a7c), emissiveIntensity: 0.5 });
  const fritMatPale = new THREE.MeshStandardMaterial({ color: 0xe6b6d0, map: fritPurpleTex, roughness: 0.45, side: THREE.DoubleSide, emissive: new THREE.Color(0xc45c94), emissiveIntensity: 0.42 });
  const fritMatWhite = new THREE.MeshStandardMaterial({ map: fritWhiteTex, roughness: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color(0xfff3e2), emissiveIntensity: 0.14 });
  const fritTepals = [fritPetalGeo(0.52, 0.15, 0.26, 0.5), fritPetalGeo(0.42, 0.125, 0.24, 0.5)];
  const fritNeck = new THREE.MeshStandardMaterial({ color: 0x4d6f3b, roughness: 0.85 });
  const makeFritillary = (white = false) => {
    const head = new THREE.Group();
    const bells = [
      { a: 0.4, r: 0.08, y: 0.02, s: 1.12, mat: white ? fritMatWhite : fritMatP, d: 0 },
      { a: 3.4, r: 0.1, y: -0.05, s: 0.92, mat: white ? fritMatWhite : fritMatPale, d: 0.18 },
      { a: 5.2, r: 0.09, y: -0.12, s: 0.78, mat: white ? fritMatWhite : fritMatP, d: 0.32 },
    ];
    bells.forEach(({ a, r, y, s, mat, d }) => {
      const piv = new THREE.Group(); piv.position.set(Math.sin(a) * r, y, Math.cos(a) * r); piv.rotation.y = a; head.add(piv);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.12, 5), fritNeck);
      ped.position.y = -0.055; piv.add(ped);
      const bell = new THREE.Group(); bell.position.y = -0.11; piv.add(bell);
      for (let k = 0; k < 6; k++) {
        const pk = new THREE.Group(); pk.rotation.y = (k / 6) * Math.PI * 2; bell.add(pk);
        const tilt = new THREE.Group(); tilt.rotation.x = -0.36; pk.add(tilt);
        const mesh = new THREE.Mesh(fritTepals[0], mat); mesh.scale.setScalar(s); tilt.add(mesh);
        addPetalBloom(head, tilt, -0.03, d + k * 0.015);
      }
      for (let k = 0; k < 6; k++) {
        const pk = new THREE.Group(); pk.rotation.y = (k / 6) * Math.PI * 2 + Math.PI / 6; bell.add(pk);
        const tilt = new THREE.Group(); tilt.position.y = -0.012; tilt.rotation.x = -0.3; pk.add(tilt);
        const mesh = new THREE.Mesh(fritTepals[1], mat); mesh.scale.setScalar(s * 0.9); tilt.add(mesh);
        addPetalBloom(head, tilt, -0.03, d + 0.05 + k * 0.015);
      }
      const nub = new THREE.Mesh(new THREE.SphereGeometry(0.022 * s, 8, 6), fritNeck); nub.position.y = 0.008; bell.add(nub);
    });
    return head;
  };
  // orchid: phalaenopsis bloom - five broad purple tepals around a small column, with a paler lip
  const orchTex = tex((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, gray(1)); gr.addColorStop(0.5, gray(0.95)); gr.addColorStop(1, gray(0.74));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = gray(0.82); g.lineWidth = 2;
    for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w / 2 + i * 15, h * 0.55, w / 2 + i * 9, h * 0.1); g.stroke(); }
    for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,255,255,${0.05 + rnd() * 0.13})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.4, 0, 7); g.fill(); }
    const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(255,255,255,0.16)'); sh.addColorStop(0.5, 'rgba(255,255,255,0.02)'); sh.addColorStop(1, 'rgba(255,255,255,0.16)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
  });
  const orchGeo = lotusPetalGeo(0.66, 0.46, 0.32, -0.14);
  const orchSmallGeo = lotusPetalGeo(0.48, 0.34, 0.34, -0.1);
  const orchLipGeo = lotusPetalGeo(0.26, 0.32, 0.95, 0.2);
  const orchMat = (m = 1) => new THREE.MeshStandardMaterial({ color: new THREE.Color(0xa855e0).multiplyScalar(m), map: orchTex, roughness: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color(0x8b34c8), emissiveIntensity: 0.3 });
  const orchLipMat = new THREE.MeshStandardMaterial({ color: 0xf2aef6, map: orchTex, roughness: 0.45, side: THREE.DoubleSide, emissive: new THREE.Color(0xd05ad0), emissiveIntensity: 0.3 });
  const orchColMat = new THREE.MeshStandardMaterial({ color: 0xf6e6ff, roughness: 0.5 });
  const makeOrchid = () => {
    const head = new THREE.Group();
    const m1 = orchMat(1), m2 = orchMat(0.9);
    const tepals: [number, number, THREE.BufferGeometry, THREE.Material, number, number][] = [
      [0, 0.78, orchGeo, m1, 1.0, 0],
      [Math.PI * 0.66, 0.84, orchSmallGeo, m2, 0.94, 0.06],
      [-Math.PI * 0.66, 0.84, orchSmallGeo, m2, 0.94, 0.06],
      [Math.PI * 0.32, 1.18, orchGeo, m1, 1.05, 0.12],
      [-Math.PI * 0.32, 1.18, orchGeo, m1, 1.05, 0.12],
    ];
    tepals.forEach(([ry, tiltX, geo, mat, sc, d]) => {
      const piv = new THREE.Group(); piv.rotation.y = ry;
      const tilt = new THREE.Group(); tilt.position.set(0, 0.02, 0.06); tilt.rotation.x = tiltX;
      const mesh = new THREE.Mesh(geo, mat); mesh.scale.setScalar(sc); tilt.add(mesh); piv.add(tilt); head.add(piv);
      addPetalBloom(head, tilt, -0.15, d);
    });
    const lipPiv = new THREE.Group(); lipPiv.rotation.y = Math.PI;
    const lip = new THREE.Group(); lip.position.set(0, 0, 0.1); lip.rotation.x = 1.15;
    lip.add(new THREE.Mesh(orchLipGeo, orchLipMat)); lipPiv.add(lip); head.add(lipPiv);
    addPetalBloom(head, lip, 0.1, 0.18);
    [-1, 1].forEach((s) => {
      const wing = new THREE.Group(); wing.rotation.y = s * 0.5; wing.position.set(s * 0.02, 0.02, 0.09);
      const wm = new THREE.Mesh(orchLipGeo, orchLipMat); wm.scale.setScalar(0.55); wing.add(wm); head.add(wing);
    });
    const col = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), orchColMat); col.scale.set(0.7, 0.9, 1.3); col.position.set(0, 0.05, 0.16); head.add(col);
    return head;
  };
  // marigold: a dense pompon of ruffled orange petals packed in tight rings
  const marTex = tex((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, gray(1)); gr.addColorStop(0.55, gray(0.94)); gr.addColorStop(1, gray(0.7));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) { const x = rnd() * w; g.strokeStyle = gray(0.85 + rnd() * 0.1); g.lineWidth = 1 + rnd() * 2.2; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + (w / 2 - x) * 0.35, h * 0.5, w / 2 + (x - w / 2) * 0.4, 0); g.stroke(); }
    for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.09})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 0.8 + rnd() * 2, 0, 7); g.fill(); }
    const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(120,40,0,0.14)'); sh.addColorStop(0.5, 'rgba(255,255,255,0.12)'); sh.addColorStop(1, 'rgba(120,40,0,0.14)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
  });
  const marMats = [0xff4b00, 0xff7800, 0xffb000].map((color) => new THREE.MeshStandardMaterial({ color, map: marTex, roughness: 0.58, side: THREE.DoubleSide, emissive: new THREE.Color(color), emissiveIntensity: 0.32 }));
  const marGeos = [marigoldPetalGeo(0.3, 0.115, 0.5, 0.08), marigoldPetalGeo(0.24, 0.1, 0.62, 0.14), marigoldPetalGeo(0.17, 0.082, 0.8, 0.2)];
  const marCalyx = new THREE.MeshStandardMaterial({ color: 0x6f8b39, roughness: 0.9 });
  const makeMarigold = () => {
    const head = new THREE.Group();
    const rings: [number, number, number, number, number][] = [[16, 1.24, 0, 1.0, 0], [15, 1.12, 0.035, 0.99, 0], [14, 0.98, 0.07, 0.96, 1], [12, 0.84, 0.105, 0.92, 1], [11, 0.7, 0.14, 0.87, 1], [9, 0.54, 0.172, 0.8, 2], [7, 0.36, 0.198, 0.72, 2], [5, 0.18, 0.218, 0.62, 2]];
    rings.forEach(([n, tl, y, sc, gi], ri) => {
      for (let q = 0; q < n; q++) {
        const piv = new THREE.Group(); piv.rotation.y = (q / n) * Math.PI * 2 + ri * 0.39;
        const tilt = new THREE.Group(); tilt.position.set(0, y, 0.018 + 0.009 * ri); tilt.rotation.x = tl + ((q % 3) - 1) * 0.07; tilt.rotation.z = ((q % 4) - 1.5) * 0.045;
        const mesh = new THREE.Mesh(marGeos[gi], marMats[(ri + (q % 2)) % 3]); mesh.scale.setScalar(sc * (0.94 + 0.12 * ((q * 7 + ri * 3) % 5) / 4));
        tilt.add(mesh); piv.add(tilt); head.add(piv);
        addPetalBloom(head, tilt, -0.2, ri * 0.05 + q * 0.004);
      }
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 10), marMats[2]); core.scale.y = 0.8; core.position.y = 0.225; head.add(core);
    for (let f = 0; f < 26; f++) { const a = f * 2.39996, r = Math.sqrt((f + 0.5) / 26) * 0.06; const b = new THREE.Mesh(new THREE.SphereGeometry(0.019, 8, 6), marMats[f % 3]); b.position.set(Math.cos(a) * r, 0.24 + 0.012 * (1 - r / 0.06), Math.sin(a) * r); head.add(b); }
    const cal = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), marCalyx); cal.scale.y = 0.72; cal.position.y = 0.005; head.add(cal);
    return head;
  };
  return { makeLily, makeTulip, makeLotus, makeSunflower, makeBougain, makePeony, makeWaterlily, makeLotv, makeDaisy, makeLavender, makeEdelweiss, makeFritillary, makeOrchid, makeMarigold, petalBlooms };
}
