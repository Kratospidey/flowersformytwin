import React, { useEffect, useRef, useState } from 'react';
import { startBouquet } from './Bouquet3D';
import { createMusic } from './audio';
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
const WRONG_LINE = "you're not my twin.";
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const isLena = (ans: string) => ans.trim().toLowerCase().replace(/[^a-z]/g, '') === 'lena';
const isYes = (ans: string) => /^(yes|yeah|yea|yep|yup|ya|yess+)$/.test(ans.trim().toLowerCase().replace(/[^a-z]/g, ''));

type Stage = 'intro' | 'ask' | 'bloom' | 'wrong';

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
    const [answer, setAnswer] = useState(demo ? 'yes' : '');
    const [step, setStep] = useState(1);
    const [done, setDone] = useState(false);
    const [muted, setMuted] = useState(false);
    const [photo, setPhoto] = useState(rightWink);
    const submit = () => {
        if (!answer.trim()) return;
        music.start();
        if (step === 1 && isLena(answer)) { setStep(2); setAnswer(''); return; }
        if (step === 2 && isYes(answer)) { setPhoto(pick([rightWink, rightPillow])); setStage('bloom'); }
        else { setPhoto(pick([wrongClose, wrongFull])); setStage('wrong'); }
    };
    const toggleMute = () => { const m = !muted; setMuted(m); music.setMuted(m); music.start(); };
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => { if (stage === 'ask') setTimeout(() => inputRef.current?.focus(), 900); }, [stage]);

    return <main className="stage">
        {stage === 'intro' && <section className="screen intro" key="intro">
            <p className="l1">intended for</p>
            <h1 className="l2">a special <em>someone</em></h1>
            <p className="l3">(not like that. the best-friend, soulmate, twin kind. relax.)</p>
            <button className="go" onClick={() => { music.start(); setStage('ask'); }}>that's me →</button>
        </section>}
        {stage === 'ask' && <div className="screen ask" key={"ask" + step}>
            <p className="l1">{step === 1 ? 'hold on a sec' : 'ok. last one'}</p>
            <h2 className="q">{step === 1 ? Q1 : Q2}</h2>
            <input ref={inputRef} className="ans" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={step === 1 ? 'your name…' : 'yes or no…'} maxLength={140} aria-label="Your answer" onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} />
            <button className="go" type="button" disabled={!answer.trim()} onClick={submit}>say it</button>
        </div>}
        {stage === 'wrong' && <section className="screen wrong" key="wrong">
            <img className="kid shake" src={photo} alt="" />
            <h2 className="nope">{WRONG_LINE}</h2>
            <p className="l3 on">(you said “{answer.trim()}”. no.)</p>
            <button className="go on" onClick={() => { setAnswer(''); setStep(1); setStage('ask'); }}>try again</button>
        </section>}
        {stage === 'bloom' && <section className="screen bloom" key="bloom">
            <Bouquet onDone={() => setDone(true)} />
            <div className="osd tl"><b className="rec">▶</b> PLAY</div>
            <div className="osd tr">SP</div>
            <div className="osd br"><Timecode /></div>
            <div className={'caption' + (done ? ' on' : '')}>
                <p className="said">you said <em>“yes”</em></p>
                <p className="for">and i'd do it again. <em>hi, twin.</em></p>
            </div>
            <img className={'kid pop' + (done ? ' on' : '')} src={photo} alt="" />
            <p className={'from' + (done ? ' on' : '')}>{SIGN_OFF}</p>
            <p className={'hint' + (done ? ' on' : '')}>drag to turn · touch a rose</p>
        </section>}
        <button className="mute" onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? '♪ off' : '♪ on'}</button>
        <div className="vhs" aria-hidden="true" />
    </main>;
}
