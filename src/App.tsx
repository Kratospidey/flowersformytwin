import React, { useEffect, useRef, useState } from 'react';
import { startBouquet } from './Bouquet3D';
import './style.css';

// ---- easy-to-edit copy ----
const FRIEND = 'Lena';
const QUESTION = 'what is the one thing only you could get away with saying to me?';
const SIGN_OFF = 'from your twin';

type Stage = 'intro' | 'ask' | 'bloom';

function Bouquet({ onDone }: { onDone: () => void }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const m = /[?&]t=(\d+(\.\d+)?)/.exec(location.search);
        return startBouquet(ref.current!, onDone, { freezeAt: m ? parseFloat(m[1]) : undefined });
    }, []);
    return <canvas ref={ref} className="bq-canvas" aria-label="A bouquet of roses you can turn and touch" />;
}

function Timecode() {
    const [s, setS] = useState(0);
    useEffect(() => { const id = setInterval(() => setS((x) => x + 1), 1000); return () => clearInterval(id); }, []);
    const p = (n: number) => String(n).padStart(2, '0');
    return <span>0:{p(Math.floor(s / 60))}:{p(s % 60)}</span>;
}

export function App() {
    const demo = /demo=bloom/.test(location.search);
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
            <p className="l1">one question first, {FRIEND.toLowerCase()}</p>
            <h2 className="q">{QUESTION}</h2>
            <input ref={inputRef} className="ans" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="type it here…" maxLength={140} aria-label="Your answer" onKeyDown={(e) => { if (e.key === 'Enter' && answer.trim()) setStage('bloom'); }} />
            <button className="go" type="button" disabled={!answer.trim()} onClick={() => setStage('bloom')}>say it</button>
        </div>}
        {stage === 'bloom' && <section className="screen bloom" key="bloom">
            <Bouquet onDone={() => setDone(true)} />
            <div className="osd tl"><b className="rec">▶</b> PLAY</div>
            <div className="osd tr">SP</div>
            <div className="osd br"><Timecode /></div>
            <div className={'caption' + (done ? ' on' : '')}>
                <p className="said">you said <em>“{answer.trim()}”</em></p>
                <p className="for">and honestly? <em>correct.</em></p>
            </div>
            <p className={'from' + (done ? ' on' : '')}>{SIGN_OFF}</p>
            <p className={'hint' + (done ? ' on' : '')}>drag to turn · touch a rose</p>
        </section>}
        <div className="vhs" aria-hidden="true" />
    </main>;
}
