import React, { useEffect, useRef, useState } from 'react';
import { startBouquet } from './Bouquet3D';
import { startSnehal } from './Snehal3D';
import { createMusic } from './audio';
import { startOneko } from './oneko';
import './style.css';

import wrongClose from './photos/wrong-closeup.png';
import wrongFull from './photos/wrong-fullbody.png';
import rightWink from './photos/right-wink.png';
import rightPillow from './photos/right-pillow.png';

const music = createMusic();

// ---- easy-to-edit copy ----
const SIGN_OFF = 'from your twin';
const Q1 = 'who are you?';
const Q2 = 'have I ever cried because of you?';
const Q2_SNEHAL = 'why do I want to come to Bangalore?';
const Q2_SRAVANA = 'what are your fav flowers?';
const isSravana = (a: string) => norm(a) === 'sravana';
const isSravanaRight = (a: string) => /lil(y|ies)/.test(a.trim().toLowerCase());
const norm = (a: string) => a.trim().toLowerCase().replace(/[^a-z]/g, '');
const isSnehal = (a: string) => norm(a) === 'snehal';
const isSnehalRight = (a: string) => ['me', 'i', 'snehal'].includes(norm(a));
const WRONG_LINE = "you're not my twin.";
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const isLena = (ans: string) => ans.trim().toLowerCase().replace(/[^a-z]/g, '') === 'lena';
const isYes = (ans: string) => /^(yes|yeah|yea|yep|yup|ya|yess+)$/.test(ans.trim().toLowerCase().replace(/[^a-z]/g, ''));

type Stage = 'intro' | 'ask' | 'bloom' | 'wrong';

function Bouquet({ onDone, who }: { onDone: () => void; who: 'lena' | 'snehal' | 'sravana' }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const m = /[?&]t=(\d+(\.\d+)?)/.exec(location.search);
        const o = { freezeAt: m ? parseFloat(m[1]) : undefined };
        return who === 'lena' ? startBouquet(ref.current!, onDone, o) : startSnehal(ref.current!, onDone, { ...o, variant: who });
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
    const demo = /demo=(bloom|snehal|sravana)/.test(location.search);
    const [stage, setStage] = useState<Stage>(demo ? 'bloom' : 'intro');
    const [answer, setAnswer] = useState(demo ? 'yes' : '');
    const [step, setStep] = useState(1);
    const [who, setWho] = useState<'lena' | 'snehal' | 'sravana'>(/demo=snehal/.test(location.search) ? 'snehal' : /demo=sravana/.test(location.search) ? 'sravana' : 'lena');
    const [done, setDone] = useState(false);
    const [muted, setMuted] = useState(false);
    const [photo, setPhoto] = useState(rightWink);
    const submit = () => {
        if (!answer.trim()) return;
        music.start();
        if (step === 1 && (isLena(answer) || isSnehal(answer) || isSravana(answer))) { setWho(isSnehal(answer) ? 'snehal' : isSravana(answer) ? 'sravana' : 'lena'); setStep(2); setAnswer(''); return; }
        if (step === 2 && (who === 'snehal' ? isSnehalRight(answer) : who === 'sravana' ? isSravanaRight(answer) : isYes(answer))) { setPhoto(pick([rightWink, rightPillow])); setStage('bloom'); }
        else { setPhoto(pick([wrongClose, wrongFull])); setStage('wrong'); }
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
            <h2 className="q">{step === 1 ? Q1 : who === 'snehal' ? Q2_SNEHAL : who === 'sravana' ? Q2_SRAVANA : Q2}</h2>
            <input ref={inputRef} className="ans" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={step === 1 ? 'your name…' : who === 'snehal' ? 'tell me why…' : who === 'sravana' ? 'your answer…' : 'yes or no…'} maxLength={140} aria-label="Your answer" onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} />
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
            <p className={'from' + (done ? ' on' : '')}>{who === 'snehal' ? 'for snehal, from param' : who === 'sravana' ? 'for sravana, from param' : SIGN_OFF}</p>
            <p className={'hint' + (done ? ' on' : '')}>drag to turn</p>
        </section>}
        <button className="mute" onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? '♪ off' : '♪ on'}</button>
        <div className="vhs" aria-hidden="true" />
    </main>;
}
