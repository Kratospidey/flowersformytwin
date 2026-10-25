export const VHSShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, res: { value: [1, 1] } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time; uniform vec2 res; varying vec2 vUv;
    float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    void main(){
      vec2 uv=vUv;
      // per-line jitter
      float line=floor(uv.y*240.0);
      float j=(hash(vec2(line,floor(time*14.0)))-0.5)*0.0016;
      uv.x+=j;
      // slow rolling tracking band
      float by=fract(1.0-time*0.06);
      float band=smoothstep(0.07,0.0,abs(uv.y-by));
      uv.x+=band*sin(uv.y*90.0+time*40.0)*0.006;
      // rare glitch tear
      float tear=step(0.985,hash(vec2(floor(time*3.0),7.0)));
      float ty=hash(vec2(floor(time*3.0),3.0));
      uv.x+=tear*smoothstep(0.04,0.0,abs(uv.y-ty))*0.03;
      // head-switching wobble at bottom
      float bot=smoothstep(0.05,0.0,uv.y);
      uv.x+=bot*sin(uv.y*60.0+time*20.0)*0.005;
      // chromatic aberration + horizontal colour bleed
      float ca=0.0013+band*0.004;
      vec3 c;
      c.r=texture2D(tDiffuse,uv+vec2(ca,0.0)).r;
      c.g=texture2D(tDiffuse,uv).g;
      c.b=texture2D(tDiffuse,uv-vec2(ca,0.0)).b;
      vec3 bleed=texture2D(tDiffuse,uv+vec2(0.004,0.0)).rgb*0.5+texture2D(tDiffuse,uv-vec2(0.004,0.0)).rgb*0.5;
      c=mix(c,bleed,0.15);
      // tape tone: soft desat, warm lift
      float l=dot(c,vec3(0.299,0.587,0.114));
      c=mix(vec3(l),c,1.06);
      c*=vec3(1.06,1.0,1.05);
      // scanlines
      float sl=0.94+0.06*sin(uv.y*res.y*3.14159);
      c*=sl;
      // grain
      float g=hash(uv*res+fract(time)*100.0);
      c+=(g-0.5)*0.07;
      // bottom noise strip
      c+=bot*hash(vec2(floor(uv.x*res.x*0.5),floor(time*30.0)))*0.14;
      // vignette
      vec2 q=vUv-0.5; float v=1.0-dot(q,q)*0.7;
      c*=clamp(v,0.0,1.0);
      gl_FragColor=vec4(c,1.0);
    }`,
};
