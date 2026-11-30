// All on-screen text and all timings live in this one file.
// Durations are in frames at 30 fps: 30 frames = 1 second.
// Every vessel, company, figure and message below is invented for illustration.
// Words inside [ ] are drawn in amber.

export const timing = {
  hook: 150, // scene 1
  problem: 195, // scene 2
  how: 375, // scene 3
  positioning: 126, // scene 4
  question: 90, // scene 5
  testing: 84, // scene 6
  end: 81, // end card
  transition: 8, // neighbouring scenes cross-fade for this many frames
};

// Each transition overlaps two scenes, so it shortens the total.
// If you add a scene, add it to this list too.
const scenes = [timing.hook, timing.problem, timing.how, timing.positioning, timing.question, timing.testing, timing.end];
export const totalFrames = scenes.reduce((a, b) => a + b, 0) - (scenes.length - 1) * timing.transition;

export const copy = {
  hook: {
    headline: "Where's last week's [counter?]",
    // Phone-style notification banners (generic: no app name, no logo).
    // `at` is the frame it lands; negative = already there at frame 0.
    notifications: [
      {from: 'Owners’ desk', text: 'Revert 14.50, can you improve?', at: -40},
      {from: 'Charterers', text: 'Counter 14.10 pmt, last done', at: -32},
      {from: 'Ops · Kestrel Dawn', text: 'ETA moved. Laycan still ok?', at: -24},
      {from: 'Owners’ desk', text: 'Dem was 12k or 11.5k?', at: 14},
      {from: 'Chartering team', text: 'Who has the latest recap?', at: 27},
      {from: 'Charterers', text: 'Need firm by 16:00', at: 38},
      {from: 'Owners’ desk', text: 'SHEX or SHINC? Pls confirm', at: 48},
      {from: 'Broker · London', text: 'Fwd last CP pls', at: 57},
      {from: 'Ops · Kestrel Dawn', text: 'NOR turn time 12 or 6 hrs?', at: 65},
      {from: 'Charterers', text: 'Subs lifted? Pls advise', at: 72},
      {from: 'Owners’ desk', text: 'Re: Re: Re: freight idea', at: 78},
      {from: 'Chartering team', text: 'Did they take 10k pwwd?', at: 84},
      {from: 'Charterers', text: 'Which version is final?', at: 89},
      {from: 'Owners’ desk', text: 'Still waiting on your reply', at: 94},
    ],
    // Chat bubbles that fly out from behind the question.
    bursts: [
      'rvtd 14.50?',
      'dem 12k??',
      'laycan 12–16 or 14–18?',
      'pls fwd recap',
      'cnt 14.10 pmt',
      'which CP?',
      'subs?',
      'last done?',
      'SHEX UU or SHINC?',
      'firm by 16:00',
      'who agreed 11.5k?',
      'v3 or v4?',
    ],
  },
  problem: {
    line1: 'Deals live in chats, email and memory.',
    line2: 'Terms change. Versions get missed.',
    // Fragments that scramble around the screen.
    scramble: [
      {kind: 'chat', text: 'cnt 14.10?'},
      {kind: 'email', text: 'RE: FW: Kestrel Dawn'},
      {kind: 'memory', text: 'dem was 12k?'},
      {kind: 'chat', text: 'ok 14.25 fm'},
      {kind: 'email', text: 'Recap v2'},
      {kind: 'memory', text: 'which CP?'},
      {kind: 'chat', text: 'subs rcvrs'},
      {kind: 'email', text: 'RE: RE: laycan'},
      {kind: 'memory', text: 'laycan…?'},
      {kind: 'chat', text: 'pls fwd last'},
      {kind: 'email', text: 'Recap v3 (final)'},
      {kind: 'memory', text: 'agreed on call?'},
    ],
    // Two versions of one term that collide.
    clashes: [
      {label: 'Demurrage', a: {value: 'USD 12,000 pdpr', src: 'Email · Mon'}, b: {value: 'USD 11,500 pdpr', src: 'Chat · Tue'}},
      {label: 'Laycan', a: {value: '12–16 Jan', src: 'Recap v2'}, b: {value: '14–18 Jan', src: 'Chat · Wed'}},
      {label: 'Load terms', a: {value: 'SHEX UU', src: 'Email · Tue'}, b: {value: 'SHINC', src: 'From memory'}},
    ],
    conflict: 'Conflict',
  },
  how: {
    eyebrow: "What we're building",
    concept: 'Concept · fictional data',
    // Desk memory: 24 months of past fixes (index 0 = Dec 2024), one dot each.
    months: 24,
    // One-line legend: outcome colours (outcomes are marked by the broker).
    legend: [
      {dot: 'green', text: 'Fixed'},
      {dot: 'red', text: 'Failed'},
      {dot: 'muted', text: 'Lost'},
    ],
    live: {label: 'Owners’ counteroffer', value: 14.25},
    // The four similar past fixes. `month` places the dot on the timeline;
    // its figure rolls through `trail` and lands on `final` on the price line.
    precedents: [
      {month: 9, trail: [14.7, 14.3], final: 14.35, outcome: 'green'},
      {month: 11, trail: [14.5, 14.05], final: 14.2, outcome: 'green'},
      {month: 15, trail: [14.4, 13.95], final: 14.1, outcome: 'red'},
      {month: 19, trail: [14.9, 14.4], final: 14.55, outcome: 'muted'},
    ],
    // Price line (USD pmt) and the range where similar fixes closed.
    scale: {min: 13.95, max: 14.65},
    band: {from: 14.2, to: 14.35},
    bandLabel: 'Where similar fixes closed', // above the glowing band
    todayLabel: 'Today', // under today's counteroffer once it lands
    caption1: 'What worked last time, when it matters.',
    caption2: 'Learns only from your fixes.',
    caption3: 'The broker makes the call.',
  },
  positioning: {
    line1: 'Runs privately on [your own servers.]',
    line2: 'Your deals never leave [your firm.]',
  },
  question: {
    line: '[Brokers:] how do you track counters today?',
  },
  testing: {
    line1: 'Testing in December.',
    line2: '[Results here.]',
  },
  end: {
    wordmark: 'Broker[Brief]',
  },
};
