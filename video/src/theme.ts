// Design tokens. Colours mirror styles/tokens.css in the main BrokerBrief app.
// Change a value here and every scene follows.

export const colors = {
  bg: '#0e1722', // --black
  bgDeep: '#04050a', // --ground-deep (vignette edge)
  surface: '#1b2d47', // --surface
  border: '#3a4a5e', // --bdr
  text: '#e6edf3', // --text
  muted: '#9aa4b0', // --muted
  label: '#c3cfdc', // labels on glass: brighter than muted so they aren't missed
  amber: '#f0a500', // --amber (the one accent)
  amberDim: '#b07600', // --amber-dim
  glowAmber: '#3a2c0a',
  glowBlue: '#1f3a5c',
  // Status dots on chips
  blue: '#58a6ff', // ok / source
  red: '#ff6b6b', // blocked / conflict
  green: '#3fb950', // live
};

// Frosted glass: translucent fill, backdrop blur, 1 px light border, amber underglow.
export const glass = {
  fill: 'rgba(24, 38, 60, 0.55)',
  fillStrong: 'rgba(20, 32, 50, 0.82)',
  border: 'rgba(230, 237, 243, 0.13)',
  blur: 'blur(18px) saturate(140%)',
  underglow: '0 30px 70px -28px rgba(240, 165, 0, 0.40), 0 18px 50px rgba(0, 0, 0, 0.45)',
};

export const fonts = {
  headline: '"Space Grotesk", sans-serif', // headlines only
  body: '"Inter", sans-serif', // everything else; numbers use tabular figures
};

// Sizes in px on the 1080-wide canvas. A phone shows the video at roughly a
// third of that size, so web-UI sizes (11–13 px) are scaled up about 2.2×
// to stay readable: eyebrow 24 ≈ 11 px web, chip 28 ≈ 13 px web.
export const type = {
  hero: 104,
  headline: 88,
  caption: 66,
  body: 32,
  card: 30,
  chip: 28,
  eyebrow: 24,
};

export const video = {
  width: 1080,
  height: 1350,
  fps: 30,
  safe: 60, // every piece of text stays at least this far from each edge
};

export const radius = {card: 28, chip: 999, banner: 34};
