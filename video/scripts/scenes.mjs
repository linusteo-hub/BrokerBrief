// Exports one full-resolution PNG per scene to out/scenes/, e.g. for a
// LinkedIn Projects carousel. Bundles once, then renders each still.
// Usage: npm run scenes            (BROWSER=/path/to/chrome to override)
//        npm run scenes -- 400 520  (just these frames, saved as out/scenes/f0400.png …)
// Frames are global frames of the Explainer; adjust if you change timings.
import path from 'node:path';
import {mkdirSync} from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const shots = [
  ['01-hook', 112],
  ['02-problem', 307],
  ['03-desk-memory', 449],
  ['04-past-fixes', 659],
  ['05-runs-privately', 736],
  ['06-never-leave-your-firm', 801],
  ['07-question', 874],
  ['08-testing', 956],
  ['09-wordmark', 1040],
];

const args = process.argv.slice(2).map(Number).filter((n) => Number.isFinite(n));
const todo = args.length ? args.map((n) => [`f${String(n).padStart(4, '0')}`, n]) : shots;

const browserExecutable = process.env.BROWSER || null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Explainer', browserExecutable});
mkdirSync('out/scenes', {recursive: true});
for (const [name, frame] of todo) {
  await renderStill({composition, serveUrl, frame, output: `out/scenes/${name}.png`, browserExecutable});
  console.log(`out/scenes/${name}.png`);
}
