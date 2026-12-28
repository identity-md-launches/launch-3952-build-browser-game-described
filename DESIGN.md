# It's Raw: design and validation (stage 3, finished)

Every dish coming down the pass is still alive. You are Gordon: slide to its lane and slap it
back at the chefs before it reaches the dining room. Three through and the round is over; the
bell goes at 45 seconds and you are ranked from Donkey to Head Chef. The food gets bigger, faster and sillier
until an entire cow lands on the pass. It is still only slapping.

All source is in `src/game`. The title card, buttons, meters and counters belong to the
protected kit (`src/platform`) and are used as they are. Install, run and rebuild are in
`README.md`: `npm install`, `npm run dev`, `npm run build` (writes `dist/`), `npx vite preview` (serves the built `dist/`).

## Files

| File | Holds |
| --- | --- |
| `index.ts` | The `GameDefinition`; joins the parts, hints, read-outs, end of round |
| `rules.ts` | Every tuning number, the courses, the pacing curves and the ranks |
| `round.ts` | The round as plain numbers: dishes, queues, slaps, misses, the cow, score. No drawing |
| `gordon.ts`, `crew.ts`, `dishes.ts`, `parts.ts` | Characters built from simple shapes, joined per material |
| `kitchen.ts`, `textures.ts` | Room, lights, signs, generated surfaces |
| `effects.ts`, `bits.ts` | The star, ring and flash of a hit; juice, steam, confetti |
| `glow.ts` | Bloom on whatever is brighter than white, and the guard that drops it on a slow machine |
| `view.ts` | The fixed camera and how it fits each screen |
| `captions.ts`, `audio.ts` | The shouting, seen and heard; music and effects |

## Play

One mechanic: move with `input.move.x` or `input.look.x`, slap with `primary` (also Space / A and E / X).
Slapping needs the dish on the hand-print pads and within 0.82 of him.

| Seconds | Course | What is new |
| --- | --- | --- |
| 0 to 12 | Starters | chicken; fish (changes lane once); steak with horns (two slaps) |
| 12 to 24 | Mains | shark (changes lane twice), tower of three chickens, queues of two in one lane |
| 24 to 34 | Dessert | whole cows on plates, queues of three, chickens looking out of every pot |
| 35.6 | Rumble | the kitchen shakes, nothing is served |
| 37.4 | Last order | one cow across all three lanes, 11 slaps, one shouted word for each. Landing, she throws anything left off the pass |
| Cow gone, before 42.5 | Second helpings | the pass fills up again until the bell |
| 45 | Bell | play and scoring stop, whatever is on the pass. Each plate kept pays once, then the rank |

- Food grows to 1.5 times its size while the plate stays the same. Dishes go from about 1.7 s apart to 0.6 s.
- One slap sends back a whole queue: Double, Triple, Quadruple, Stampede.
- Every sixth slap in a row his hands grow and the score multiplies, up to x4. A miss or a slap at nothing resets it.
- After a miss he screams, everything on the pass slides back up it, and for about 2 s nothing moves.
- The clock runs in real seconds: the hold of a slap slows the food, not the time. Dishes still flying after the bell earn nothing.
- A player who does nothing loses the third plate at 11.4 s and is on the end screen at 13.7 s.
- A slap is 100 for the first three kinds and 200 for the later ones, +50 when late. The cow adds 2000, each plate kept adds 1000.
- Ranks go by score alone: Donkey 0, Idiot Sandwich 600, Assistant to the Potato 2500, Microwave Operator 7000,
  Livestock Negotiator 14000, Sous Chef, Barely 22000, Head Chef 33000.

Every event has a motion, a sound and a caption:

| Event | Motion | Sound | Caption |
| --- | --- | --- | --- |
| Dish served | thrown over a chef's shoulder, lands with a squash | its own cry | BWAK! / BLUB! / MOO! / DUN DUN! |
| He moves | leans, kicks up dust | clogs squeal | SKRRT! (at most every 2.4 s) |
| Slap | see below | crack, weight, a note that climbs with the streak | points and a shout |
| Slap at nothing | swing and a puff | whoosh | SWISH! and THAT WAS AIR! |
| Lane change | hop | its cry | FLOP! / CHOMP! |
| Dish hits a chef | he folds, his hat flies | splat | BONK! / OW, CHEF! |
| Plate through | red light, notice jumps, pans swing, screaming rings | shout, crash, diner is sick | shout, RAW PLATE 1 OF 3, BLEURGH! |
| New course | pans swing | bell | shout and a notice line |
| Cow | rumble, drop, squash, flies over the camera | boom, moan | one word a slap |
| Second helpings | pans swing | bell | NOT MORE OF THEM?! and a notice line |
| Round lost | head swells | falling notes, a donkey | DONKEY!!! |
| Bell at 45 | confetti, pans swing; he dances if the cow went back | bell, fanfare | TIME! 3 TO SPARE! and FINALLY! SOME GOOD FOOD! / FINE! SHE CAN STAY! / THE COW HAS A TABLE!!! |

Behind the title he works through the first course by himself, without effects sound, captions or camera shake.
With reduce motion on, the title stands still.

What answers a slap: a star, a ring and a flash of light, juice, the dish flattened, the pads and the sign lit, a
camera jump, a 0.035 s hold, a number, a slap sound that climbs with the streak, and a shout. A slap at nothing
gets a puff and "SWISH!".

The room is dark teal tile and red checks so that pale food, white letters and a red face stand out. The pass is the
brightest surface. On the back wall: sauces, swinging pans, "DAYS WITHOUT RAW CHICKEN 0" and "TODAY'S SPECIAL RAW".

The name IT'S RAW is lit over the door, on two plaques either side of him, and stencilled on the pass.

## Sound

All of it is generated in `audio.ts`, through a compressor and a soft limiter into `kit.audio.out`.

- Bed: frying all the time, and an original eight-bar galop for tuba, spoons and drums. 132 to about 197 beats a minute
  through the round; a cluck, a cowbell and a heavier drum join with the courses; up one key with every plate let through;
  a kettle whistle after the second. The title, a win and a loss each get a slow version of the same tune.
- Voice: a buzz through three mouth shapes, one burst per syllable of the caption, higher and louder with rage.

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
| Noises made by the food | `#cfe9ff`, sick `#a8f07a` | `index.ts` |
| Walls / floor / pass | `#5f9c94` / `#b5a68f` and `#82231f` / `#aab4bd` | `kitchen.ts` |
| Lane pads, idle / in reach | `#ffa200` / `#ffff50` | `kitchen.ts` |
| Signs / stencil | `#fff0c8` on `#3a0508` / `#c4151a` | `kitchen.ts`, `textures.ts` |
| Hit star | `#ff7a1a`, `#ffe04a`, `#ffffff` | `textures.ts` |

A miss is never shown by red alone: it has words, a count, a falling diner, the rage meter and sound.

## Typography

- Kit screens use the kit's own type. The game adds only the words.
- Shouts: `Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif`, weight 900, capitals, on one to
  three rows broken where the letters come out largest. Up to 160 px, or 210 px for a miss or a word to the cow.
- Hints 17 to 30 px, score pops 18 to 34 px, noises 15 to 25 px, by the width of the free area.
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
read back from the model because it swells. The shout takes its room first, then the hint, then points, then noises. Each looks for the nearest free row off the
shout, his face and the others, and a word with no room is not drawn. Words land oversized only as far as they fit.

| Kit shape | Shout | Title and end screens |
| --- | --- | --- |
| wide | on the wall beside him, on the side with more room | he moves right of the card |
| upright | above his hair | he moves up above the card |
| short | beside him, on the side with more room | he moves right of the card |

Reduce motion turns off camera shake and jumps, the slap hold, caption rattle and slam, trembling and pulsing, dims
the hit flash and the red light, nearly stops the swinging pans, and sends the cow up and away instead of at the camera.

## Performance

Room and characters are joined per material and the flames are one instanced mesh: 143 to 310 draw calls and up to about 148,000
triangles a frame. Low quality has no shadows, no glow and fewer particles. Glow is dropped for the rest of the visit when the
frame rate stays under about 34 a second for 2.5 s; the kit lowers the resolution by itself.

## Validation

Worker-side results. The rows on the idle round, the bell, the end screen, the build and the design probe were run again on the final
source, at low quality; the others are from the build before the round was cut to exactly 45 seconds. The verifier does not repeat them. Rounds were run on the built page in headless
Chromium, frame by frame at 60 steps a second, with scripted input events.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite), `npx tsc --noEmit` | pass, no errors |
| Whole rounds with arrow keys and F, A/D and Space, mouse, touch stick and Slap button, controller stick with A and trigger, and with reduce motion | each ends in a rank; no page errors |
| Idle round | lost, 13.7 s from Play to end card at 1280x720, 390x844 and 844x390 |
| Bell, whole rounds in the browser at the three sizes, slapping and moving on after 45 | clock stops at 45.0, spare plates paid once, score and place do not change after it, end card 2 s later |
| Bell, 400 simulated rounds for each of 5 ways of playing | no round passes 45 s, no score after the end. Two slaps a second send the cow back at about 43 s |
| End screen, then Title | the show starts afresh, score and progress 0; turning or resizing the end screen does not set it off |
| Menus | Enter to start, settings, controls, pause, resume, quit to title, play again: each worked, fresh round each time |
| Every drawn word on every frame, 6 rounds at 1280x720, 390x844 and 844x390 | about 65,000 words: none off the view, on a kit piece or on another word |
| Screenshots at the three sizes, title to end card; upright also at low quality, 320x568 and with glow dropped | inspected; faults below fixed |
| Sound, rendered offline from `audio.ts` | never silent on any screen, peak 0.76 of 1, nothing clips. Slap peak raised from 0.22 to 0.74 |
| Network | the page asked for nothing but its own files |
| Script time a frame | median 1.0 ms, 99th percentile 7.7 ms |
| Slow-machine guard | 15 full-screen passes a frame at 40 a second, 0 after a few seconds at 22 a second |
| Design probe (`taste.mjs`) at 320, 390 and 1440, with the 3D scene drawn | 14 of 16 pass. `share` fails for the missing page metadata, `chrome` for the border and shadow on the kit's own title card; both are in protected files |

Better Interface review, by domain:

| Domain | Coverage | Found and fixed |
| --- | --- | --- |
| Accessibility | Checked: keyboard, touch, controller, cues beyond color, reduce motion | flash bleached the cow (`effects.ts`, `glow.ts`) |
| Layout | Checked at three sizes, title and play also at 320 | plate count ran into the shout, BIGGER HANDS covered his face, oversized words left the screen (`captions.ts`, `index.ts`); wall notices sat behind the kit's read-outs (`kitchen.ts`) |
| Writing | Checked | last word of the briefing stood alone on a phone; "Full service" wrapped on the end card (`index.ts`) |
| Typography | Checked | none |
| Colors | Checked by eye, and the probe on the kit's text. Text over the 3D view has a dark outline and was not measured | kit read-outs were pale on pale tiles (`kitchen.ts`) |
| UI | Checked | title scene stood still (`index.ts`) |

Limits:

- `index.html` is protected and the publisher replaces it, so the page has no favicon, description, `og:title` or `og:image`.
- No graphics card on the build machine, so 30 frames a second on a real laptop is not measured. In software drawing the glow
  makes a frame about 40% dearer than in stage 2, which is why it is dropped on a slow machine.
- The kit does not tell the game when the player leaves the end screen for the title. `index.ts` sees it by the kit measuring its display again.
- Sound was measured, not heard. Touch, mouse and controller were scripted events, not devices.
- Difficulty was tuned with scripted players, not people.
- The kit logs one Three.js notice about a renamed shadow setting. It comes from `src/platform`.
