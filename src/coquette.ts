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
  const bow = new THREE.Group(); bow.position.set(0, bandY + 0.02, bandR + 0.04); bow.scale.setScalar(1.3);
  const wingShape = new THREE.Shape(); wingShape.moveTo(0, 0); wingShape.bezierCurveTo(0.12, 0.2, 0.34, 0.26, 0.42, 0.15); wingShape.bezierCurveTo(0.47, 0.05, 0.46, -0.1, 0.4, -0.17); wingShape.bezierCurveTo(0.3, -0.2, 0.12, -0.1, 0, 0);
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.015, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 16 });
  const tailShape = new THREE.Shape(); tailShape.moveTo(-0.045, 0); tailShape.lineTo(0.045, 0); tailShape.lineTo(0.06, -0.5); tailShape.lineTo(0, -0.43); tailShape.lineTo(-0.06, -0.5); tailShape.closePath();
  const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.01, bevelEnabled: false });
  const satin2 = satin.clone(); satin2.side = THREE.DoubleSide;
  [-1, 1].forEach((s) => {
    const w = new THREE.Mesh(wingGeo, satin2); w.scale.x = s; w.rotation.z = s * 0.1; w.position.z = 0.01; bow.add(w);
    const inner = new THREE.Mesh(wingGeo, white); inner.scale.set(s * 0.4, 0.28, 1); inner.position.set(s * 0.07, 0.01, 0.032); inner.rotation.z = s * 0.1; bow.add(inner);
    const t = new THREE.Mesh(tailGeo, satin2); t.position.set(s * 0.06, -0.02, 0.0); t.rotation.z = s * 0.22; bow.add(t);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), satin); knot.scale.set(1.1, 1.0, 0.8); knot.position.set(0, 0, 0.025); bow.add(knot);
  g.add(bow);
  // pearls along the top edge
  const pearl = new THREE.MeshStandardMaterial({ color: 0xfffaf5, roughness: 0.2, metalness: 0.2 });
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const p = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), pearl); const r = rT * 0.8 * 1.02 * 0.99; p.position.set(Math.cos(a) * r, -0.55 + 0.08 + H * 0.72, Math.sin(a) * r); g.add(p); }
  return g;
}
