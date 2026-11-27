// Exports one full-resolution PNG per scene to out/scenes/, e.g. for a
// LinkedIn Projects carousel. Bundles once, then renders each still.
// Usage: npm run scenes            (BROWSER=/path/to/chrome to override)
// Frames are global frames of the Explainer; adjust if you change timings.
import path from 'node:path';
import {mkdirSync} from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const shots = [
  ['01-hook', 112],
  ['02-problem', 307],
  ['03-concept-list', 449],
  ['04-concept-detail', 640],
  ['05-runs-privately', 736],
  ['06-never-leave-your-firm', 801],
  ['07-question', 874],
  ['08-testing', 956],
  ['09-wordmark', 1040],
];

const browserExecutable = process.env.BROWSER || null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Explainer', browserExecutable});
mkdirSync('out/scenes', {recursive: true});
for (const [name, frame] of shots) {
  await renderStill({composition, serveUrl, frame, output: `out/scenes/${name}.png`, browserExecutable});
  console.log(`out/scenes/${name}.png`);
}
