# It's Raw: design and validation (stage 1)

Every dish coming down the pass is still alive. You are Gordon: slide to its lane and slap it
back at the chefs before it reaches the dining room. Three through and the round is over; last
45 seconds and you are ranked from Donkey to Head Chef.

All source is in `src/game`. The title card, buttons, meters and counters belong to the
protected kit (`src/platform`) and are used as they are. Install, run and rebuild are in
`README.md`: `npm install`, `npm run dev`, `npm run build` (writes `dist/`).

## Files

| File | Holds |
| --- | --- |
| `index.ts` | The `GameDefinition`; joins the parts, hints, read-outs, end of round |
| `rules.ts` | Every tuning number, the pacing curves and the ranks |
| `round.ts` | The round as plain numbers: dishes, slaps, misses, score. No drawing |
| `gordon.ts`, `crew.ts`, `dishes.ts`, `parts.ts` | Characters built from simple shapes |
| `kitchen.ts`, `textures.ts`, `bits.ts` | Room, lights, generated surfaces, flying bits |
| `view.ts` | The fixed camera and how it fits each screen |
| `captions.ts`, `audio.ts` | The shouting, seen and heard; music and effects |

## Play

- Move with `input.move.x` or `input.look.x`. Slap with `primary` (also Space / A and E / X).
- Slapping needs the dish on the hand-print pads and within 0.82 of him. A late slap ("CLOSE!") is worth more.
  A slap at nothing costs 0.36 s and the streak.
- Chicken runs straight, fish changes lane once, steak takes two slaps. A dish flying back takes out any it meets.
- 100 a slap, +50 close, 150 for a dish knocked back by another; the streak multiplies up to x4.
- 45 s of play. Each slap holds the picture for about 0.035 s and there is a 1.4 s finish, so a full round is about 47.5 s.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Kit accent / ink / surface | `#ff5a36` / `#fff6e6` / `#260a0c` | `index.ts` theme |
| Shout, calm / angry / missed | `#ffffff` / `#ffb02e` / `#ff3b24` | `captions.ts` |
| Hint and close call | `#ffe04a` | `captions.ts`, `index.ts` |
| Two for one | `#ff9d2e` | `index.ts` |
| Letter outline | `#1a0606` | `captions.ts` |
| Gordon, calm to furious | `#f0b48c` to `#f0220f` | `gordon.ts` |
| Lane pads, idle / in reach | `#ffa200` / `#ffff50` | `kitchen.ts` |
| Room | red and cream floor, white tile, steel, a warm yellow dining room | `kitchen.ts` |

Red means trouble only: his face, his light and the missed-plate shout. It is never the only cue. A miss
also has words, a falling diner, the rage meter and sound.

## Typography

- Kit screens use the kit's own type. The game adds no text to them but the words.
- Shouts: `Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif`, weight 900, capitals,
  up to 150 px, on one to three rows, broken where the letters come out largest and the rows most even.
- Hints 17 to 30 px and score pops 18 to 34 px, by the width of the free area.
- No font is downloaded, so the shout face differs between systems.

## Layout and responsive behavior

`view.ts` finds the nearest camera distance that keeps his hair, his full walk and the chefs in the
picture. Upright views look down more steeply and leave the kit's bottom read-outs their room.
Drawn text is placed each frame from `kit.hud.layout().free`, clipped to it, and kept off his face.

| Kit shape | Shout | Title and end screens |
| --- | --- | --- |
| wide | on the wall beside him, on the side with more room | he moves right of the card |
| upright | above his hair | he moves up above the card |
| short | beside him, on the side with more room | he moves right of the card |

Reduce motion turns off camera shake, the slap pause, caption rattle and slam, trembling and the pulsing light.

## Validation

Worker-side results for the final source. The verifier does not repeat them.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | pass |
| `npx tsc --noEmit` | pass, no errors |
| Whole rounds of the real game object in Node, dummy GL and audio, scripted input, 3 layouts | 16 rounds, 7 won and 9 lost, every one ended with a rank. Contract values in range, progress never fell, no text left the free area, 0.2 ms of script a frame |
| Real key, touch and controller events through the kit, in headless Chromium on `dist/` | each moved him and slapped dishes; no page errors |
| Idle player, in the browser | lost at 7.7 s, "Donkey" |
| Play again | starts a fresh round (score 0, health 1) |
| Screenshots of `dist/` at 1280x720, 390x844 and 844x390: title, play, end | inspected; faults below fixed |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 pass; the 2 failures are listed under limits |

Better Interface review, by domain:

| Domain | Coverage | Found and fixed |
| --- | --- | --- |
| Accessibility | Checked: keyboard, touch, controller, cues beyond color, reduce motion | none open in `src/game` |
| Layout | Checked at three sizes | shout covered his face (`captions.ts`); chefs cropped and card over him (`view.ts`); sign behind the objective on a phone (`kitchen.ts`) |
| Writing | Checked | objective and rage label wrapped on a phone, shortened (`index.ts`) |
| Typography | Checked | uneven row breaks in long shouts (`captions.ts`) |
| Colors | Checked by eye; the probe measured the kit's text. Text over the 3D view was not measured, it has a dark outline | none |
| UI | Checked | the steel pass looked like wood (`textures.ts`, `kitchen.ts`) |

Limits:

- `index.html` is protected and the publisher replaces it, so the page has no favicon, description, `og:title`
  or `og:image`. The probe's `share` check fails for that. Its `chrome` check fails on the kit's title card.
- No graphics card on the build machine: frame rate on real hardware, and how the sound comes across, are not checked.
  The probe ran with the animation held after its first frames so that its screenshots could finish.
- A won round was reached with the Node harness, not in the browser.
- The kit logs one Three.js notice about a renamed shadow setting. It comes from `src/platform`.
