// All on-screen text and all timings live in this one file.
// Durations are in frames at 30 fps: 30 frames = 1 second.
// Every vessel, figure and message below is invented for illustration.

export const timing = {
  hook: 120, // 0.0–4.0 s
  problem: 180, // 4.0–10.0 s
  how: 360, // 10.0–22.0 s
  positioning: 180, // 22.0–28.0 s
  testing: 120, // 28.0–32.0 s
  cta: 180, // 32.0–38.0 s
  end: 75, // 38.0–40.5 s
  fade: 9, // cross-fade length at the start and end of each scene
};

// Add a new scene's duration here too, or the video will be cut short.
export const totalFrames =
  timing.hook + timing.problem + timing.how + timing.positioning + timing.testing + timing.cta + timing.end;

export const copy = {
  hook: {
    headline: "Where's last week's [counter?]",
    // Background clutter: fictional chat and email fragments, deliberately dim.
    clutter: [
      {kind: 'chat', text: 'rvtd 14.50 last, can you improve?', side: 'left'},
      {kind: 'email', text: 'RE: FW: MV KESTREL DAWN – firm offer'},
      {kind: 'chat', text: 'chrtrs cnt 14.10 pmt', side: 'right'},
      {kind: 'chat', text: 'laycan 12–16 Jan ok?', side: 'left'},
      {kind: 'email', text: 'Recap – 55,000 mt coal 10% moloo'},
      {kind: 'chat', text: 'dem was 12k or 11.5k??', side: 'right'},
      {kind: 'chat', text: 'pls fwd last cp', side: 'left'},
      {kind: 'chat', text: 'who has the latest version?', side: 'right'},
    ],
  },
  problem: {
    columns: ['Chats', 'Email', 'Memory'],
    line1: 'Deals live in chats, email and memory.',
    line2: 'Terms change. Versions get missed.',
    versionOld: {tag: 'v2', label: 'Demurrage', value: 'USD 12,000 pdpr'},
    versionNew: {tag: 'v3', label: 'Demurrage', value: 'USD 11,500 pdpr'},
  },
  how: {
    kicker: "What we're building",
    box: 'Your servers',
    node: 'private AI',
    illustration: 'Illustration',
    cardTitle: 'Deal terms',
    // Incoming messages. Each term row below points back to one of these by index.
    messages: [
      {kind: 'chat', label: 'chat 14:02'},
      {kind: 'email', label: 'email 09:41'},
      {kind: 'chat', label: 'chat 16:15'},
    ],
    terms: [
      {label: 'Vessel', value: 'MV Kestrel Dawn', source: 0},
      {label: 'Cargo', value: '55,000 mt coal 10% moloo', source: 1},
      {label: 'Freight', value: 'USD 14.25 pmt', source: 2},
      {label: 'Laycan', value: '12–16 Jan 2027', source: 0},
      {label: 'Load', value: '10,000 mt pwwd SHEX UU', source: 1},
      {label: 'NOR', value: '12 hrs turn time', source: 1},
      {label: 'Demurrage', value: 'USD 11,500 pdpr', source: 2},
    ],
    caption1: 'Every offer and counter, with its source.',
    caption2: 'The broker makes the call.',
  },
  positioning: {
    // Words wrapped in [ ] are drawn in amber.
    line1: 'Private AI that runs on [your own servers.]',
    line2: 'Your deals never leave [your firm.]',
  },
  testing: {
    line1: 'Testing in December.',
    line2: 'Results here.',
  },
  cta: {
    line1: '[Brokers:] how do you track counters today?',
    line2: '15 minutes. DM me.',
  },
  end: {
    wordmark: 'Broker[Brief]', // [ ] = amber
  },
};
