// Sound settings in one place. The sound files are synthesised by
// scripts/make-sfx.mjs (npm run sfx) into public/sfx/.
//
// LinkedIn autoplays muted, so sound is a bonus for viewers who unmute:
// nothing on screen depends on it.

export const SOUND_ON = true; // false = render a silent video

export const sfx = {
  whoosh: 'sfx/whoosh.wav',
  ding: 'sfx/ding.wav',
  buzzer: 'sfx/buzzer.wav',
};

// Volumes are 0–1 multipliers on each file (the files peak near -2 dBFS).
// The export does not normalise loudness, so these are the real levels.
export const volume = {
  whoosh: 0.7,
  dingFirst: 0.3, // first notification ding…
  dingLast: 0.7, // …rising to this by the last one, to build the overload
  dingQuiet: 0.26, // messages dropping into the scene 3 window
  buzzer: 0.45,
};

// Swooshes play only on the first N scene changes (into scenes 2 and 3).
// The later changes, after "The broker makes the call.", are silent.
export const WHOOSH_COUNT = 2;

// Frames the whoosh starts before each cross-fade, so its swell peaks mid-fade.
export const WHOOSH_LEAD = 3;

// Slight pitch variation per ding so a run of them doesn't sound like a loop.
export const dingRate = (i: number) => [1, 1.06, 0.95, 1.03, 0.98, 1.08, 0.94][i % 7];
