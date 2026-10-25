// Tiny procedural lofi music box: no audio files, starts on a user gesture.
export function createMusic() {
  let ctx: AudioContext | null = null, master: GainNode, muted = false, timer = 0, step = 0, next = 0, started = false;
  const BPM = 66, BEAT = 60 / BPM;
  const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
  // jazzy 9th chords: Fmaj9, Em9, Dm9, Cmaj9
  const chords = [[41, 53, 57, 60, 64, 67], [40, 52, 55, 59, 62, 66], [38, 50, 53, 57, 60, 64], [36, 48, 52, 55, 59, 62]];
  const scale = [72, 74, 76, 79, 81, 76, 72, 69];
  let rev: ConvolverNode, noiseBuf: AudioBuffer;
  const env = (g: GainNode, t: number, a: number, d: number, peak: number) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  // soft electric-piano tone: sine + gentle fast-fading 2nd/3rd partials, slight detune warmth
  const keys = (m: number, t: number, vol: number, dec: number) => {
    const c = ctx!; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; const g = c.createGain();
    env(g, t, 0.012, dec, vol); lp.connect(g); g.connect(master); g.connect(rev);
    [[1, 1, 0], [2, 0.22, 3], [3, 0.06, -3]].forEach(([mul, amp, det]) => {
      const o = c.createOscillator(), og = c.createGain(); o.type = 'sine'; o.frequency.value = mtof(m) * mul; o.detune.value = det;
      og.gain.setValueAtTime(amp, t); og.gain.exponentialRampToValueAtTime(Math.max(0.001, amp * (mul === 1 ? 0.5 : 0.05)), t + dec * 0.6);
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + dec + 0.2);
    });
  };
  const pad = (m: number[], t: number) => {
    const c = ctx!; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650; const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.055, t + 1.8); g.gain.linearRampToValueAtTime(0.0001, t + BEAT * 4 + 1.2);
    lp.connect(g); g.connect(master); g.connect(rev);
    m.slice(2, 5).forEach((n, i) => { [-7, 7].forEach((d) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(n); o.detune.value = d + i * 2; o.connect(lp); o.start(t); o.stop(t + BEAT * 4 + 1.4); }); });
  };
  const bass = (m: number, t: number, vol: number, dec: number) => {
    const c = ctx!; const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = mtof(m); env(g, t, 0.02, dec, vol); o.connect(g); g.connect(master); o.start(t); o.stop(t + dec + 0.1);
  };
  const brush = (t: number, vol: number, f: number) => {
    const c = ctx!; const s = c.createBufferSource(); s.buffer = noiseBuf; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 0.7; const g = c.createGain();
    env(g, t, 0.004, 0.16, vol); s.connect(bp); bp.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + 0.3);
  };
  const kick = (t: number) => {
    const c = ctx!; const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.2);
    env(g, t, 0.006, 0.32, 0.2); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
  };
  const schedule = () => {
    const c = ctx!;
    while (next < c.currentTime + 0.35) {
      const bar = Math.floor(step / 8) % 4, k = step % 8; const ch = chords[bar];
      const swing = k % 2 ? BEAT * 0.12 : 0; const t = next + swing + (Math.random() - 0.5) * 0.012;
      if (k === 0) { pad(ch, t); bass(ch[0], t, 0.34, 2.2); kick(t); ch.slice(1).forEach((n, i) => keys(n + (n < 55 ? 12 : 0), t + i * 0.035, 0.05, 2.4)); }
      if (k === 3) { ch.slice(2, 5).forEach((n, i) => keys(n + 12, t + i * 0.03, 0.03, 1.4)); }
      if (k === 5) { bass(ch[0] + 7, t, 0.2, 1.2); kick(t); }
      if (k === 4) brush(t, 0.05, 1800);
      if (k % 2) brush(t, 0.014, 6500);
      if ((k === 2 || k === 6 || k === 7) && Math.random() < 0.55) keys(scale[Math.floor(Math.random() * scale.length)], t + 0.02, 0.06, 2.0);
      next += BEAT / 2; step++;
    }
  };
  return {
    start() {
      if (started) { if (ctx && ctx.state === 'suspended' && !muted) ctx.resume(); return; }
      started = true;
      const AC = window.AudioContext || (window as any).webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.0001; master.gain.linearRampToValueAtTime(muted ? 0.0001 : 0.55, ctx.currentTime + 2.5);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400; master.connect(lp); lp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const len = ctx.sampleRate * 3.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const dd = ir.getChannelData(ch); for (let i = 0; i < len; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.1); }
      rev = ctx.createConvolver(); rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.55; rev.connect(rg); rg.connect(master);
      // soft vinyl crackle
      const cr = ctx.createBufferSource(); cr.buffer = noiseBuf; cr.loop = true; const cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 3000; const cg = ctx.createGain(); cg.gain.value = 0.004; cr.connect(cf); cf.connect(cg); cg.connect(master); cr.start();
      next = ctx.currentTime + 0.1; timer = window.setInterval(schedule, 120);
      document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (!muted) ctx.resume(); });
    },
    setMuted(m: boolean) {
      muted = m; if (!ctx) return;
      if (!m && ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(m ? 0.0001 : 0.55, ctx.currentTime, 0.25);
    },
    stop() { clearInterval(timer); ctx?.close(); },
  };
}
