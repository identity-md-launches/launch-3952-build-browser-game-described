# It's Raw: design and validation (stage 2)

Every dish coming down the pass is still alive. You are Gordon: slide to its lane and slap it
back at the chefs before it reaches the dining room. Three through and the round is over; last
45 seconds and you are ranked from Donkey to Head Chef. The food gets bigger, faster and sillier
until the last order, which is an entire cow. It is still only slapping.

All source is in `src/game`. The title card, buttons, meters and counters belong to the
protected kit (`src/platform`) and are used as they are. Install, run and rebuild are in
`README.md`: `npm install`, `npm run dev`, `npm run build` (writes `dist/`).

## Files

| File | Holds |
| --- | --- |
| `index.ts` | The `GameDefinition`; joins the parts, hints, read-outs, end of round |
| `rules.ts` | Every tuning number, the courses, the pacing curves and the ranks |
| `round.ts` | The round as plain numbers: dishes, queues, slaps, misses, the cow, score. No drawing |
| `gordon.ts`, `crew.ts`, `dishes.ts`, `parts.ts` | Characters built from simple shapes, joined per material |
| `kitchen.ts`, `textures.ts` | Room, lights, signs, generated surfaces |
| `effects.ts`, `bits.ts` | The star, ring and flash of a hit; juice, steam, confetti |
| `view.ts` | The fixed camera and how it fits each screen |
| `captions.ts`, `audio.ts` | The shouting, seen and heard; music and effects |

## Play

One mechanic: move with `input.move.x` or `input.look.x`, slap with `primary` (also Space / A and E / X).
Slapping needs the dish on the hand-print pads and within 0.82 of him.

| Seconds | Course | What is new |
| --- | --- | --- |
| 0 to 12 | Starters | chicken; fish (changes lane once); steak with horns (two slaps) |
| 12 to 24 | Mains | shark (changes lane twice), tower of three chickens, queues of two in one lane |
| 24 to 37 | Dessert | whole cows on plates, queues of three, chickens looking out of every pot |
| 38.6 | Rumble | the kitchen shakes, nothing is served |
| 40.4 to about 45 | Last order | one cow across all three lanes, 11 slaps, one shouted word for each |

- Food grows to 1.5 times its size while the plate stays the same. Dishes go from about 1.7 s apart to 0.6 s.
- One slap sends back a whole queue: Double, Triple, Quadruple, Stampede.
- Every sixth slap in a row his hands grow and the score multiplies, up to x4. A miss or a slap at nothing resets it.
- After a miss he screams, everything on the pass slides back up it, and for 2 to 3 s nothing moves.
- A slap is 100 for the first three kinds and 200 for the later ones, +50 when late. The cow adds 2000, each plate kept adds 1000.
- Ranks go by score alone: Donkey 0, Idiot Sandwich 600, Assistant to the Potato 2500, Microwave Operator 7000,
  Livestock Negotiator 14000, Sous Chef, Barely 27000, Head Chef 38000.

What answers a slap: a star, a ring and a flash of light, juice, the dish flattened, the pads and the sign lit, a
camera jump, a 0.035 s hold, a number, a slap sound that climbs with the streak, and a shout. A slap at nothing
gets a puff and "SWISH!".

The name IT'S RAW is lit over the door, on two plaques either side of him, and stencilled on the pass.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Kit accent / ink / surface | `#ff5a36` / `#fff6e6` / `#260a0c` | `index.ts` theme |
| Shout, calm / angry / missed | `#ffffff` / `#ffb02e` / `#ff3b24` | `captions.ts` |
| Hint, close call, word to the cow | `#ffe04a` | `captions.ts`, `index.ts` |
| Combo and bigger hands | `#ff9d2e` | `index.ts` |
| Raw plate count | `#ff8a70` | `index.ts` |
| Letter outline | `#1a0606` | `captions.ts` |
| Gordon, calm to furious | `#f0b48c` to `#f0220f` | `gordon.ts` |
| Hands on a streak | glow `#ff8a10` | `gordon.ts` |
| Lane pads, idle / in reach | `#ffa200` / `#ffff50` | `kitchen.ts` |
| Signs / stencil | `#fff0c8` on `#3a0508` / `#c4151a` | `kitchen.ts`, `textures.ts` |
| Hit star | `#ff7a1a`, `#ffe04a`, `#ffffff` | `textures.ts` |

A miss is never shown by red alone: it has words, a count, a falling diner, the rage meter and sound.

## Typography

- Kit screens use the kit's own type. The game adds only the words.
- Shouts: `Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif`, weight 900, capitals, on one to
  three rows broken where the letters come out largest. Up to 160 px, or 210 px for a miss or a word to the cow.
- Hints 17 to 30 px and score pops 18 to 34 px, by the width of the free area.
- No font is downloaded, so the shout face differs between systems.

## Components on the kit's display

| Piece | Shows |
| --- | --- |
| Objective | Slap it back! / Last chance! / Slap the cow! / Service! / Kitchen closed |
| Meters | Rage 0/3 to 3/3; Cow, while she is on the pass |
| Counters | Score, Slap (x1 to x4), Time |
| Notice line | the course going out |

## Layout and responsive behavior

`view.ts` finds the nearest camera distance that keeps his hair, his full walk and the chefs in the
picture. Upright views look down more steeply and leave room above him for the shout and below for the read-outs.
Drawn text is placed each frame from `kit.hud.layout().free`, clipped to it, and kept off his face, whose size is
read back from the model because it swells. Score pops move up out of each other's way.

| Kit shape | Shout | Title and end screens |
| --- | --- | --- |
| wide | on the wall beside him, on the side with more room | he moves right of the card |
| upright | above his hair | he moves up above the card |
| short | beside him, on the side with more room | he moves right of the card |

Reduce motion turns off camera shake and jumps, the slap hold, caption rattle and slam, trembling and pulsing, dims
the hit flash, and sends the cow up and away instead of at the camera.

## Validation

Worker-side results for the final source, unless a row says otherwise. The verifier does not repeat them.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | pass |
| `npx tsc --noEmit` | pass, no errors |
| `round.ts` alone in Node, 6 scripted players, 100 rounds each | every round ended. Without the end pause: idle 12.5 s, others 14.6 to 47.4 s. Won: idle 0%, average player 58%, good player 100%. All seven ranks were reached, and rank never falls as score rises |
| Whole rounds of the built page in headless Chromium, stepped frame by frame, scripted key events | won rounds 46.2 to 47.7 s from Play to end screen, idle round 15.2 s, each with score and rank; no page errors |
| Touch in the same page, scripted pointer events: stick, Slap button, pause, resume | each worked |
| Play again | starts a fresh round (score 0, health 1) |
| Screenshots at 1280x720, 390x844 and 844x390 | inspected; faults below fixed. Title at 390 and 1440, mains and the cow at every size or two of the three, dessert, the loss and the end screen at 1280 only. Some were taken on builds just before the last wording and caption fixes |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 pass; the 2 failures are listed under limits |
| Most draw calls in a frame / scene triangles | 436 / about 115,000 |

Better Interface review, by domain:

| Domain | Coverage | Found and fixed |
| --- | --- | --- |
| Accessibility | Checked: keyboard, touch, cues beyond color, reduce motion | hit flash too bright on the pass (`effects.ts`) |
| Layout | Checked at three sizes, title also at 320 | score pops covered each other (`captions.ts`); plate count and cow pops covered his face (`index.ts`); last shout stayed behind the end card (`index.ts`) |
| Writing | Checked | objective still said "Slap it back!" after the round (`index.ts`) |
| Typography | Checked | shout too small on an upright phone (`captions.ts`, `view.ts`) |
| Colors | Checked by eye; the probe measured the kit's text. Text over the 3D view has a dark outline and was not measured | none |
| UI | Checked | the cow had no meter (`index.ts`); the last cow did not fill the pass (`dishes.ts`) |

Limits:

- `index.html` is protected and the publisher replaces it, so the page has no favicon, description, `og:title`
  or `og:image`. The probe's `share` check fails for that. Its `chrome` check fails on the kit's title card.
- No graphics card on the build machine: frame rate on real hardware is not measured. Screenshots of play were taken
  at reduced resolution, and the probe ran with the 3D drawing switched off so that it could finish in its time limit.
- How the sound comes across was not checked by ear. A controller was not tested in this stage.
- Difficulty was tuned with scripted players, not people.
- The kit logs one Three.js notice about a renamed shadow setting. It comes from `src/platform`.
