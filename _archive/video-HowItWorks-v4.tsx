import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, glass, video} from '../theme';
import {DUR, STAGGER, blurInOut, enter, progress} from '../components/anim';
import {Chip, Dot, GlassCard} from '../components/Glass';
import {Accented, Eyebrow, Headline} from '../components/Text';

// Scene 3: a concept screen inside a "Your servers" frame.
// Phase 1 (desk memory): the desk's past fixes drop onto a 24-month timeline,
//   coloured by the outcome the broker marked.
// Phase 2 (the match): the live negotiation arrives; similar past fixes light up.
// Phase 3 (precedents): those fixes lift into tiles showing how each went,
//   with a one-line summary. Evidence, not advice: the broker makes the call.

const BEAT = {
  eyebrow: 2,
  frame: 6,
  window: 12,
  nav: 22,
  header: 26,
  legend: 32,
  dots: 38, // first dot lands; the rest follow ~1 frame apart
  live: 96, // live negotiation card slides in
  match: 114, // similar fixes light up, the rest dim
  lift: 150, // timeline clears, matched fixes lift into tiles
  summary: 222,
  caption1: 30,
  caption2: 172,
  caption3: 284,
};

// Layout. Window coordinates are relative to the content area under the nav bar.
const FRAME_TOP = 286;
const WIN = {top: 314, left: 74, right: 74, bottom: video.safe};
const NAV_H = 96;
const PAD = 28;
const CONTENT_W = 1080 - WIN.left - WIN.right - 2 * PAD; // 880

const TL = {baseline: 600, dot: 26, step: 32}; // timeline baseline (y) and dot size
const LIVE = {top: 190, liftedTop: 0, height: 140};
const TILE = {top: 214, h: 214, gap: 16};
const TILE_W = (CONTENT_W - TILE.gap) / 2;

const tnum: React.CSSProperties = {fontFeatureSettings: '"tnum"'};
const dotColour = (d: Dot) => (d === 'none' ? 'transparent' : colors[d]);

// ---- Desk memory: deterministic set of past fixes -------------------------
type PastFix = {month: number; outcome: Dot; precedent: number}; // precedent = index or -1
const pastFixes: PastFix[] = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const {months, precedents} = copy.how;
  const out: PastFix[] = [];
  for (let m = 0; m < months; m++) {
    const p = precedents.findIndex((x) => x.month === m); // one precedent per month
    if (p >= 0) out.push({month: m, outcome: precedents[p].outcome as Dot, precedent: p});
    const n = Math.floor(rand() * 3) + (p >= 0 ? 0 : 1); // 1–3 fixes a month
    for (let k = 0; k < n; k++) {
      const r = rand();
      out.push({month: m, outcome: r < 0.68 ? 'green' : r < 0.84 ? 'red' : 'muted', precedent: -1});
    }
  }
  return out;
})();

// Position of each dot: stacked upward within its month column.
const dotPos = (() => {
  const counts: Record<number, number> = {};
  const colW = CONTENT_W / copy.how.months;
  return pastFixes.map((d) => {
    const k = counts[d.month] ?? 0;
    counts[d.month] = k + 1;
    return {x: (d.month + 0.5) * colW, y: TL.baseline - TL.dot / 2 - 8 - k * TL.step};
  });
})();

const tileOrigin = (i: number) => ({
  x: (i % 2) * (TILE_W + TILE.gap),
  y: TILE.top + Math.floor(i / 2) * (TILE.h + TILE.gap),
});

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const frameP = progress(f, BEAT.frame, DUR.slow);

  return (
    <AbsoluteFill>
      {/* Upper third: eyebrow, then three captions in turn */}
      <div style={{position: 'absolute', top: video.safe, left: video.safe, right: video.safe, height: 210}}>
        <div style={enter(f, BEAT.eyebrow, {distance: 12})}>
          <Eyebrow text={how.eyebrow} color={colors.amber} />
        </div>
        {[
          [how.caption1, BEAT.caption1, BEAT.caption2 - 12],
          [how.caption2, BEAT.caption2, BEAT.caption3 - 12],
          [how.caption3, BEAT.caption3, undefined],
        ].map(([text, start, exit]) => (
          <div key={String(text)} style={{position: 'absolute', top: 54, ...blurInOut(f, start as number, exit as number | undefined)}}>
            <Headline text={String(text)} size={60} />
          </div>
        ))}
      </div>

      {/* "Your servers" frame */}
      <div
        style={{
          position: 'absolute',
          top: FRAME_TOP,
          left: 44,
          right: 44,
          bottom: 40,
          border: `2px dashed rgba(240,165,0,0.35)`,
          borderRadius: 40,
          opacity: frameP,
        }}
      >
        <div style={{position: 'absolute', top: -15, left: 40, padding: '0 14px', background: colors.bg}}>
          <Eyebrow text={how.frame} color={colors.amber} />
        </div>
      </div>

      {/* App window */}
      <GlassCard
        frame={f}
        start={BEAT.window}
        strong
        style={{position: 'absolute', top: WIN.top, left: WIN.left, right: WIN.right, bottom: WIN.bottom}}
      >
        <NavBar frame={f} />
        <div style={{position: 'absolute', top: NAV_H + PAD, left: PAD, right: PAD, bottom: 56}}>
          <MemoryView frame={f} />
          <LiveCard frame={f} />
          <Precedents frame={f} />
        </div>
        <div style={{position: 'absolute', right: PAD, bottom: 16, ...enter(f, BEAT.nav + 10, {distance: 0})}}>
          <Eyebrow text={how.app.concept} />
        </div>
      </GlassCard>
    </AbsoluteFill>
  );
};

const NavBar: React.FC<{frame: number}> = ({frame}) => {
  const {app} = copy.how;
  return (
    <div
      style={{
        height: NAV_H,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: `0 ${PAD}px`,
        borderBottom: `1px solid ${glass.border}`,
        ...enter(frame, BEAT.nav, {distance: 10}),
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 14,
          background: 'rgba(240,165,0,0.16)',
          color: colors.amber,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: 28,
        }}
      >
        B
      </div>
      <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 28, color: colors.text, marginRight: 14}}>
        {app.name}
      </div>
      {app.tabs.map((tab, i) => (
        <div
          key={tab}
          style={{
            padding: '10px 18px',
            borderRadius: 14,
            background: i === app.activeTab ? 'rgba(230,237,243,0.08)' : 'transparent',
            fontFamily: fonts.body,
            fontWeight: 500,
            fontSize: 25,
            color: i === app.activeTab ? colors.text : colors.label,
            whiteSpace: 'nowrap',
          }}
        >
          {tab}
        </div>
      ))}
      <Chip text={app.private} dot="green" size={24} style={{marginLeft: 'auto'}} />
    </div>
  );
};

// Phase 1–2: title, legend and the timeline of past fixes.
const MemoryView: React.FC<{frame: number}> = ({frame}) => {
  const {how} = copy;
  const clear = progress(frame, BEAT.lift, DUR.base); // fades out as tiles take over
  const match = progress(frame, BEAT.match, DUR.base);
  const colW = CONTENT_W / how.months;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - clear}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60, ...enter(frame, BEAT.header)}}>
        <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 44, color: colors.text}}>{how.app.title}</div>
        <Chip text={how.app.span} dot="none" size={23} />
      </div>
      <div style={{marginTop: 16, display: 'flex', gap: 12, ...enter(frame, BEAT.legend)}}>
        {how.legend.map((l) => (
          <Chip key={l.text} text={l.text} dot={l.dot as Dot} size={23} />
        ))}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: fonts.body,
          fontWeight: 500,
          fontSize: 23,
          color: colors.label,
          ...enter(frame, BEAT.legend + 6),
        }}
      >
        {how.markedNote}
      </div>

      {/* Axis */}
      <div style={{position: 'absolute', left: 0, right: 0, top: TL.baseline, height: 2, background: 'rgba(230,237,243,0.18)', ...enter(frame, BEAT.dots - 4, {distance: 0})}} />
      {how.years.map((y) => (
        <div
          key={y.label}
          style={{
            position: 'absolute',
            top: TL.baseline + 14,
            left: y.at * colW,
            fontFamily: fonts.body,
            fontWeight: 500,
            fontSize: 23,
            color: colors.label,
            borderLeft: `2px solid rgba(230,237,243,0.25)`,
            paddingLeft: 8,
            ...enter(frame, BEAT.dots - 4, {distance: 0}),
          }}
        >
          {y.label}
        </div>
      ))}

      {/* Dots */}
      {pastFixes.map((d, i) => {
        const drop = progress(frame, BEAT.dots + i * 1.1, DUR.base);
        if (drop <= 0) return null;
        const {x, y} = dotPos[i];
        const isMatch = d.precedent >= 0;
        // Matched dots fly into their tile (handled by Precedents), so hide them here at lift.
        const dim = isMatch ? 1 : 1 - 0.75 * match;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - TL.dot / 2,
              top: y - TL.dot / 2 - (1 - drop) * 40,
              width: TL.dot,
              height: TL.dot,
              borderRadius: '50%',
              background: dotColour(d.outcome),
              opacity: drop * dim * (isMatch && frame >= BEAT.lift ? 0 : 1),
              boxShadow: isMatch && match > 0 ? `0 0 0 ${4 * match}px ${colors.bg}, 0 0 0 ${8 * match}px ${colors.amber}` : 'none',
              transform: `scale(${1 + 0.25 * (isMatch ? match : 0)})`,
            }}
          />
        );
      })}
    </div>
  );
};

// The live negotiation: arrives mid-timeline, then moves to the top.
const LiveCard: React.FC<{frame: number}> = ({frame}) => {
  const {live} = copy.how;
  const up = progress(frame, BEAT.lift, DUR.slow);
  const top = LIVE.top + (LIVE.liftedTop - LIVE.top) * up;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top}}>
      <GlassCard
        frame={frame}
        start={BEAT.live}
        sheen
        highlight
        style={{height: LIVE.height, padding: '20px 26px', background: 'rgba(240,165,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}
      >
        <div>
          <Eyebrow text={live.label} color={colors.label} style={{opacity: 0.85, fontSize: 24}} />
          <div style={{marginTop: 6, fontFamily: fonts.body, fontWeight: 600, fontSize: 38, color: colors.text}}>{live.vessel}</div>
          <div style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.label, ...tnum}}>{live.detail}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
          <span style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 64, lineHeight: 1, color: colors.amber, ...tnum}}>{live.value}</span>
          <span style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.label}}>{live.unit}</span>
        </div>
      </GlassCard>
    </div>
  );
};

// Phase 3: matched fixes lift from the timeline into tiles, then the summary.
const Precedents: React.FC<{frame: number}> = ({frame}) => {
  const {how} = copy;
  const labelP = progress(frame, BEAT.lift + 6, DUR.base);
  return (
    <>
      <div style={{position: 'absolute', top: TILE.top - 44, left: 0, opacity: labelP}}>
        <Eyebrow text={how.similarLabel} color={colors.label} style={{opacity: 0.85, fontSize: 24}} />
      </div>

      {how.precedents.map((p, i) => {
        const start = BEAT.lift + i * STAGGER * 2;
        const fly = progress(frame, start, 16);
        const originIndex = pastFixes.findIndex((d) => d.precedent === i);
        if (originIndex < 0) return null; // precedent month outside the 24-month timeline
        const origin = dotPos[originIndex];
        const tile = tileOrigin(i);
        // The flying dot: from its timeline spot to the tile's outcome dot.
        const target = {x: tile.x + 34, y: tile.y + 34};
        const showDot = frame >= BEAT.lift && fly < 1;
        const dimmed = p.outcome !== 'green';
        return (
          <div key={i}>
            {showDot && (
              <div
                style={{
                  position: 'absolute',
                  left: origin.x + (target.x - origin.x) * fly - TL.dot / 2,
                  top: origin.y + (target.y - origin.y) * fly - TL.dot / 2,
                  width: TL.dot,
                  height: TL.dot,
                  borderRadius: '50%',
                  background: dotColour(p.outcome as Dot),
                  boxShadow: `0 0 0 4px ${colors.bg}, 0 0 0 8px ${colors.amber}`,
                  transform: `scale(${1.25 - 0.4 * fly})`,
                  zIndex: 10,
                }}
              />
            )}
            <div style={{position: 'absolute', left: tile.x, top: tile.y, width: TILE_W, height: TILE.h}}>
              <GlassCard
                frame={frame}
                start={start + 8}
                sheen
                glow="soft"
                style={{height: '100%', padding: '20px 24px', display: 'flex', flexDirection: 'column'}}
              >
                <Eyebrow text={`${p.when} · ${p.size}`} color={colors.label} style={{opacity: 0.85, fontSize: 24, marginLeft: 30}} />
                <div style={{marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 10, ...tnum}}>
                  {dimmed ? (
                    // Not fixed: the whole trail stays small, so only real fixed rates stand out.
                    <span style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 30, lineHeight: '52px', color: colors.label}}>
                      {[...p.trail, p.final].join(' → ')}
                    </span>
                  ) : (
                    <>
                      <span style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 25, color: colors.label}}>{p.trail.join(' → ')} →</span>
                      <span style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 50, lineHeight: 1.05, color: colors.text}}>{p.final}</span>
                    </>
                  )}
                </div>
                <div style={{marginTop: 'auto'}}>
                  <Chip text={p.result} dot={p.outcome as Dot} size={23} />
                  <div style={{marginTop: 8, fontFamily: fonts.body, fontWeight: 500, fontSize: 22, color: colors.label, ...tnum}}>{p.source}</div>
                </div>
              </GlassCard>
              {/* Outcome dot in the tile corner, where the flying dot lands */}
              <div
                style={{
                  position: 'absolute',
                  left: 34 - 11,
                  top: 34 - 11,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: dotColour(p.outcome as Dot),
                  opacity: interpolate(fly, [0.85, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                }}
              />
            </div>
          </div>
        );
      })}

      {/* Summary */}
      <div style={{position: 'absolute', left: 0, right: 0, top: TILE.top + 2 * TILE.h + 2 * TILE.gap}}>
        <GlassCard frame={frame} start={BEAT.summary} sheen highlight style={{padding: '18px 26px', background: 'rgba(240,165,0,0.08)'}}>
          <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 34, color: colors.text, ...tnum}}>
            <Accented text={how.summary} />
          </div>
        </GlassCard>
      </div>
    </>
  );
};
