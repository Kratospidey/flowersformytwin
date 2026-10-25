import * as THREE from 'three';

// A real bouquet wrap: pleated blush paper cone, scalloped cream fabric overlay, satin ribbon, bow, pearls.
// local y: -0.55 (stem end) .. +0.65 (open top)
export function makeCoquetteWrap(paper = 0xf6c3d3, fabric = 0xfff4ee, ribbon = 0xf08fb0) {
  const g = new THREE.Group();
  const H = 1.5, rB = 0.09, rT = 0.98;
  const cone = (rTop: number, h: number, pleats: number, scallop: number, amp: number, mat: THREE.Material, y0: number) => {
    const geo = new THREE.CylinderGeometry(rTop, rB, h, 72, 14, true);
    const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const th = Math.atan2(z, x); const u = (y + h / 2) / h;
      const k = 1 + amp * Math.sin(pleats * th + u * 1.5) * (0.15 + u) + 0.02 * Math.sin(th * 3 + u * 9);
      p.setXYZ(i, x * k, y + (u > 0.97 ? scallop * Math.abs(Math.sin(pleats * 0.5 * th)) - scallop * 0.5 : 0), z * k);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.position.y = y0 + h / 2; return m;
  };
  const paperMat = new THREE.MeshStandardMaterial({ color: paper, roughness: 0.85, side: THREE.DoubleSide });
  const fabricMat = new THREE.MeshStandardMaterial({ color: fabric, roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.93 });
  g.add(cone(rT, H, 14, 0.14, 0.1, paperMat, -0.55));
  const lace = cone(rT * 0.8, H * 0.72, 18, 0.1, 0.06, fabricMat, -0.55 + 0.08); lace.scale.setScalar(1.015); g.add(lace);
  const satin = new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.25, metalness: 0.1, emissive: ribbon, emissiveIntensity: 0.06 });
  const white = new THREE.MeshStandardMaterial({ color: 0xfff6f8, roughness: 0.4 });
  // ribbon band follows the cone
  const bandY = -0.02, bandR = rB + ((bandY + 0.55) / H) * (rT - rB) + 0.03;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(bandR + 0.02, bandR - 0.015, 0.1, 48, 1, true), satin); band.material.side = THREE.DoubleSide; band.position.y = bandY; g.add(band);
  // bow: flat satin wings and notched tails (shape geometry, not tubes)
  const bow = new THREE.Group(); bow.position.set(0, bandY + 0.02, bandR + 0.04); bow.scale.setScalar(1.15);
  // classic two-loop bow: each loop is an open ribbon ring (hole in the middle), no filler
  const loop = (hole: number) => {
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.08, 0.3, 0.38, 0.36, 0.5, 0.18); sh.bezierCurveTo(0.58, 0.04, 0.56, -0.14, 0.46, -0.22); sh.bezierCurveTo(0.3, -0.3, 0.08, -0.14, 0, 0);
    const h = new THREE.Path(); const c = [0.3, 0.08];
    const pts: [number, number][] = []; for (let i = 0; i < 24; i++) { const t = (i / 24) * Math.PI * 2; pts.push([c[0] + Math.cos(t) * 0.15 * hole, c[1] + Math.sin(t) * 0.085 * hole * (1 + 0.25 * Math.cos(t))]); }
    h.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => h.lineTo(p[0], p[1])); h.closePath(); sh.holes.push(h);
    return new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.014, bevelSegments: 3, curveSegments: 20 });
  };
  const wingGeo = loop(1);
  const tailShape = new THREE.Shape(); tailShape.moveTo(-0.05, 0); tailShape.lineTo(0.05, 0); tailShape.bezierCurveTo(0.07, -0.2, 0.08, -0.35, 0.09, -0.52); tailShape.lineTo(0, -0.43); tailShape.lineTo(-0.09, -0.52); tailShape.bezierCurveTo(-0.08, -0.35, -0.07, -0.2, -0.05, 0);
  const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.012, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 });
  const satin2 = satin.clone(); satin2.side = THREE.DoubleSide;
  [-1, 1].forEach((s) => {
    const t = new THREE.Mesh(tailGeo, satin2); t.position.set(s * 0.05, -0.04, -0.005); t.rotation.z = s * 0.28; bow.add(t);
    const w = new THREE.Mesh(wingGeo, satin2); w.scale.x = s; w.rotation.z = s * 0.12; w.position.z = 0.012; bow.add(w);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), satin); knot.scale.set(1.15, 1.0, 0.75); knot.position.set(0, 0, 0.04); bow.add(knot);
  g.add(bow);
  // pearls along the top edge
  const pearl = new THREE.MeshStandardMaterial({ color: 0xfffaf5, roughness: 0.2, metalness: 0.2 });
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const p = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), pearl); const r = rT * 0.8 * 1.02 * 0.99; p.position.set(Math.cos(a) * r, -0.55 + 0.08 + H * 0.72, Math.sin(a) * r); g.add(p); }
  return g;
}
