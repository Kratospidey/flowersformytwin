// Port of oneko.js by adryd (MIT) - a little cat that chases the cursor.
import nekoUrl from './oneko.gif';

const sets: Record<string, number[][]> = {
  idle: [[-3, -3]], alert: [[-7, -3]], scratchSelf: [[-5, 0], [-6, 0], [-7, 0]],
  scratchWallN: [[0, 0], [0, -1]], scratchWallS: [[-7, -1], [-6, -2]], scratchWallE: [[-2, -2], [-2, -3]], scratchWallW: [[-4, 0], [-4, -1]],
  tired: [[-3, -2]], sleeping: [[-2, 0], [-2, -1]],
  N: [[-1, -2], [-1, -3]], NE: [[0, -2], [0, -3]], E: [[-3, 0], [-3, -1]], SE: [[-5, -1], [-5, -2]],
  S: [[-6, -3], [-7, -2]], SW: [[-5, -3], [-6, -1]], W: [[-4, -2], [-4, -3]], NW: [[-1, 0], [-1, -1]],
};

export function startOneko() {
  if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const el = document.createElement('div');
  let x = 48, y = 48, mx = 160, my = 160, frameCount = 0, idleTime = 0, idleAnim: string | null = null, idleFrame = 0, last = 0, raf = 0;
  const speed = 10;
  Object.assign(el.style, { width: '32px', height: '32px', position: 'fixed', pointerEvents: 'none', imageRendering: 'pixelated', zIndex: '60', transform: 'scale(1.5)', backgroundImage: `url(${nekoUrl})`, left: `${x - 16}px`, top: `${y - 16}px`, filter: 'drop-shadow(0 0 6px rgba(255,150,200,.45))' });
  el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el);
  const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
  document.addEventListener('mousemove', onMove);
  const set = (n: string, f: number) => { const s = sets[n][f % sets[n].length]; el.style.backgroundPosition = `${s[0] * 32}px ${s[1] * 32}px`; };
  const reset = () => { idleAnim = null; idleFrame = 0; };
  const idle = () => {
    idleTime++;
    if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && idleAnim == null) {
      const a = ['sleeping', 'scratchSelf'];
      if (x < 32) a.push('scratchWallW'); if (y < 32) a.push('scratchWallN');
      if (x > innerWidth - 32) a.push('scratchWallE'); if (y > innerHeight - 32) a.push('scratchWallS');
      idleAnim = a[Math.floor(Math.random() * a.length)];
    }
    switch (idleAnim) {
      case 'sleeping': if (idleFrame < 8) { set('tired', 0); break; } set('sleeping', Math.floor(idleFrame / 4)); if (idleFrame > 192) reset(); break;
      case 'scratchWallN': case 'scratchWallS': case 'scratchWallE': case 'scratchWallW': case 'scratchSelf': set(idleAnim, idleFrame); if (idleFrame > 9) reset(); break;
      default: set('idle', 0); return;
    }
    idleFrame++;
  };
  const frame = () => {
    frameCount++;
    const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
    if (d < speed || d < 48) { idle(); return; }
    idleAnim = null; idleFrame = 0;
    if (idleTime > 1) { set('alert', 0); idleTime = Math.min(idleTime, 7); idleTime -= 1; return; }
    let dir = dy / d > 0.5 ? 'N' : ''; dir += dy / d < -0.5 ? 'S' : ''; dir += dx / d > 0.5 ? 'W' : ''; dir += dx / d < -0.5 ? 'E' : '';
    set(dir, frameCount);
    x -= (dx / d) * speed; y -= (dy / d) * speed;
    x = Math.min(Math.max(16, x), innerWidth - 16); y = Math.min(Math.max(16, y), innerHeight - 16);
    el.style.left = `${x - 16}px`; el.style.top = `${y - 16}px`;
  };
  const loop = (t: number) => { if (t - last > 100) { last = t; frame(); } raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); document.removeEventListener('mousemove', onMove); el.remove(); };
}
