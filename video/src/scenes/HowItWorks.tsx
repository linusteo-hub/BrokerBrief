import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, video} from '../theme';
import {DUR, blurInOut, ease, enter, progress} from '../components/anim';
import {Dot} from '../components/Glass';
import {Eyebrow, Headline} from '../components/Text';

// Scene 3, kept to one idea per beat; colour and motion carry the meaning.
// 1. History: past fixes build up as glowing dots along a line.
// 2. Match: today's counter appears; four similar fixes light up.
// 3. Landing: the line becomes a price line. The four dots slide to where each
//    deal ended, their figures rolling as they go; the fixed range glows; and
//    today's counter drops into it.

const BEAT = {
  eyebrow: 2,
  legend: 16,
  dots: 26, // first dot lands; the rest follow ~1 frame apart
  live: 92,
  match: 110,
  lift: 150, // other dots fade; the line becomes a price line
  slide: 156, // matched dots slide to their prices (staggered)
  band: 236,
  drop: 254, // today's counter drops into the band
  caption1: 30,
  caption2: 172,
  caption3: 286,
};

const SIDE = video.safe;
const W = 1080 - 2 * SIDE;
const LINE_Y = 840; // the timeline baseline, which becomes the price line
const DOT = 30;
const STEP = 36;
const LIVE_TOP = 360;
const PRICE = {left: 120, right: 960};

const tnum: React.CSSProperties = {fontFeatureSettings: '"tnum"'};
const dotColour = (d: Dot) => (d === 'none' ? 'transparent' : colors[d]);
const glow = (d: Dot, s = 1) =>
  d === 'none' ? 'none' : `0 0 ${10 * s}px ${2 * s}px ${colors[d]}, 0 0 ${28 * s}px ${colors[d]}99`;

// ---- Past fixes: a fixed set, the same every render -----------------------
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
    return {x: SIDE + (d.month + 0.5) * colW, y: LINE_Y - DOT / 2 - 8 - k * STEP};
  });
})();

const priceX = (v: number) => {
  const {min, max} = copy.how.scale;
  return PRICE.left + ((v - min) / (max - min)) * (PRICE.right - PRICE.left);
};

// The figure shown above a sliding dot: rolls through its trail to the final.
const rolling = (t: number, path: number[]) => {
  const steps = path.length - 1;
  const pos = Math.min(steps, Math.max(0, t * steps));
  const s = Math.min(steps - 1, Math.floor(pos));
  return path[s] + (path[s + 1] - path[s]) * ease(pos - s);
};

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const match = progress(f, BEAT.match, DUR.base);
  const lift = progress(f, BEAT.lift, DUR.base);
  const band = progress(f, BEAT.band, DUR.slow);
  const drop = progress(f, BEAT.drop, 22);

  // Today's counter: big at the top, then shrinks and drops onto the line.
  const liveX = 540 + (priceX(how.live.value) - 540) * drop;
  const liveStartY = LIVE_TOP + 110; // centre of the big number, below its label
  const liveY = liveStartY + (LINE_Y + 62 - liveStartY) * drop;
  const liveSize = 120 - (120 - 40) * drop;

  return (
    <AbsoluteFill>
      {/* Upper third: eyebrow, then captions in turn */}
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
            <Headline text={String(text)} size={64} />
          </div>
        ))}
      </div>

      {/* The line: timeline first, price line after the lift */}
      <div style={{position: 'absolute', left: SIDE, right: SIDE, top: LINE_Y - 1, height: 2, background: 'rgba(230,237,243,0.25)', ...enter(f, BEAT.dots - 6, {distance: 0})}} />

      {/* Glowing band where similar fixes closed */}
      {band > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: priceX(how.band.from),
            width: (priceX(how.band.to) - priceX(how.band.from)) * band,
            top: LINE_Y - 30,
            height: 60,
            borderRadius: 14,
            background: 'rgba(240,165,0,0.2)',
            border: '1px solid rgba(240,165,0,0.6)',
            boxShadow: '0 0 40px rgba(240,165,0,0.4)',
          }}
        />
      )}

      {/* Dots: history, then the four matches slide to their prices */}
      {pastFixes.map((d, i) => {
        const appear = progress(f, BEAT.dots + i * 1.1, DUR.base);
        if (appear <= 0) return null;
        const {x, y} = dotPos[i];
        if (d.precedent < 0) {
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - DOT / 2,
                top: y - DOT / 2 - (1 - appear) * 50,
                width: DOT,
                height: DOT,
                borderRadius: '50%',
                background: dotColour(d.outcome),
                boxShadow: glow(d.outcome),
                opacity: appear * (1 - 0.8 * match) * (1 - lift),
              }}
            />
          );
        }
        const p = how.precedents[d.precedent];
        const slide = progress(f, BEAT.slide + d.precedent * 14, 30); // one at a time, so figures never cross
        const tx = x + (priceX(p.final) - x) * slide;
        // Arc upward while sliding, so a moving dot passes above dots already landed.
        const ty = y + (LINE_Y - y) * slide - Math.sin(Math.PI * slide) * 130;
        const inBand = p.final >= how.band.from && p.final <= how.band.to;
        const settleDim = inBand ? 1 : 1 - 0.35 * band;
        return (
          <div key={i}>
            <div
              style={{
                position: 'absolute',
                left: tx - DOT / 2,
                top: ty - DOT / 2 - (1 - appear) * 50,
                width: DOT,
                height: DOT,
                borderRadius: '50%',
                background: dotColour(d.outcome),
                boxShadow:
                  match > 0 && slide < 1
                    ? `0 0 0 ${4 * match}px ${colors.bg}, 0 0 0 ${8 * match}px ${colors.amber}, ${glow(d.outcome, 1.3)}`
                    : glow(d.outcome, 1.3),
                transform: `scale(${1 + 0.3 * match * (1 - slide)})`,
                opacity: appear * settleDim,
                zIndex: 5,
              }}
            />
            {slide > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: tx - 60,
                  width: 120,
                  top: ty - 70,
                  textAlign: 'center',
                  fontFamily: fonts.body,
                  fontWeight: 600,
                  fontSize: 34,
                  color: inBand ? colors.text : colors.label,
                  opacity: Math.min(1, slide * 3) * settleDim,
                  ...tnum,
                }}
              >
                {rolling(slide, [...p.trail, p.final]).toFixed(2)}
              </div>
            )}
          </div>
        );
      })}

      {/* Legend: one line, history beats only */}
      <div
        style={{
          position: 'absolute',
          top: LINE_Y + 46,
          left: SIDE,
          right: SIDE,
          display: 'flex',
          justifyContent: 'center',
          gap: 34,
          opacity: progress(f, BEAT.legend, DUR.base) * (1 - lift),
        }}
      >
        {how.legend.map((l) => (
          <div key={l.text} style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: fonts.body, fontWeight: 500, fontSize: 28, color: colors.label}}>
            <span style={{width: 14, height: 14, borderRadius: '50%', background: dotColour(l.dot as Dot), boxShadow: glow(l.dot as Dot, 0.6)}} />
            {l.text}
          </div>
        ))}
      </div>

      {/* Today's counter */}
      <div style={{position: 'absolute', top: LIVE_TOP, left: SIDE, right: SIDE, textAlign: 'center', opacity: progress(f, BEAT.live, DUR.base) * (1 - drop)}}>
        <Eyebrow text={how.live.label} color={colors.label} style={{opacity: 0.9, fontSize: 26}} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: liveX - 200,
          width: 400,
          top: liveY - liveSize / 2,
          textAlign: 'center',
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: liveSize,
          lineHeight: 1,
          color: colors.amber,
          textShadow: '0 0 40px rgba(240,165,0,0.4)',
          ...enter(f, BEAT.live, {distance: 20}),
          ...tnum,
        }}
      >
        {how.live.value.toFixed(2)}
      </div>
      {/* Labels on the visual: the band, and today's figure */}
      <div
        style={{
          position: 'absolute',
          left: (priceX(how.band.from) + priceX(how.band.to)) / 2 - 300,
          width: 600,
          top: LINE_Y - 128,
          textAlign: 'center',
          opacity: progress(f, BEAT.band + 6, DUR.base),
        }}
      >
        <Eyebrow text={how.bandLabel} color={colors.amber} style={{opacity: 1, fontSize: 25}} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: priceX(how.live.value) - 100,
          width: 200,
          top: LINE_Y + 92,
          textAlign: 'center',
          opacity: progress(f, BEAT.drop + 16, DUR.base),
        }}
      >
        <Eyebrow text={how.todayLabel} color={colors.amber} style={{opacity: 0.9, fontSize: 24}} />
      </div>

      {/* Marker where today's counter lands */}
      {drop > 0.6 && (
        <div
          style={{
            position: 'absolute',
            left: priceX(how.live.value) - 2,
            top: LINE_Y - 30,
            width: 4,
            height: 60,
            borderRadius: 2,
            background: colors.amber,
            boxShadow: '0 0 14px rgba(240,165,0,0.9)',
            opacity: (drop - 0.6) / 0.4,
          }}
        />
      )}

      {/* Concept note */}
      <div style={{position: 'absolute', right: SIDE, bottom: SIDE, ...enter(f, BEAT.legend, {distance: 0})}}>
        <Eyebrow text={how.concept} />
      </div>
    </AbsoluteFill>
  );
};
