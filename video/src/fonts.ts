import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are bundled in public/fonts (SIL Open Font License, copies alongside),
// so rendering never depends on a network call. loadFont blocks rendering until
// each file is ready, so no frame is captured in a fallback font.
const faces: Array<[string, string, string]> = [
  ['Space Grotesk', 'space-grotesk-latin-500-normal.woff2', '500'],
  ['Space Grotesk', 'space-grotesk-latin-700-normal.woff2', '700'],
  ['Inter', 'inter-latin-400-normal.woff2', '400'],
  ['Inter', 'inter-latin-500-normal.woff2', '500'],
  ['Inter', 'inter-latin-600-normal.woff2', '600'],
  ['JetBrains Mono', 'jetbrains-mono-latin-400-normal.woff2', '400'],
  ['JetBrains Mono', 'jetbrains-mono-latin-500-normal.woff2', '500'],
];

for (const [family, file, weight] of faces) {
  loadFont({family, url: staticFile(`fonts/${file}`), weight, format: 'woff2'});
}
