import {Easing, interpolate} from 'remotion';

// One easing curve for the whole video keeps the motion calm and consistent.
export const ease = Easing.bezier(0.22, 1, 0.36, 1); // ease-out, no overshoot

/** 0 → 1 over `duration` frames starting at `start`, eased and clamped. */
export const progress = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Fade + slide-up entrance and an optional fade-out. Returns a style object. */
export const enter = (
  frame: number,
  start: number,
  opts: {duration?: number; distance?: number; exitAt?: number; exitDuration?: number} = {},
): React.CSSProperties => {
  const {duration = 18, distance = 28, exitAt, exitDuration = 12} = opts;
  const p = progress(frame, start, duration);
  const out = exitAt === undefined ? 1 : 1 - progress(frame, exitAt, exitDuration);
  return {
    opacity: p * out,
    transform: `translateY(${(1 - p) * distance}px)`,
  };
};

/** Characters revealed for a type-on effect. */
export const typeOn = (text: string, frame: number, start: number, charsPerFrame = 1.2) => {
  const n = Math.max(0, Math.floor((frame - start) * charsPerFrame));
  return text.slice(0, n);
};
