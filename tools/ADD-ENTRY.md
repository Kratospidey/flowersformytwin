# Adding a new entry

Everything below is the fast path. A new entry with an existing flower mix is a
one-line edit plus a rebuild. No new scene code needed.

## 0. Collect from the request

- gate name (what the person types first; lowercased letters only, never shown or stored in plaintext)
- question (shown after the name)
- accepted answers + match mode:
  - `exact`: normalized reply must equal one of `ans` (use for "me/i/<name>" style)
  - `contains`: reply must contain one of `ans` (use for phrase answers like "lily")
- sign-off line (e.g. `for X, from param`)
- flowers requested

## 1. Pick an existing variant (no code change)

Variants select the bouquet composition in `src/Snehal3D.ts` (`v` field, `who === 'l'` uses the original `src/Bouquet3D.ts`):

| v | composition |
|---|-------------|
| l | original twin bouquet (Bouquet3D, roses/lilies mix) |
| a | lily first, then mixed kinds (grow-in) |
| b | all lilies |
| c | all tulips |
| d | dual bouquet: lotus + lily |
| e | sunflower / tulip alternating |
| f | bougainvillea / tulip alternating |
| g | rose / lily alternating |
| h | tulip / lily alternating |
| i | lotus / tulip / sunflower rotation |
| s | peony / lily / water lily / lily-of-the-valley rotation, pink palette, ASCII grain 0.32, continuous 5s+ bloom |
| k | rose / sunflower / tulip / lily rotation, petal-opening bloom, continuous 5s+ bloom |
| t | tulip / lily / rose rotation, petal-opening bloom, continuous 5s+ bloom |
| u | lily / daisy / lavender rotation, petal-opening bloom, continuous 5s+ bloom |
| v | tulip / pink rose / blue rose rotation, petal-opening bloom, continuous 5s+ bloom |
| w | all snake's head fritillary: nodding purple-maroon bells with a faint checkerboard, a few white ones, petal-opening bloom, continuous 5s+ bloom |
| x | sunflower / white rose / white lily / purple orchid rotation, petal-opening bloom, continuous 5s+ bloom |
| y | red rose / white lily alternating, petal-opening bloom, continuous 5s+ bloom |

Available flower builders (`src/flowers.ts`): `makeLily`, `makeTulip`, `makeLotus`,
`makeSunflower`, `makeBougain` (bougainvillea), `makePeony`, `makeWaterlily`,
`makeLotv` (lily of the valley), `makeDaisy`, `makeLavender`, `makeEdelweiss`,
`makeFritillary` (snake's head fritillary), `makeOrchid` (purple phalaenopsis orchid), plus `makeRose` (in `Snehal3D.ts`).

## 2. Add one line to `tools/gen-gate.mjs`

In the `E` array:

```js
{ name: 'gatename', q2: 'the question', ph: 'your answer…', sign: 'for X, from param', v: 'b', mode: 'exact', ans: ['me', 'i', 'gatename'] },
```

`name` is only used to derive the encryption key (SHA-256 of `fl|<normalized name>`);
the entry itself is AES-GCM encrypted in `src/gate-data.json`, so questions and
answers are not readable in the shipped bundle.

## 3. Regenerate + build

```sh
node tools/gen-gate.mjs   # rewrites src/gate-data.json (all entries)
npm run build             # vite -> dist
```

Sanity check (decrypt one entry back):

```sh
node -e "const d=require('./src/gate-data.json');const{webcrypto:c}=require('node:crypto');(async()=>{const e=new TextEncoder();const k=await c.subtle.importKey('raw',await c.subtle.digest('SHA-256',e.encode('fl|gatename')),'AES-GCM',false,['decrypt']);for(const b of d){const r=Buffer.from(b,'base64');try{console.log(Buffer.from(await c.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},k,r.subarray(12))).toString())}catch{}}})()"
```

## 4. Verify

- `npm run dev` (or `npm run preview`): run the gate end to end -
  landing -> type the gate name -> the new question appears -> an accepted answer
  unlocks -> bouquet blooms with the right sign-off.
- Also run one existing name (e.g. `lena`) to confirm other entries still work.
- If the entry uses a NEW variant with new motion: verify timing with deterministic
  `freezeAt` stills (`?t=N` frames), never slow-mo screencasts. Current bar for
  variant `s`: 5+ seconds continuous stem growth + petal opening.

## 5. Ship

```sh
git add -A && git commit -m "entry: <name>" && git push origin main
```

Push-to-deploy: Cloudflare Pages (project `flowersforlena`, repo
`Kratospidey/flowersformytwin`, branch main, build `npm run build`, output `dist`)
rebuilds automatically, ~2 min. Then:

1. Confirm the live bundle hash changed on https://flowersformytwin.kratospidey.com/
   (the `assets/index-*.js` name in the HTML).
2. Run the live gate e2e once (name -> question -> answer -> bloom).
3. Send the ready-to-view link only after both pass.

## Only if the requested flowers don't fit any variant

That is a real `Snehal3D.ts` change: do it through the ChatGPT -> Codex GUI loop
(master prompt in ChatGPT, Codex edits the repo, output reviewed back in ChatGPT),
scoped to ONE new variant letter. Never change existing variants' behavior,
animation, palette, or grain. Add the new letter to the table above when done.
