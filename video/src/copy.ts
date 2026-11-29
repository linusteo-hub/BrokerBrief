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
    frame: 'Your servers',
    app: {
      name: 'BrokerBrief',
      tabs: ['My fixes', 'Desk memory'],
      activeTab: 1,
      private: 'Runs privately',
      title: 'Desk memory',
      span: 'Your desk · last 24 months',
      concept: 'Concept · fictional data',
    },
    // Timeline: 24 months, Dec 2024 – Nov 2026 (index 0 = Dec 2024).
    months: 24,
    years: [{label: '2025', at: 1}, {label: '2026', at: 13}], // month index of each label
    legend: [
      {dot: 'green', text: 'Fixed'},
      {dot: 'red', text: 'Failed on subs'},
      {dot: 'muted', text: 'Lost to another ship'},
    ],
    markedNote: 'Outcomes marked by broker',
    // The live negotiation that triggers the match.
    live: {
      label: 'Now · Owners’ counter',
      vessel: 'MV Kestrel Dawn',
      detail: '58,000 mt bauxite · Weipa → Qingdao',
      value: '14.25',
      unit: 'USD pmt',
    },
    similarLabel: 'Similar past fixes · Weipa → China',
    // The four precedents. `month` is the timeline index (0 = Dec 2024), so the
    // highlighted dot sits in the right place before it lifts into its tile.
    precedents: [
      {month: 9, when: 'Sep 2025', size: '56,500 mt', trail: ['14.70', '14.30'], final: '14.35', outcome: 'green', result: 'Fixed', source: 'Recap · 22 Sep 2025'},
      {month: 11, when: 'Nov 2025', size: '58,000 mt', trail: ['14.50', '14.05'], final: '14.20', outcome: 'green', result: 'Fixed', source: 'Recap · 14 Nov 2025'},
      {month: 15, when: 'Mar 2026', size: '55,000 mt', trail: ['14.40', '13.95'], final: '14.10', outcome: 'red', result: 'Failed on subs', source: 'Marked by broker'},
      {month: 19, when: 'Jul 2026', size: '57,000 mt', trail: ['14.90', '14.40'], final: '14.55', outcome: 'muted', result: 'Lost to another ship', source: 'Marked by broker'},
    ],
    summary: 'Your similar fixes closed at [14.20–14.35]',
    caption1: 'What worked last time, when it matters.',
    caption2: 'Learns only from your fixes. Never leaves your firm.',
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
