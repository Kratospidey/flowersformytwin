import * as THREE from 'three';

// tight satin spiral wrap + big bow, centred on the stem bundle (origin = wrap centre)
export function makeCoquetteWrap(ribbon = 0xf7a8c4, accent = 0xfff3f6) {
  const g = new THREE.Group();
  const satin = new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.28, metalness: 0.1, emissive: ribbon, emissiveIntensity: 0.06 });
  const white = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.4 });
  // spiral ribbon that hugs the narrowing stem bundle
  const pts: THREE.Vector3[] = [];
  const turns = 6, steps = 120;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps; const a = u * turns * Math.PI * 2;
    const r = 0.17 + 0.2 * u;
    pts.push(new THREE.Vector3(Math.cos(a) * r, -0.5 + u * 0.78, Math.sin(a) * r));
  }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 360, 0.042, 8, false), satin);
  tube.scale.set(1, 1, 1); g.add(tube);
  // soft collar ring on top
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.045, 10, 36), satin); ring.rotation.x = Math.PI / 2; ring.position.y = 0.3; g.add(ring);
  // bow at the front: two soft wings, a knot, two ribbon tails
  const bow = new THREE.Group(); bow.position.set(0, 0.02, 0.38); bow.scale.setScalar(1.15);
  [-1, 1].forEach((s) => {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), satin);
    wing.scale.set(1.25, 0.72, 0.22); wing.position.set(s * 0.23, 0.07, 0); wing.rotation.z = s * 0.38; bow.add(wing);
    const sheen = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), white);
    sheen.scale.set(0.9, 0.3, 0.2); sheen.position.set(s * 0.22, 0.09, 0.012); sheen.rotation.z = s * 0.38; bow.add(sheen);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.55, 0.014), satin);
    tail.geometry.translate(0, -0.27, 0); tail.position.set(s * 0.05, -0.02, -0.01); tail.rotation.z = s * 0.3; bow.add(tail);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), satin); knot.scale.set(1, 1.1, 0.9); knot.position.set(0, 0.04, 0.02); bow.add(knot);
  // tiny pearls on the ring
  const pearl = new THREE.MeshStandardMaterial({ color: 0xfffaf5, roughness: 0.2, metalness: 0.2 });
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; const p = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), pearl); p.position.set(Math.cos(a) * 0.4, 0.3, Math.sin(a) * 0.4); g.add(p); }
  g.add(bow);
  return g;
}
