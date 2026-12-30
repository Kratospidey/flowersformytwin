import React, { useEffect, useRef, useState } from 'react';
import { startBouquet } from './Bouquet3D';
import { startSnehal } from './Snehal3D';
import { createMusic } from './audio';
import { startOneko } from './oneko';
import './style.css';
import { unlock, isRight, type Entry } from './gate';

import wrongClose from './photos/wrong-closeup.png';
import wrongFull from './photos/wrong-fullbody.png';
import rightWink from './photos/right-wink.png';
import rightPillow from './photos/right-pillow.png';

const music = createMusic();

const Q1 = 'who are you?';
const WRONG_LINE = "you're not my twin.";
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

type Stage = 'intro' | 'ask' | 'bloom' | 'wrong';

function Bouquet({ onDone, who }: { onDone: () => void; who: 'l' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 's' | 'k' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z' }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const m = /[?&]t=(\d+(\.\d+)?)/.exec(location.search);
        const o = { freezeAt: m ? parseFloat(m[1]) : undefined };
        return who === 'l' ? startBouquet(ref.current!, onDone, o) : startSnehal(ref.current!, onDone, { ...o, variant: who });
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
    const dm = import.meta.env.VITE_DEMO ? /demo=(l|a|b|c|d|e|f|g|h|i|s|k|t|u|v|w|x|y|z)\b/.exec(location.search) : null;
    const demo = !!dm;
    const [stage, setStage] = useState<Stage>(demo ? 'bloom' : 'intro');
    const [answer, setAnswer] = useState(demo ? 'yes' : '');
    const [step, setStep] = useState(1);
    const [entry, setEntry] = useState<Entry | null>(null);
    const who: 'l' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 's' | 'k' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z' = dm ? (dm[1] as 'l' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 's' | 'k' | 't' | 'u' | 'v' | 'w' | 'x' | 'y') : entry?.v ?? 'l';
    const [done, setDone] = useState(false);
    const [muted, setMuted] = useState(false);
    const [photo, setPhoto] = useState(rightWink);
    const submit = async () => {
        if (!answer.trim()) return;
        music.start();
        if (step === 1) { const e = await unlock(answer); if (e) { setEntry(e); setStep(2); setAnswer(''); return; } }
        else if (entry && isRight(entry, answer)) { setPhoto(pick([rightWink, rightPillow])); setStage('bloom'); return; }
        setPhoto(pick([wrongClose, wrongFull])); setStage('wrong');
    };
    const toggleMute = () => { const m = !muted; setMuted(m); music.setMuted(m); music.start(); };
    useEffect(() => startOneko(), []);
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => { if (stage === 'ask') setTimeout(() => inputRef.current?.focus(), 900); }, [stage]);

    return <main className="stage">
        {stage === 'intro' && <section className="screen intro" key="intro">
            <p className="l1">intended for</p>
            <h1 className="l2">my <em>twin</em></h1>
            <p className="l3">are you my twin?</p>
            <button className="go" onClick={() => { music.start(); setStage('ask'); }}>that's me →</button>
        </section>}
        {stage === 'ask' && <div className="screen ask" key={"ask" + step}>
            <p className="l1">{step === 1 ? 'hold on a sec' : 'ok. last one'}</p>
            <h2 className="q">{step === 1 ? Q1 : entry?.q2}</h2>
            <input ref={inputRef} className="ans" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={step === 1 ? 'your name…' : entry?.ph} maxLength={140} aria-label="Your answer" onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} />
            <button className="go" type="button" disabled={!answer.trim()} onClick={submit}>say it</button>
        </div>}
        {stage === 'wrong' && <section className="screen wrong" key="wrong">
            <img className="kid shake" src={photo} alt="" />
            <h2 className="nope">{WRONG_LINE}</h2>
            <p className="l3 on">(you said “{answer.trim()}”. no.)</p>
            <button className="go on" onClick={() => { setAnswer(''); setStep(1); setStage('ask'); }}>try again</button>
        </section>}
        {stage === 'bloom' && <section className="screen bloom" key="bloom">
            <Bouquet who={who} onDone={() => setDone(true)} />
            <div className="osd tl"><b className="rec">▶</b> PLAY</div>
            <div className="osd tr">SP</div>
            <div className="osd br"><Timecode /></div>
            <img className={'kid pop' + (done ? ' on' : '')} src={photo} alt="" />
            <p className={'from' + (done ? ' on' : '')}>{demo ? '' : entry?.sign}</p>
            <p className={'hint' + (done ? ' on' : '')}>drag to turn</p>
        </section>}
        <button className="mute" onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? '♪ off' : '♪ on'}</button>
        <div className="vhs" aria-hidden="true" />
    </main>;
}
