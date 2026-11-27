# BrokerBrief explainer video

A 40.5-second, 1080×1350 (4:5) LinkedIn video built with [Remotion](https://www.remotion.dev): every frame is React code. No audio. All vessels, figures and messages are invented.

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
| `npm run render` | Full render, then converts to standard-range H.264 with fast-start: **`out/brokerbrief-explainer-linkedin.mp4` is the file to upload.** |
| `npm run cover` | Thumbnail still (`out/cover.png`). |
| `npm run frames` | One still per scene beat into `out/frames/` for checking. |

`out/` and `node_modules/` are gitignored. Renders are never committed.

## Change the text

All on-screen text is in **`src/copy.ts`**. Edit the string, save, and Studio updates.

- Words in `[square brackets]` are drawn in amber, e.g. `'Private AI that runs on [your own servers.]'`.
- Line breaks are automatic (balanced wrapping). Keep each statement to about 8 words. Longer text will wrap onto more lines, and at some point it will push against the scene's edges. Re-check with `npm run frames` after any wording change.
- The terms card rows are `copy.how.terms`. `source` is the index of the message in `copy.how.messages` that the row points back to.

## Change the timings

Scene lengths are in `timing` at the top of `src/copy.ts`, in frames (30 frames = 1 second). Changing a scene's length moves every later scene automatically. `totalFrames` adds them up. If you add a scene, add it there too.

Beats inside a scene (when a caption swaps, when rows start typing) are constants at the top of each scene file:

- `src/scenes/Problem.tsx`: `swap`, when the second caption takes over.
- `src/scenes/HowItWorks.tsx`: the `BEAT` object (kicker, box, messages, node, rows, captions).
- `src/scenes/Positioning.tsx`: `swapAt={92}`.
- `src/scenes/Cta.tsx`: `swap`.

If you shorten a scene, keep its beats inside the new length, or later beats will never show.

## Change the look

Colours, fonts, type sizes and the 60 px safe margin are in **`src/theme.ts`**. Colours mirror `styles/tokens.css` in the main app. Fonts are bundled in `public/fonts/` (SIL Open Font License; licence files alongside), so rendering needs no network.

## Structure

```
src/
  copy.ts        all text and timings
  theme.ts       colours, fonts, sizes
  Explainer.tsx  scene order
  Cover.tsx      thumbnail
  scenes/        one component per scene
  components/    shared pieces (text, message shapes, animation helpers)
```

## Before posting

- Remotion's licence is free for individuals and companies of up to three people. Check the current terms on remotion.dev if the team grows.
- "MV Kestrel Dawn" is invented, but not checked against real ship registers. Search a public vessel database before posting.
