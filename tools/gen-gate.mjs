// Generates src/gate-data.json: each entry encrypted with a key derived from the typed name.
import { webcrypto as c } from 'node:crypto';
import fs from 'node:fs';
const norm = (a) => a.trim().toLowerCase().replace(/[^a-z]/g, '');
const YES = ['yes', 'yeah', 'yea', 'yep', 'yup', 'ya'];
const E = [
  { name: 'lena', q2: 'have I ever cried because of you?', ph: 'yes or no…', sign: 'from your twin', v: 'l', mode: 'exact', ans: YES },
  { name: 'snehal', q2: 'why do I want to come to Bangalore?', ph: 'tell me why…', sign: 'for snehal, from param', v: 'a', mode: 'exact', ans: ['me', 'i', 'snehal'] },
  { name: 'sravana', q2: 'what are your fav flowers?', ph: 'your answer…', sign: 'for sravana, from param', v: 'b', mode: 'contains', ans: ['lily', 'lilies'] },
  { name: 'zainab', q2: 'did you catfish me initially?', ph: 'yes or no…', sign: 'for zainab, from param', v: 'c', mode: 'exact', ans: YES },
  { name: 'snigdha', q2: 'who was late to our first date?', ph: 'your answer…', sign: 'for snigdha, from param', v: 'd', mode: 'exact', ans: ['me', 'i', 'snigdha'] },
  { name: 'devanshi', q2: 'do you love my voice?', ph: 'yes or no…', sign: 'for devanshi, from param', v: 'e', mode: 'exact', ans: YES },
  { name: 'mahii', q2: "who's the prettiest girl?", ph: 'your answer…', sign: 'for mahii, from param', v: 'b', mode: 'exact', ans: ['me', 'i', 'mahii'] },
  { name: 'gauri', q2: 'who (or what) do i have a love hate relationship with?', ph: 'your answer…', sign: 'for you, from param', v: 'f', mode: 'exact', ans: ['nmims'] },
  { name: 'gaurvi', q2: 'who (or what) do i have a love hate relationship with?', ph: 'your answer…', sign: 'for you, from param', v: 'f', mode: 'exact', ans: ['nmims'] },
  { name: 'simran', q2: 'who (or what) do i have a love hate relationship with?', ph: 'your answer…', sign: 'for you, from param', v: 'f', mode: 'exact', ans: ['nmims'] },
  { name: 'yapposaurusrex', q2: 'who (or what) do i have a love hate relationship with?', ph: 'your answer…', sign: 'for you, from param', v: 'f', mode: 'exact', ans: ['nmims'] },
  { name: 'monisha', q2: 'why did i text you for the first time?', ph: 'your answer…', sign: 'for monisha, from param', v: 'g', mode: 'contains', ans: ['project hail mary', 'hail mary', 'projecthailmary'] },
  { name: 'janvi', q2: "who's grounded right now?", ph: 'your answer…', sign: 'for janvi, from param', v: 'h', mode: 'exact', ans: ['me', 'i', 'janvi', 'her'] },
  { name: 'anika', q2: 'what does your dog look like?', ph: 'your answer…', sign: 'for anika, from param', v: 'b', mode: 'contains', ans: ['snowy'] },
  { name: 'manas', q2: "Who's my fav trans guy?", ph: 'your answer…', sign: 'for manas, from param', v: 'l', mode: 'exact', ans: ['me', 'manas', 'i'] },
  { name: 'shrushti', q2: "Who's mommy's good boy", ph: 'your answer…', sign: 'for shrushti, from param', v: 'i', mode: 'exact', ans: ['param'] },
  { name: 'sera', q2: 'Who loves cats', ph: 'your answer…', sign: 'for Sera, from param', v: 's', mode: 'exact', ans: ['me', 'sera', 'i'] },
  { name: 'khushi', q2: "Who's the cutest person", ph: 'your answer…', sign: 'for khushi, from param', v: 'k', mode: 'exact', ans: ['khushi'] },
  { name: 'dua', q2: 'who loves tv girl more', ph: 'your answer…', sign: 'for dua, from param', v: 't', mode: 'exact', ans: ['param'] },
  { name: 'bidisha', q2: "Who's the special bday girl", ph: 'your answer…', sign: 'for Bidisha, from param', v: 'u', mode: 'exact', ans: ['me', 'bidisha', 'i'] },
  { name: 'ezzy', q2: 'What makes param happy', ph: 'your answer…', sign: 'for ezzy, from param', v: 'v', mode: 'exact', ans: ['me', 'i', 'ezzy', 'ezzri'] },
  { name: 'shanaya', q2: 'who does param care the most about', ph: 'your answer…', sign: 'for shanaya, from param', v: 'w', mode: 'exact', ans: ['i', 'me', 'shanaya'] },
  { name: 'shruu', q2: 'who does param want to rob', ph: 'your answer…', sign: 'for shruu, from param', v: 'x', mode: 'exact', ans: ['me', 'i', 'shruu'] },
  { name: 'elizabeth', q2: 'What is your favorite animal', ph: 'your answer…', sign: 'for Elizabeth, from param', v: 'y', mode: 'exact', ans: ['cat', 'cats'] },
  { name: 'rheyansha', q2: "who's my favourite person to annoy?", ph: 'your answer…', sign: 'for Rheyansha, from param', v: 'z', mode: 'exact', ans: ['me', 'i', 'rheyansha'] },
  { name: 'ezzri', q2: 'What makes param happy', ph: 'your answer…', sign: 'for ezzy, from param', v: 'v', mode: 'exact', ans: ['me', 'i', 'ezzy', 'ezzri'] },
];
const enc = new TextEncoder();
const b64 = (u) => Buffer.from(u).toString('base64');
const out = [];
for (const e of E) {
  const keyBytes = await c.subtle.digest('SHA-256', enc.encode('fl|' + norm(e.name)));
  const key = await c.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['encrypt']);
  const iv = c.getRandomValues(new Uint8Array(12));
  const { name, ...p } = e;
  const ct = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(p))));
  const all = new Uint8Array(12 + ct.length); all.set(iv); all.set(ct, 12);
  out.push(b64(all));
}
fs.writeFileSync(new URL('../src/gate-data.json', import.meta.url), JSON.stringify(out));

