# BrokerBrief explainer video

A 35-second, 1080×1350 (4:5) LinkedIn video built with [Remotion](https://www.remotion.dev): every frame is React code. All vessels, figures and messages are invented. Sound effects are synthesised in code (no downloaded audio).

## Set up (once)

Needs Node.js 18 or later and ffmpeg (`brew install node ffmpeg` on macOS).

```bash
cd video
npm install
```

## Everyday commands

| Command | What it does |
|---|---|
| `npm run studio` | Opens Remotion Studio in your browser: scrub the timeline, see edits live. |
| `npm run preview` | Half-resolution draft render, fast (`out/preview.mp4`). |
| `npm run render` | Full render, then converts to standard-range H.264 + AAC audio (peak-limited, not loudness-normalised, so `src/sound.ts` volumes are the real levels), with fast-start: **`out/brokerbrief-explainer-linkedin.mp4` is the file to upload.** |
| `npm run sfx` | Re-generates the three sound files in `public/sfx/` from `scripts/make-sfx.mjs`. |
| `npm run cover` | Thumbnail still (`out/cover.png`). |
| `npm run scenes` | One full-resolution PNG per scene into `out/scenes/` (frames listed in `scripts/scenes.mjs`; update them if you change timings). |
| `npm run frames` | One still per scene beat into `out/frames/` for checking. |

`out/` and `node_modules/` are gitignored. Renders are never committed.

## Change the text

All on-screen text is in **`src/copy.ts`**. Edit the string, save, and Studio updates.

- Words in `[square brackets]` are drawn in amber, e.g. `'Runs privately on [your own servers.]'`.
- Scene 1 notifications: `copy.hook.notifications`; `at` is the frame each one lands (negative = already on screen at frame 0). Bubbles that burst from the question: `copy.hook.bursts`.
- Scene 2: `copy.problem.scramble` (fragments that fly around) and `copy.problem.clashes` (pairs of conflicting terms).
- Scene 3 concept screen (desk memory → match → past fixes): `copy.how.legend`, `markedNote` and `years` (timeline labels; `at` is the month index, 0 = Dec 2024), `copy.how.live` (the current counter), `similarLabel`, `copy.how.precedents` (the four similar past fixes: counter trail, final level, outcome and source; `month` places each on the timeline), `copy.how.summary`, and the three captions. The background dots on the timeline are generated in `HowItWorks.tsx` (`pastFixes`), so they stay the same every render.
- Line breaks are automatic (balanced wrapping). Keep each statement to about 8 words. Longer text will wrap onto more lines, and at some point it will push against the scene's edges. Re-check with `npm run frames` after any wording change.

## Change the timings

Scene lengths are in `timing` at the top of `src/copy.ts`, in frames (30 frames = 1 second). Changing a scene's length moves every later scene automatically. Neighbouring scenes cross-fade for `timing.transition` frames, so the total is the sum of scenes minus the overlaps; `totalFrames` works this out. If you add a scene, add it to the `scenes` list there and in `src/Explainer.tsx`.

Beats inside a scene (when a caption swaps, when rows start typing) are constants at the top of each scene file:

- `src/scenes/Hook.tsx`: `BURST_START`, `BURST_GAP` (how fast bubbles burst out).
- `src/scenes/Problem.tsx`: `CAPTION_SWAP`, `CLASH_AT` (frame each pair collides).
- `src/scenes/HowItWorks.tsx`: the `BEAT` object (dots landing, live counter, match, lift into tiles, summary, captions).
- `src/scenes/Positioning.tsx`: `SWAP` (half the scene by default).
- `src/Cover.tsx`: `COVER_FRAME`, which frame of the hook the thumbnail uses.

Motion rules live in `src/components/anim.ts`: one ease-out curve, 0.3–0.6 s per element (`DUR`), ~80 ms stagger (`STAGGER`), and `blurInOut` for the blur-in / motion-blur-out of big statements.

If you shorten a scene, keep its beats inside the new length, or later beats will never show.

## Sound

LinkedIn autoplays muted, so sound is a bonus for viewers who unmute; nothing on screen depends on it.

- **Sounds:** `scripts/make-sfx.mjs` builds them from maths: `whoosh.wav` (noise swept upward through a band-pass filter), `ding.wav` (small bell: a G6 tone plus inharmonic partials), `buzzer.wav` (low, slightly detuned buzz, softened). Change the numbers in that script and run `npm run sfx` to retune.
- **Volumes and on/off:** `src/sound.ts`. `SOUND_ON = false` renders a silent video.
- **When they play:** swooshes on the first `WHOOSH_COUNT` scene changes (`src/Explainer.tsx`, follows `timing` automatically; currently into scenes 2 and 3 only); a ding for each notification landing (`src/scenes/Hook.tsx`, from each notification's `at`), getting louder as they pile up, plus quieter dings in scene 3; a buzzer at each clash (`CLASH_AT` in `src/scenes/Problem.tsx`).

## Change the look

Colours, glass settings, fonts, type sizes and the 60 px safe margin are in **`src/theme.ts`**. Colours mirror `styles/tokens.css` in the main app. Space Grotesk is for headlines only; everything else is Inter with tabular figures. Fonts are bundled in `public/fonts/` (SIL Open Font License; licence files alongside), so rendering needs no network.

Sizes are scaled for a phone: the canvas is 1080 px wide but shows at about a third of that, so a web-UI size of 11–13 px becomes 24–28 px here.

Shared pieces in `src/components/`: `Glass.tsx` (frosted card with the top-edge light sweep, status chips with coloured dots: blue ok/source, red conflict or failed, green live or fixed, grey lost), `Messages.tsx` (generic notification banner, chat bubble, email card, memory cloud), `Background.tsx` (glow drift and radial grid), `Statement.tsx` (places big lines slightly above centre).

## Structure

```
src/
  copy.ts        all text and timings
  theme.ts       colours, fonts, sizes
  Explainer.tsx  scene order
  Cover.tsx      thumbnail
  scenes/        one component per scene: Hook, Problem, HowItWorks,
                 Positioning, Question, Testing, EndCard
  components/    shared pieces (glass cards, chips, messages, text, motion)
```

## Before posting

- Remotion's licence is free for individuals and companies of up to three people. Check the current terms on remotion.dev if the team grows.
- "MV Kestrel Dawn" and the company names in scene 3 (Corvane Minerals, Tessaly Bulk, Harrowfield Grain, Ostrava Maritime, Eastmere Trading, Kestrel Carriers) are invented but not checked against real registers. Search them before posting.
- Scene 3 is a concept screen. It carries "What we're building" and "Concept · fictional data" so it doesn't read as a shipped product; keep both if you edit it.
