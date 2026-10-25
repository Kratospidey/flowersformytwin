import React, { useEffect, useRef, useState } from 'react';
import './style.css';

// ---- easy-to-edit copy ----
const QUESTION = 'what is the one thing only you could get away with saying to me?';
const SIGN_OFF = 'from your twin';

type Stage = 'intro' | 'ask' | 'bloom';

function clamp(x: number, a = 0, b = 1) { return Math.max(a, Math.min(b, x)); }
function ease(x: number) { x = clamp(x); return x * x * (3 - 2 * x); }

type Cell = { ch: string; col: string };

// bouquet layout in unit coords (x 0..1, y 0..1 of canvas)
// all nine colours the friend likes
const ROSES = [
    { x: 0.5, y: 0.2, r: 0.15, d: 0.9, c: [350, 82, 46] },   // red
    { x: 0.31, y: 0.29, r: 0.135, d: 0.3, c: [335, 78, 68] },  // pink
    { x: 0.69, y: 0.29, r: 0.135, d: 0.5, c: [48, 92, 58] },   // yellow
    { x: 0.16, y: 0.45, r: 0.115, d: 0.1, c: [270, 48, 72] },  // lavender
    { x: 0.84, y: 0.45, r: 0.115, d: 0.7, c: [25, 92, 56] },   // orange
    { x: 0.4, y: 0.44, r: 0.125, d: 0.2, c: [0, 0, 92] },      // white
    { x: 0.6, y: 0.44, r: 0.125, d: 0.6, c: [346, 72, 30] },   // maroon
    { x: 0.26, y: 0.6, r: 0.095, d: 0.4, c: [14, 85, 78] },    // peach
    { x: 0.74, y: 0.6, r: 0.095, d: 0.8, c: [92, 50, 58] },    // green
];
const Y = (y: number) => 0.16 + y * 0.8;
const BASE = { x: 0.5, y: 0.82 };

function Bouquet({ onDone }: { onDone: () => void }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = ref.current!;
        const ctx = canvas.getContext('2d')!;
        let raf = 0;
        let doneCalled = false;
        const start = performance.now();
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let W = 0, H = 0, cols = 0, rows = 0, cw = 0, ch = 0;
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = canvas.clientWidth; H = canvas.clientHeight;
            canvas.width = W * dpr; canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cols = W < 600 ? 46 : Math.round(Math.min(90, W / 11));
            cw = W / cols; ch = cw * 1.85; rows = Math.floor(H / ch);
        };
        resize();
        window.addEventListener('resize', resize);

        const frame = (now: number) => {
            const t = reduce ? 99 : (now - start) / 1000;
            const grid: (Cell | null)[] = new Array(cols * rows).fill(null);
            const put = (c: number, r: number, cell: Cell) => {
                c = Math.round(c); r = Math.round(r);
                if (c < 0 || c >= cols || r < 0 || r >= rows) return;
                grid[r * cols + c] = cell;
            };
            const sway = Math.sin(t * 0.9) * 0.4;
            const bx = BASE.x * cols, by = Y(BASE.y) * rows;

            // stems + leaves
            ROSES.forEach((rose, i) => {
                const hx = rose.x * cols, hy = Y(rose.y) * rows;
                const cx = bx + (hx - bx) * 0.15, cy = by + (hy - by) * 0.55;
                const g = ease((t - rose.d * 1.2) / 2.2);
                const n = 140;
                let lastLeaf = -1;
                for (let k = 0; k <= n; k++) {
                    const u = k / n; if (u > g) break;
                    const w = u * u; // sway grows towards the head
                    const x = (1 - u) * (1 - u) * bx + 2 * (1 - u) * u * cx + u * u * hx + sway * w * (i % 2 ? 1 : -1);
                    const y = (1 - u) * (1 - u) * by + 2 * (1 - u) * u * cy + u * u * hy;
                    const dx = 2 * (1 - u) * (cx - bx) + 2 * u * (hx - cx);
                    const dy = 2 * (1 - u) * (cy - by) + 2 * u * (hy - cy);
                    const a = Math.atan2(dy * ch, dx * cw);
                    const deg = Math.abs((a * 180) / Math.PI);
                    const c = deg > 70 && deg < 110 ? '|' : (dx * dy < 0 ? '/' : '\\');
                    put(x, y, { ch: c, col: `hsl(${120 + (i * 7) % 20} 45% ${34 + 10 * u}%)` });
                    const lk = Math.floor(u * 6);
                    if (u > 0.2 && u < 0.8 && lk !== lastLeaf && (k % 3 === 0)) {
                        lastLeaf = lk;
                        const side = (i + lk) % 2 ? 1 : -1;
                        const lg = ease((t - rose.d * 1.2 - u * 2.2) / 0.8);
                        const len = Math.round(3 * lg);
                        for (let q = 1; q <= len; q++) put(x + side * q, y - q * 0.6, { ch: q === len ? '@' : '~', col: `hsl(${130} 50% ${40}%)` });
                    }
                }
            });

            // wrapping cone
            const wg = ease((t - 3.4) / 1.6);
            if (wg > 0) {
                const topY = Y(0.66) * rows, botY = 0.93 * rows;
                for (let r = Math.floor(botY - (botY - topY) * wg); r <= botY; r++) {
                    const p = (r - topY) / (botY - topY); // 0 top .. 1 bottom
                    const half = (1 - p) * cols * 0.2 + cols * 0.015;
                    const l = bx - half, rr = bx + half;
                    for (let c = Math.ceil(l); c <= Math.floor(rr); c++) {
                        const edge = c - l < 1 || rr - c < 1;
                        const pat = (c + r) % 6 === 0 ? '.' : ' ';
                        if (!edge && grid[Math.round(r) * cols + Math.round(c)]) continue;
                        put(c, r, { ch: edge ? (c < bx ? '/' : '\\') : pat, col: edge ? 'hsl(35 40% 78%)' : 'hsl(30 30% 45%)' });
                    }
                }
                // bow
                if (wg > 0.9) {
                    const yb = Math.round(Y(0.8) * rows);
                    const bowCol = 'hsl(345 55% 65%)';
                    '(@)==(@)'.split('').forEach((chr, i) => put(bx - 4 + i, yb, { ch: chr, col: bowCol }));
                    put(bx - 1, yb + 1, { ch: '|', col: bowCol }); put(bx + 1, yb + 1, { ch: '|', col: bowCol });
                    put(bx - 1, yb + 2, { ch: '/', col: bowCol }); put(bx + 1, yb + 2, { ch: '\\', col: bowCol });
                }
            }

            // rose heads
            const ramp = ' .,:;ivlt*Xo%&@';
            ROSES.forEach((rose, i) => {
                const hg = ease((t - rose.d * 1.2 - 1.9) / 2.4);
                if (hg <= 0) return;
                const hx = rose.x * cols + sway * (i % 2 ? 1 : -1), hy = Y(rose.y) * rows;
                const R = rose.r * Math.min(cols, rows * 1.85) * (0.25 + 0.75 * hg);
                const Ry = R / 1.85;
                for (let r = Math.floor(hy - Ry - 1); r <= Math.ceil(hy + Ry + 1); r++) {
                    for (let c = Math.floor(hx - R - 1); c <= Math.ceil(hx + R + 1); c++) {
                        const dx = c - hx, dy = (r - hy) * 1.85;
                        const d = Math.hypot(dx, dy); const th = Math.atan2(dy, dx);
                        const wob = 1 + 0.1 * Math.sin(5 * th + i) + 0.05 * Math.sin(3 * th - t * 0.5);
                        const rho = d / (R * wob);
                        if (rho > 1) continue;
                        const band = (((3.2 * Math.pow(rho, 0.75) + th / (2 * Math.PI)) % 1) + 1) % 1;
                        const line = band < 0.3;
                        const lum = line ? 1 : 0.35;
                        let chr: string;
                        if (rho < 0.1) chr = '@';
                        else if (rho > 0.9) chr = dx < 0 ? '(' : ')';
                        else if (line) {
                            const sn = Math.sin(th);
                            chr = Math.abs(sn) > 0.8 ? (sn > 0 ? '_' : '~') : (Math.cos(th) < 0 ? '(' : ')');
                            if (rho < 0.3) chr = '@';
                        } else chr = band < 0.5 ? ':' : '.';
                        const [hh, ss, ll] = rose.c;
                        const l = Math.min(96, ll * (line ? 1.0 : 0.8) * (0.8 + 0.4 * (1 - rho)) + (rho > 0.9 ? 6 : 0));
                        put(c, r, { ch: chr, col: `hsl(${hh} ${ss}% ${l}%)` });
                    }
                }
            });

            // floating petals / sparkles
            if (t > 5) for (let k = 0; k < 14; k++) {
                const ph = (t * 0.25 + k * 0.137) % 1;
                const x = (k * 0.071 + 0.05 + 0.03 * Math.sin(t + k)) * cols;
                const y = ph * rows;
                put(x, y, { ch: k % 3 ? '*' : '.', col: `hsl(${345 + k * 3} 70% ${50 + (k % 3) * 10}%)` });
            }

            ctx.clearRect(0, 0, W, H);
            ctx.font = `${cw * 1.62}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
            ctx.textBaseline = 'top';
            ctx.textAlign = 'center';
            for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
                const cell = grid[r * cols + c];
                if (!cell || cell.ch === ' ') continue;
                ctx.fillStyle = cell.col;
                ctx.fillText(cell.ch, c * cw + cw / 2, r * ch);
            }
            if (t > 6.2 && !doneCalled) { doneCalled = true; onDone(); }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={ref} className="bq-canvas" aria-label="A bouquet of roses drawn in text characters" />;
}

export function App() {
    const demo = typeof location !== 'undefined' && /demo=bloom/.test(location.search + location.hash);
    const [stage, setStage] = useState<Stage>(demo ? 'bloom' : 'intro');
    const [answer, setAnswer] = useState(demo ? 'your cooking is a crime' : '');
    const [done, setDone] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => { if (stage === 'ask') setTimeout(() => inputRef.current?.focus(), 900); }, [stage]);

    return <main className="stage">
        {stage === 'intro' && <section className="screen intro" key="intro">
            <p className="l1">intended for</p>
            <h1 className="l2">a special <em>someone</em></h1>
            <p className="l3">(not like that. the best-friend, soulmate, twin kind. relax.)</p>
            <button className="go" onClick={() => setStage('ask')}>that's me →</button>
        </section>}
        {stage === 'ask' && <div className="screen ask" key="ask">
            <p className="l1">one question first</p>
            <h2 className="q">{QUESTION}</h2>
            <input ref={inputRef} className="ans" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="type it here…" maxLength={140} aria-label="Your answer" onKeyDown={(e) => { if (e.key === 'Enter' && answer.trim()) setStage('bloom'); }} />
            <button className="go" type="button" disabled={!answer.trim()} onClick={() => setStage('bloom')}>say it</button>
        </div>}
        {stage === 'bloom' && <section className="screen bloom" key="bloom">
            <Bouquet onDone={() => setDone(true)} />
            <div className={'caption' + (done ? ' on' : '')}>
                <p className="said">you said <em>“{answer.trim()}”</em></p>
                <p className="for">and honestly? <em>correct.</em></p>
                <p className="from">{SIGN_OFF}</p>
            </div>
        </section>}
    </main>;
}
