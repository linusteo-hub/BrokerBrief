import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, glass, video} from '../theme';
import {DUR, STAGGER, blurInOut, enter, progress} from '../components/anim';
import {Chip, GlassCard, StatusPill} from '../components/Glass';
import {NotificationBanner} from '../components/Messages';
import {Eyebrow, Headline} from '../components/Text';

// Scene 3: a concept screen, in the brand style, inside a "Your servers" frame.
// Phase A: messages drop in and become the list of live fixes.
// Phase B: the list gives way to one fix in detail: stage, counters, and every
// term with its source.

const BEAT = {
  eyebrow: 2,
  frame: 6,
  window: 12,
  nav: 22,
  messages: 30, // three banners drop into the window
  cards: 44, // they become fix cards
  stages: 70, // stage trackers fill
  detail: 165, // list swaps to the detail view
  caption1: 84,
  caption2: 262,
};

const FRAME_TOP = 286;
const WIN = {top: 314, left: 74, right: 74, bottom: video.safe};
const WIN_W = 1080 - WIN.left - WIN.right;
const PAD = 28;

const tnum: React.CSSProperties = {fontFeatureSettings: '"tnum"'};

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const frameP = progress(f, BEAT.frame, DUR.slow);
  const listOut = progress(f, BEAT.detail, DUR.base);

  return (
    <AbsoluteFill>
      {/* Upper third: eyebrow, then the two captions */}
      <div style={{position: 'absolute', top: video.safe, left: video.safe, right: video.safe, height: 210}}>
        <div style={enter(f, BEAT.eyebrow, {distance: 12})}>
          <Eyebrow text={how.eyebrow} color={colors.amber} />
        </div>
        <div style={{position: 'absolute', top: 54, ...blurInOut(f, BEAT.caption1, BEAT.caption2 - 10)}}>
          <Headline text={how.caption1} size={62} />
        </div>
        <div style={{position: 'absolute', top: 54, ...blurInOut(f, BEAT.caption2)}}>
          <Headline text={how.caption2} size={62} />
        </div>
      </div>

      {/* "Your servers" frame: faint dashed boundary everything stays inside */}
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
        <div style={{position: 'relative', height: `calc(100% - 96px)`}}>
          {/* Phase A: list */}
          <div style={{position: 'absolute', inset: 0, bottom: 56, overflow: 'hidden', padding: PAD, maskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)', opacity: 1 - listOut, transform: `translateX(${-listOut * 80}px)`}}>
            <ListView frame={f} />
          </div>
          {/* Phase B: detail */}
          <div style={{position: 'absolute', inset: 0, padding: PAD, opacity: listOut, transform: `translateX(${(1 - listOut) * 80}px)`}}>
            <DetailView frame={f} />
          </div>
          <div
            style={{
              position: 'absolute',
              right: PAD,
              bottom: 16,
              ...enter(f, BEAT.nav + 10, {distance: 0}),
            }}
          >
            <Eyebrow text={how.app.concept} />
          </div>
        </div>
      </GlassCard>

      {/* Incoming messages drop into the window and turn into fix cards */}
      {how.fixes.map((_, i) => {
        const start = BEAT.messages + i * 5;
        const drop = progress(f, start, DUR.base);
        const melt = progress(f, BEAT.cards + i * STAGGER * 2, DUR.fast);
        if (drop <= 0 || melt >= 1) return null;
        const targetTop = WIN.top + 96 + PAD + 80 + i * 266;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 60,
              top: -140 + (targetTop + 140) * drop,
              opacity: drop * (1 - melt),
              transform: `scale(${0.82 - melt * 0.1})`,
              transformOrigin: 'center top',
              zIndex: 50,
            }}
          >
            <NotificationBanner from={how.incoming[i].from} text={how.incoming[i].text} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const NavBar: React.FC<{frame: number}> = ({frame}) => {
  const {app} = copy.how;
  return (
    <div
      style={{
        height: 96,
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
            background: i === 0 ? 'rgba(230,237,243,0.08)' : 'transparent',
            fontFamily: fonts.body,
            fontWeight: 500,
            fontSize: 25,
            color: i === 0 ? colors.text : colors.muted,
            whiteSpace: 'nowrap',
          }}
        >
          {tab}
        </div>
      ))}
      <Chip text={app.ai} dot="green" size={24} style={{marginLeft: 'auto'}} />
    </div>
  );
};

const ListView: React.FC<{frame: number}> = ({frame}) => {
  const {app, fixes} = copy.how;
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, ...enter(frame, BEAT.nav + 4)}}>
        <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 44, color: colors.text}}>{app.title}</div>
        <Chip text={app.live} dot="green" size={24} />
      </div>
      <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16}}>
        {fixes.map((fx, i) => (
          <GlassCard
            key={fx.cargo}
            frame={frame}
            start={BEAT.cards + i * STAGGER * 2}
            highlight={i === 0}
            style={{padding: '20px 24px', background: i === 0 ? 'rgba(240,165,0,0.06)' : 'rgba(30,46,70,0.55)'}}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 32, color: colors.text, ...tnum}}>{fx.cargo}</div>
              <StatusPill text={fx.status} />
            </div>
            <div style={{marginTop: 6, fontFamily: fonts.body, fontSize: 24, color: colors.muted, ...tnum}}>{fx.parties}</div>
            <div style={{marginTop: 2, fontFamily: fonts.body, fontSize: 24, color: colors.text, ...tnum}}>{fx.route}</div>
            <StageTracker
              current={fx.stage}
              fill={progress(frame, BEAT.stages + i * STAGGER * 2, 24)}
              width={WIN_W - 2 * PAD - 48}
            />
            <div style={{marginTop: 2, fontFamily: fonts.body, fontSize: 24, color: colors.muted, ...tnum}}>
              <span style={{color: colors.amber}}>→</span> {fx.next}
            </div>
          </GlassCard>
        ))}
      </div>
    </>
  );
};

const StageTracker: React.FC<{current: number; fill: number; width: number}> = ({current, fill, width}) => {
  const {stages} = copy.how;
  const step = width / stages.length;
  const reached = fill * current; // animates the line up to the current stage
  return (
    <div style={{position: 'relative', width, height: 70, marginTop: 10}}>
      <div style={{position: 'absolute', top: 14, left: step / 2, right: step / 2, height: 3, background: 'rgba(230,237,243,0.12)'}} />
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: step / 2,
          width: step * reached,
          height: 3,
          background: colors.blue,
        }}
      />
      {stages.map((s, i) => {
        const done = i < reached + 0.01;
        const isCurrent = i === current && fill > 0.98;
        return (
          <div key={s} style={{position: 'absolute', left: i * step, width: step, top: 0, textAlign: 'center'}}>
            <div
              style={{
                margin: '0 auto',
                width: isCurrent ? 26 : 16,
                height: isCurrent ? 26 : 16,
                marginTop: isCurrent ? 2 : 7,
                borderRadius: '50%',
                background: isCurrent ? colors.bg : done ? colors.blue : 'rgba(230,237,243,0.18)',
                border: isCurrent ? `4px solid ${colors.amber}` : 'none',
                boxShadow: isCurrent ? `0 0 14px ${colors.amber}` : 'none',
              }}
            />
            <div
              style={{
                marginTop: isCurrent ? 8 : 10,
                fontFamily: fonts.body,
                fontWeight: isCurrent ? 600 : 500,
                fontSize: 22,
                color: isCurrent ? colors.text : colors.muted,
              }}
            >
              {s}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const DetailView: React.FC<{frame: number}> = ({frame}) => {
  const {how} = copy;
  const fx = how.fixes[0];
  const b = BEAT.detail;
  return (
    <>
      <div style={enter(frame, b + 4)}>
        <Eyebrow text={`Live negotiation · ${how.vessel}`} />
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8}}>
          <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 42, color: colors.text, ...tnum}}>{fx.cargo}</div>
          <StatusPill text={fx.status} />
        </div>
        <div style={{marginTop: 4, fontFamily: fonts.body, fontSize: 24, color: colors.muted}}>{fx.parties}</div>
        <StageTracker current={fx.stage} fill={1} width={WIN_W - 2 * PAD} />
      </div>

      {/* Counter trail */}
      <div style={{marginTop: 18, ...enter(frame, b + 14)}}>
        <Eyebrow text={how.countersLabel} />
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10}}>
          {how.counters.map((c, i) => {
            const last = i === how.counters.length - 1;
            const p = progress(frame, b + 22 + i * 8, DUR.base);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: p}}>
                {i > 0 && <div style={{fontFamily: fonts.body, fontSize: 26, color: colors.muted}}>→</div>}
                <Chip
                  text={`${c.who} · ${c.value}`}
                  dot={last ? 'blue' : 'none'}
                  size={25}
                  style={{...tnum, border: last ? `1px solid rgba(240,165,0,0.6)` : undefined}}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Terms with sources */}
      <div style={{marginTop: 30, ...enter(frame, b + 24)}}>
        <Eyebrow text={how.termsLabel} />
        <div style={{marginTop: 6}}>
          {how.terms.map((t, i) => {
            const start = b + 34 + i * STAGGER * 3;
            const row = progress(frame, start, DUR.base);
            const src = progress(frame, start + 6, DUR.fast);
            return (
              <div
                key={t.label}
                style={{
                  height: 76,
                  display: 'flex',
                  alignItems: 'center',
                  borderTop: `1px solid ${glass.border}`,
                  opacity: row,
                  transform: `translateY(${(1 - row) * 14}px)`,
                }}
              >
                <div style={{width: 160, fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.muted}}>
                  {t.label}
                </div>
                <div style={{flex: 1, fontFamily: fonts.body, fontWeight: 500, fontSize: 31, color: colors.text, whiteSpace: 'nowrap', ...tnum}}>
                  {t.value}
                </div>
                <div style={{opacity: src, transform: `scale(${0.85 + 0.15 * src})`}}>
                  <Chip text={t.source} dot="blue" size={23} style={tnum} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

