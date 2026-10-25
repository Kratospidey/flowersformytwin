import * as THREE from 'three';

const RAMP = ' .,:;-~=+*xo#%@';
function atlas() {
  const N = RAMP.length, S = 24;
  const c = document.createElement('canvas'); c.width = N * S; c.height = S;
  const g = c.getContext('2d')!; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = '#fff'; g.font = `bold ${Math.round(S * 0.9)}px "Courier New", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < N; i++) g.fillText(RAMP[i], i * S + S / 2, S / 2 + 1);
  const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
}

// fine-grained colour ASCII overlay (same idea as PixiJS AsciiFilter, sized small so it reads as texture)
export const makeAsciiShader = () => ({
  uniforms: { tDiffuse: { value: null as any }, res: { value: new THREE.Vector2(1, 1) }, cell: { value: 7 }, atlas: { value: atlas() }, n: { value: RAMP.length }, amount: { value: 0.6 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse, atlas; uniform vec2 res; uniform float cell, n, amount; varying vec2 vUv;
    void main(){
      vec4 o = texture2D(tDiffuse, vUv);
      vec2 px = vUv * res;
      vec2 id = floor(px / cell);
      vec2 ctr = (id + 0.5) * cell / res;
      vec2 d = 0.25 * cell / res;
      vec3 c = (texture2D(tDiffuse, ctr + vec2(-d.x,-d.y)).rgb + texture2D(tDiffuse, ctr + vec2(d.x,-d.y)).rgb + texture2D(tDiffuse, ctr + vec2(-d.x,d.y)).rgb + texture2D(tDiffuse, ctr + vec2(d.x,d.y)).rgb) * 0.25;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      float idx = floor(clamp(pow(l, 0.8) * 1.6, 0.0, 0.999) * n);
      vec2 f = fract(px / cell);
      float m = texture2D(atlas, vec2((idx + f.x) / n, f.y)).r;
      vec3 a = c * (0.25 + 1.9 * m) * (0.5 + 0.9 * l + 0.4);
      gl_FragColor = vec4(mix(o.rgb, a, amount), 1.0);
    }`,
});
