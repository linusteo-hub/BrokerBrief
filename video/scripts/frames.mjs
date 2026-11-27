// Renders one still per scene beat into out/frames/ for a visual check.
// Usage: npm run frames            (uses Remotion's own browser)
//        BROWSER=/path/to/chrome npm run frames
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';

const frames = process.argv.slice(2).length
  ? process.argv.slice(2).map(Number)
  : [0, 60, 114, 172, 212, 272, 322, 389, 449, 559, 629, 736, 796, 864, 946, 1022];
mkdirSync('out/frames', {recursive: true});
const browser = process.env.BROWSER ? [`--browser-executable=${process.env.BROWSER}`] : [];
for (const fr of frames) {
  execFileSync(
    'npx',
    ['remotion', 'still', 'src/index.ts', 'Explainer', `out/frames/f${String(fr).padStart(4, '0')}.png`, `--frame=${fr}`, '--scale=0.5', ...browser],
    {stdio: 'inherit'},
  );
}
