import {Easing, interpolate} from 'remotion';

// One easing curve for the whole video: smooth ease-out, no bounce.
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

// Motion rhythm from the reference: 0.3–0.6 s per element, ~80 ms stagger.
export const DUR = {fast: 9, base: 14, slow: 18}; // frames (0.3 / 0.47 / 0.6 s)
export const STAGGER = 2.4; // frames ≈ 80 ms

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0 → 1 over `duration` frames starting at `start`, eased and clamped. */
export const progress = (frame: number, start: number, duration: number = DUR.base) =>
  interpolate(frame, [start, start + duration], [0, 1], {easing: ease, ...clamp});

/** Fade + rise entrance, with an optional fade-out. */
export const enter = (
  frame: number,
  start: number,
  opts: {duration?: number; distance?: number; exitAt?: number; exitDuration?: number} = {},
): React.CSSProperties => {
  const {duration = DUR.base, distance = 28, exitAt, exitDuration = DUR.fast} = opts;
  const p = progress(frame, start, duration);
  const out = exitAt === undefined ? 1 : 1 - progress(frame, exitAt, exitDuration);
  return {opacity: p * out, transform: `translateY(${(1 - p) * distance}px)`};
};

/**
 * Statement motion from the reference: text sharpens in from a soft blur, and
 * leaves with a sideways motion-blur smear. Used for every big line of text.
 */
export const blurInOut = (frame: number, start: number, exitAt?: number): React.CSSProperties => {
  const p = progress(frame, start, DUR.base);
  const out = exitAt === undefined ? 0 : progress(frame, exitAt, DUR.fast);
  const blur = (1 - p) * 14 + out * 18;
  return {
    opacity: p * (1 - out),
    filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
    transform: `translate(${-out * 90}px, ${(1 - p) * 22}px) scaleX(${1 + out * 0.06})`,
  };
};
