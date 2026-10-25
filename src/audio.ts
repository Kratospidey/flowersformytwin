// Tiny procedural lofi music box: no audio files, starts on a user gesture.
export function createMusic() {
  let ctx: AudioContext | null = null, master: GainNode, muted = false, timer = 0, step = 0, next = 0, started = false;
  const BPM = 74, BEAT = 60 / BPM;
  const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
  const chords = [[48, 55, 59, 64, 67], [45, 52, 55, 60, 64], [50, 57, 60, 65, 69], [43, 50, 55, 59, 65]];
  const scale = [72, 74, 76, 79, 81, 84, 79, 76];
  let rev: ConvolverNode, noiseBuf: AudioBuffer;
  const env = (g: GainNode, t: number, a: number, d: number, peak: number) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  const note = (m: number, t: number, vol: number, type: OscillatorType, dec: number, bell = false) => {
    const c = ctx!; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = mtof(m);
    env(g, t, 0.005, dec, vol); o.connect(g); g.connect(master); g.connect(rev);
    o.start(t); o.stop(t + dec + 0.1);
    if (bell) { const o2 = c.createOscillator(), g2 = c.createGain(); o2.type = 'sine'; o2.frequency.value = mtof(m) * 2.005; env(g2, t, 0.003, dec * 0.4, vol * 0.35); o2.connect(g2); g2.connect(master); g2.connect(rev); o2.start(t); o2.stop(t + dec); }
  };
  const pad = (m: number[], t: number) => {
    const c = ctx!; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 1.2); g.gain.linearRampToValueAtTime(0.0001, t + BEAT * 4 + 0.6);
    lp.connect(g); g.connect(master); g.connect(rev);
    m.slice(1, 4).forEach((n, i) => { [-6, 6].forEach((d) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(n + 12); o.detune.value = d + i; o.connect(lp); o.start(t); o.stop(t + BEAT * 4 + 0.8); }); });
  };
  const hat = (t: number, vol: number) => {
    const c = ctx!; const s = c.createBufferSource(); s.buffer = noiseBuf; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000; const g = c.createGain();
    env(g, t, 0.001, 0.05, vol); s.connect(hp); hp.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + 0.1);
  };
  const kick = (t: number) => {
    const c = ctx!; const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    env(g, t, 0.003, 0.28, 0.22); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.35);
  };
  const schedule = () => {
    const c = ctx!;
    while (next < c.currentTime + 0.35) {
      const bar = Math.floor(step / 8) % 4, k = step % 8; const ch = chords[bar];
      const swing = k % 2 ? BEAT * 0.07 : 0; const t = next + swing;
      if (k === 0) { pad(ch, t); note(ch[0] - 12, t, 0.3, 'sine', 1.6); kick(t); }
      if (k === 4) { note(ch[0] - 12, t, 0.2, 'sine', 1.1); kick(t); }
      const arp = [1, 2, 3, 4, 3, 2, 3, 4][k]; note(ch[arp] + 12, t, 0.07, 'triangle', 0.9, true);
      if (k % 2) hat(t, 0.035);
      if ((k === 2 || k === 6) && Math.random() < 0.7) note(scale[Math.floor(Math.random() * scale.length)], t + 0.02, 0.09, 'sine', 1.4, true);
      next += BEAT / 2; step++;
    }
  };
  return {
    start() {
      if (started) { if (ctx && ctx.state === 'suspended' && !muted) ctx.resume(); return; }
      started = true;
      const AC = window.AudioContext || (window as any).webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.0001; master.gain.linearRampToValueAtTime(muted ? 0.0001 : 0.55, ctx.currentTime + 2.5);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; master.connect(lp); lp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const dd = ir.getChannelData(ch); for (let i = 0; i < len; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      rev = ctx.createConvolver(); rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.55; rev.connect(rg); rg.connect(master);
      // soft vinyl crackle
      const cr = ctx.createBufferSource(); cr.buffer = noiseBuf; cr.loop = true; const cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 3000; const cg = ctx.createGain(); cg.gain.value = 0.006; cr.connect(cf); cf.connect(cg); cg.connect(master); cr.start();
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
