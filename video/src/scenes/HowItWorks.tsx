import {AbsoluteFill, Html5Audio as Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, glass, video} from '../theme';
import {DUR, STAGGER, blurInOut, enter, progress} from '../components/anim';
import {Chip, GlassCard, SegmentedStage, StatusPill} from '../components/Glass';
import {NotificationBanner} from '../components/Messages';
import {Eyebrow, Headline} from '../components/Text';
import {SOUND_ON, dingRate, sfx, volume} from '../sound';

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
const PAD = 28;

const tnum: React.CSSProperties = {fontFeatureSettings: '"tnum"'};
const CARD_H = 224; // list card height
const LIST_TOP = 64 + 16; // title row + gap

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const frameP = progress(f, BEAT.frame, DUR.slow);
  const listOut = progress(f, BEAT.detail, DUR.base);

  return (
    <AbsoluteFill>
      {/* Quiet dings as the three messages land in the window */}
      {SOUND_ON &&
        how.fixes.map((_, i) => (
          <Sequence key={`ding${i}`} from={BEAT.messages + i * 5 + 8} durationInFrames={24}>
            <Audio src={staticFile(sfx.ding)} playbackRate={dingRate(i + 2)} volume={volume.dingQuiet} />
          </Sequence>
        ))}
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
          <div style={{position: 'absolute', inset: 0, bottom: 56, overflow: 'hidden', padding: PAD, opacity: 1 - listOut, transform: `translateX(${-listOut * 80}px)`}}>
            <ListView frame={f} />
          </div>
          {/* Phase B: detail */}
          <div style={{position: 'absolute', inset: 0, bottom: 56, padding: `${PAD}px ${PAD}px 0`, opacity: listOut, transform: `translateX(${(1 - listOut) * 80}px)`}}>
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
        const targetTop = WIN.top + 96 + PAD + LIST_TOP + i * (CARD_H + 16);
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

// Big figure with a smaller unit beside it.
const Figure: React.FC<{value: string; unit?: string; size?: number; color?: string}> = ({
  value,
  unit,
  size = 52,
  color = colors.text,
}) => (
  <div style={{display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap'}}>
    <span style={{fontFamily: fonts.body, fontWeight: 600, fontSize: size, lineHeight: 1.05, color, letterSpacing: '-0.01em', ...tnum}}>
      {value}
    </span>
    {unit && <span style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.label}}>{unit}</span>}
  </div>
);

// Eyebrow tuned for glass: brighter and a touch larger than the default.
const TileLabel: React.FC<{text: string}> = ({text}) => (
  <Eyebrow text={text} color={colors.label} style={{opacity: 0.85, fontSize: 25}} />
);

const ListView: React.FC<{frame: number}> = ({frame}) => {
  const {app, fixes, stages} = copy.how;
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
            sheen
            glow={i === 0 ? 'amber' : 'soft'}
            style={{
              height: CARD_H,
              padding: '22px 26px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: i === 0 ? 'rgba(240,165,0,0.07)' : 'rgba(34,52,78,0.55)',
            }}
          >
            <div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 34, color: colors.text, ...tnum}}>{fx.cargo}</div>
                <StatusPill text={fx.status} />
              </div>
              <div style={{marginTop: 4, fontFamily: fonts.body, fontWeight: 500, fontSize: 26, color: colors.label, ...tnum}}>
                {fx.route}
              </div>
            </div>
            <SegmentedStage stages={stages} current={fx.stage} fill={progress(frame, BEAT.stages + i * STAGGER * 2, 24)} compact />
            <div>
              <Chip text={`→ ${fx.next}`} dot="none" size={23} style={tnum} />
            </div>
          </GlassCard>
        ))}
      </div>
    </>
  );
};

const DetailView: React.FC<{frame: number}> = ({frame}) => {
  const {how} = copy;
  const fx = how.fixes[0];
  const b = BEAT.detail;
  const last = how.counters.length - 1;
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', gap: 16}}>
      {/* Header: vessel, cargo and parties on one line, status, stage */}
      <GlassCard frame={frame} start={b + 2} sheen glow="soft" style={{padding: '20px 26px', flexShrink: 0}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 40, color: colors.text}}>{how.vessel}</div>
          <StatusPill text={fx.status} />
        </div>
        <div style={{marginTop: 2, fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.label, ...tnum}}>
          {fx.cargo} · {fx.parties}
        </div>
        <div style={{marginTop: 14}}>
          <SegmentedStage stages={how.stages} current={fx.stage} fill={progress(frame, b + 10, 22)} />
        </div>
      </GlassCard>

      {/* Freight counters: three big figures, the latest in amber */}
      <GlassCard frame={frame} start={b + 2 + STAGGER * 2} sheen highlight style={{padding: '18px 26px 20px', flexShrink: 0, background: 'rgba(240,165,0,0.07)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <TileLabel text={`${how.countersLabel} · ${how.freightUnit}`} />
          <Chip text={how.freightSource} dot="blue" size={22} style={tnum} />
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 12}}>
          {how.counters.map((c, i) => {
            const p = progress(frame, b + 16 + i * 7, DUR.base);
            const isLast = i === last;
            return (
              <div key={i} style={{display: 'flex', alignItems: 'flex-end', gap: 22, opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
                {i > 0 && <div style={{fontFamily: fonts.body, fontSize: 34, color: colors.muted, paddingBottom: 44}}>→</div>}
                <div>
                  <Figure value={c.value} size={isLast ? 62 : 48} color={isLast ? colors.amber : 'rgba(230,237,243,0.78)'} />
                  <div style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: isLast ? colors.text : colors.label}}>
                    {c.who}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Term tiles, 2 × 2, each with its source */}
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 16, minHeight: 0}}>
        {how.terms.map((t, i) => (
          <GlassCard
            key={t.label}
            frame={frame}
            start={b + 22 + i * STAGGER * 2}
            sheen
            glow="soft"
            style={{padding: '18px 24px', display: 'flex', flexDirection: 'column', minHeight: 0}}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
              <TileLabel text={t.label} />
              <Chip text={t.source} dot="blue" size={20} style={tnum} />
            </div>
            <div style={{marginTop: 'auto'}}>
              <Figure value={t.value} unit={t.unit} />
              <div style={{height: 30, fontFamily: fonts.body, fontWeight: 500, fontSize: 25, color: colors.label}}>{t.detail}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
