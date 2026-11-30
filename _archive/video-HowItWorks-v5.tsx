import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, video} from '../theme';
import {DUR, STAGGER, blurInOut, ease, enter, progress} from '../components/anim';
import {Chip, Dot} from '../components/Glass';
import {Accented, Eyebrow, Headline} from '../components/Text';

// Scene 3, told with motion and numbers rather than an app screen.
// 1. Desk memory: past fixes land on a timeline as glowing dots, coloured by
//    the outcome the broker marked.
// 2. The match: the live counter appears; four similar past fixes light up.
// 3. Numbers moving: each match becomes a row whose figure rolls through its
//    negotiation; the outcomes drop onto a price line, the fixed range glows,
//    and the live counter lands in it. Evidence, not advice.

const BEAT = {
  eyebrow: 2,
  legend: 16,
  dots: 26, // first dot lands; the rest follow ~1 frame apart
  live: 92, // live counter appears
  match: 110, // similar fixes light up, the rest dim
  lift: 150, // timeline clears; matches become rows
  roll: 162, // row numbers start rolling
  line: 232, // price line draws
  drop: 244, // outcomes drop onto the line
  band: 270, // fixed range glows
  marker: 284, // live counter lands
  summary: 298,
  caption1: 30,
  caption2: 172,
  caption3: 306,
};

const SIDE = video.safe;
const W = 1080 - 2 * SIDE; // 960

// Timeline
const TL = {baseline: 900, dot: 30, step: 36};
// Live counter block
const LIVE_TOP = 300;
// Rows
const ROWS = {top: 600, h: 78, dotX: 150, whenX: 190, numX: 380, resultX: 600};
// Price line
const LINE = {y: 1040, left: 120, right: 960};

const tnum: React.CSSProperties = {fontFeatureSettings: '"tnum"'};
const dotColour = (d: Dot) => (d === 'none' ? 'transparent' : colors[d]);
const glow = (d: Dot, strength = 1) =>
  d === 'none'
    ? 'none'
    : `0 0 ${10 * strength}px ${2 * strength}px ${colors[d]}, 0 0 ${28 * strength}px ${colors[d]}99`;

// ---- Desk memory: a fixed set of past fixes (same every render) -----------
type PastFix = {month: number; outcome: Dot; precedent: number};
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

const colW = W / copy.how.months;
const dotPos = (() => {
  const counts: Record<number, number> = {};
  return pastFixes.map((d) => {
    const k = counts[d.month] ?? 0;
    counts[d.month] = k + 1;
    return {x: SIDE + (d.month + 0.5) * colW, y: TL.baseline - TL.dot / 2 - 8 - k * TL.step};
  });
})();

const rowY = (i: number) => ROWS.top + i * ROWS.h + ROWS.h / 2; // centre line of row i
const priceX = (v: number) => {
  const {min, max} = copy.how.scale;
  return LINE.left + ((v - min) / (max - min)) * (LINE.right - LINE.left);
};

// The figure a row shows at a given frame: rolls ask → counter → final.
const rolling = (frame: number, start: number, path: number[]) => {
  const seg = 18; // frames per step
  const steps = path.length - 1;
  const t = Math.max(0, frame - start);
  const s = Math.min(steps - 1, Math.floor(t / seg));
  const local = Math.min(1, (t - s * seg) / seg);
  if (t >= steps * seg) return path[steps];
  return path[s] + (path[s + 1] - path[s]) * ease(local);
};

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const match = progress(f, BEAT.match, DUR.base);
  const clear = progress(f, BEAT.lift, DUR.base);

  return (
    <AbsoluteFill>
      {/* Upper third: eyebrow, then three captions in turn */}
      <div style={{position: 'absolute', top: SIDE, left: SIDE, right: SIDE, height: 210}}>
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

      {/* Live counter */}
      <div style={{position: 'absolute', top: LIVE_TOP, left: SIDE, right: SIDE, textAlign: 'center', ...enter(f, BEAT.live, {distance: 20})}}>
        <Eyebrow text={how.live.label} color={colors.label} style={{opacity: 0.9, fontSize: 25}} />
        <div style={{marginTop: 6, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 120, lineHeight: 1, color: colors.amber, textShadow: '0 0 40px rgba(240,165,0,0.35)', ...tnum}}>
            {how.live.value}
          </span>
          <span style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 30, color: colors.label}}>{how.live.unit}</span>
        </div>
      </div>

      {/* 1–2. Desk memory timeline */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - clear}}>
        <div style={{position: 'absolute', left: SIDE, right: SIDE, top: TL.baseline, height: 2, background: 'rgba(230,237,243,0.2)', ...enter(f, BEAT.dots - 6, {distance: 0})}} />
        {how.years.map((y) => (
          <div
            key={y.label}
            style={{
              position: 'absolute',
              top: TL.baseline + 12,
              left: SIDE + y.at * colW,
              paddingLeft: 8,
              borderLeft: '2px solid rgba(230,237,243,0.3)',
              fontFamily: fonts.body,
              fontWeight: 500,
              fontSize: 24,
              color: colors.label,
              ...enter(f, BEAT.dots - 6, {distance: 0}),
            }}
          >
            {y.label}
          </div>
        ))}
        {pastFixes.map((d, i) => {
          const drop = progress(f, BEAT.dots + i * 1.1, DUR.base);
          if (drop <= 0) return null;
          const {x, y} = dotPos[i];
          const isMatch = d.precedent >= 0;
          const dim = isMatch ? 1 : 1 - 0.8 * match;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - TL.dot / 2,
                top: y - TL.dot / 2 - (1 - drop) * 50,
                width: TL.dot,
                height: TL.dot,
                borderRadius: '50%',
                background: dotColour(d.outcome),
                boxShadow: isMatch && match > 0
                  ? `0 0 0 ${4 * match}px ${colors.bg}, 0 0 0 ${8 * match}px ${colors.amber}, ${glow(d.outcome, 1.3)}`
                  : glow(d.outcome),
                opacity: drop * dim,
                transform: `scale(${1 + 0.3 * (isMatch ? match : 0)})`,
              }}
            />
          );
        })}
        {/* Legend */}
        <div style={{position: 'absolute', top: TL.baseline + 70, left: SIDE, right: SIDE, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...enter(f, BEAT.legend)}}>
          <div style={{display: 'flex', gap: 12}}>
            {how.legend.map((l) => (
              <Chip key={l.text} text={l.text} dot={l.dot as Dot} size={24} />
            ))}
          </div>
          <div style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.label}}>{how.markedNote}</div>
        </div>
      </div>

      {/* 3. Matches become rows with rolling numbers */}
      <div style={{position: 'absolute', top: ROWS.top - 56, left: SIDE, right: SIDE, textAlign: 'center', opacity: progress(f, BEAT.lift + 6, DUR.base)}}>
        <Eyebrow text={how.similarLabel} color={colors.label} style={{opacity: 0.9, fontSize: 24}} />
      </div>
      {how.precedents.map((p, i) => {
        const originIndex = pastFixes.findIndex((d) => d.precedent === i);
        if (originIndex < 0) return null; // precedent month outside the timeline
        const origin = dotPos[originIndex];
        const start = BEAT.lift + i * STAGGER * 2;
        const fly = progress(f, start, 18);
        const rowP = progress(f, start + 8, DUR.base);
        const rollStart = BEAT.roll + i * STAGGER * 3;
        const value = rolling(f, rollStart, [...p.trail, p.final]);
        const settled = f >= rollStart + 18 * p.trail.length;
        const fixed = p.outcome === 'green';
        const outcomeP = progress(f, rollStart + 18 * p.trail.length, DUR.fast);
        // The row dot drops onto the price line later.
        const drop = progress(f, BEAT.drop + i * STAGGER * 2, 20);
        const rowDot = {x: SIDE + ROWS.dotX, y: rowY(i)};
        const from = f < BEAT.drop ? origin : rowDot;
        const to = f < BEAT.drop ? rowDot : {x: priceX(p.final), y: LINE.y};
        let dx: number;
        let dy: number;
        if (f < BEAT.drop) {
          dx = from.x + (to.x - from.x) * fly;
          dy = from.y + (to.y - from.y) * fly;
        } else {
          // Down the empty dot column first, then along the line: never crosses row text.
          const down = Math.min(1, drop / 0.5);
          const across = Math.max(0, (drop - 0.5) / 0.5);
          dx = from.x + (to.x - from.x) * across;
          dy = from.y + (to.y - from.y) * down;
        }
        if (f < BEAT.lift) return null;
        return (
          <div key={i}>
            <div
              style={{
                position: 'absolute',
                left: dx - 13,
                top: dy - 13,
                width: 26,
                height: 26,
                borderRadius: '50%',
                background: dotColour(p.outcome as Dot),
                boxShadow: glow(p.outcome as Dot, 1.2),
                zIndex: 5,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: rowY(i) - ROWS.h / 2,
                left: 0,
                right: 0,
                height: ROWS.h,
                opacity: rowP * (1 - progress(f, BEAT.drop - 6, DUR.base) * 0.55), // dim before dots drop through
              }}
            >
              <div style={{position: 'absolute', left: SIDE + ROWS.whenX, top: 20, fontFamily: fonts.body, fontWeight: 500, fontSize: 28, color: colors.label}}>
                {p.when}
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: SIDE + ROWS.numX,
                  top: 4,
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  fontSize: 56,
                  lineHeight: 1,
                  color: settled ? (fixed ? colors.text : colors.label) : colors.text,
                  ...tnum,
                }}
              >
                {value.toFixed(2)}
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: SIDE + ROWS.resultX,
                  top: 20,
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  fontSize: 28,
                  color: dotColour(p.outcome as Dot),
                  opacity: outcomeP,
                }}
              >
                {p.result}
              </div>
            </div>
          </div>
        );
      })}

      {/* Price line */}
      <PriceLine frame={f} />

      {/* Concept note */}
      <div style={{position: 'absolute', right: SIDE, bottom: SIDE, ...enter(f, BEAT.legend, {distance: 0})}}>
        <Eyebrow text={how.concept} />
      </div>
    </AbsoluteFill>
  );
};

const PriceLine: React.FC<{frame: number}> = ({frame}) => {
  const {how} = copy;
  const draw = progress(frame, BEAT.line, DUR.slow);
  if (draw <= 0) return null;
  const band = progress(frame, BEAT.band, DUR.slow);
  const showBand = band > 0.01;
  const marker = progress(frame, BEAT.marker, DUR.base);
  const live = Number(how.live.value);
  return (
    <>
      {/* Fixed range band */}
      {showBand && <div
        style={{
          position: 'absolute',
          left: priceX(how.band.from),
          width: (priceX(how.band.to) - priceX(how.band.from)) * band,
          top: LINE.y - 26,
          height: 52,
          borderRadius: 12,
          background: 'rgba(240,165,0,0.22)',
          boxShadow: '0 0 30px rgba(240,165,0,0.35)',
          border: '1px solid rgba(240,165,0,0.6)',
        }}
      />}
      {/* Axis */}
      <div
        style={{
          position: 'absolute',
          left: LINE.left,
          top: LINE.y - 1,
          width: (LINE.right - LINE.left) * draw,
          height: 2,
          background: 'rgba(230,237,243,0.35)',
        }}
      />
      {how.scale.ticks.map((t) => (
        <div
          key={t}
          style={{
            position: 'absolute',
            left: priceX(t) - 40,
            width: 80,
            top: LINE.y + 34,
            textAlign: 'center',
            fontFamily: fonts.body,
            fontWeight: 500,
            fontSize: 24,
            color: colors.label,
            opacity: draw,
            ...tnum,
          }}
        >
          {t.toFixed(2)}
        </div>
      ))}
      {/* Live counter marker */}
      <div
        style={{
          position: 'absolute',
          left: priceX(live) - 2,
          top: LINE.y - 70 - (1 - marker) * 60,
          width: 4,
          height: 96,
          borderRadius: 2,
          background: colors.amber,
          boxShadow: '0 0 16px rgba(240,165,0,0.8)',
          opacity: marker,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: priceX(live) - 60,
          width: 120,
          top: LINE.y - 116 - (1 - marker) * 60,
          textAlign: 'center',
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: 30,
          color: colors.amber,
          opacity: marker,
          ...tnum,
        }}
      >
        {how.live.value}
      </div>
      {/* Summary */}
      <div
        style={{
          position: 'absolute',
          top: LINE.y + 96,
          left: SIDE,
          right: SIDE,
          textAlign: 'center',
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: 40,
          color: colors.text,
          ...tnum,
          ...enter(frame, BEAT.summary),
        }}
      >
        <Accented text={how.summary} />
      </div>
    </>
  );
};

