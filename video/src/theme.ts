// Design tokens. Colours mirror styles/tokens.css in the main BrokerBrief app,
// so the video matches the existing brand. Change a value here and every scene follows.

export const colors = {
  bg: '#0e1722', // --black
  bgDeep: '#04050a', // --ground-deep (vignette edge)
  surface: '#1b2d47', // --surface (cards)
  border: '#3a4a5e', // --bdr
  text: '#e6edf3', // --text
  muted: '#9aa4b0', // --muted
  amber: '#f0a500', // --amber (the one accent)
  amberDim: '#b07600', // --amber-dim
  glowAmber: '#2e250e', // --glow-amber
  glowBlue: '#2a3c4d', // --glow-blue
  blue: '#58a6ff', // --blue (used sparingly, for "source" tags)
};

export const fonts = {
  headline: '"Space Grotesk", sans-serif',
  body: '"Inter", sans-serif',
  mono: '"JetBrains Mono", monospace',
};

// Type scale in px at 1080 px width. A phone shows the video at roughly a third of
// that, so 84 px lands near 30 px on screen, and 30 px mono near 11 px.
export const type = {
  hero: 96,
  headline: 84,
  caption: 60,
  body: 36,
  mono: 30,
  monoSmall: 24,
  label: 26,
};

export const video = {
  width: 1080,
  height: 1350,
  fps: 30,
  safe: 60, // every piece of text stays at least this far from each edge
};

export const radius = {card: 22, chip: 14};
