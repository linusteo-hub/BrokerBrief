import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, radius, type, video} from '../theme';
import {enter, progress, typeOn} from '../components/anim';
import {BubbleIcon, EnvelopeIcon} from '../components/Messages';
import {Headline, Label} from '../components/Text';

// Scene beats, in frames from the start of this scene.
const BEAT = {
  kicker: 4,
  box: 20,
  messages: 40, // messages slide into the box
  node: 90, // private AI node lights up
  rows: 120, // first term row starts typing
  rowGap: 16, // frames between rows
  caption1: 245,
  caption2: 300,
};

// Layout (px, absolute on the 1080×1350 canvas)
const BOX = {top: 230, bottom: video.safe, side: video.safe};
const MSG_Y = 300;
const NODE_Y = 445; // centre
const CARD_TOP = 540;
const ROW_H = 88;

export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const {how} = copy;
  const boxP = progress(f, BEAT.box, 24);
  const nodeP = progress(f, BEAT.node, 20);
  const pulse = interpolate(f, [BEAT.node + 10, BEAT.node + 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Which message is "being read" right now: the source of the row currently typing.
  const typingRow = Math.floor((f - BEAT.rows) / BEAT.rowGap);
  const activeSource =
    typingRow >= 0 && typingRow < how.terms.length ? how.terms[typingRow].source : -1;

  // Top area: kicker first, then the two captions in the same slot.
  const kickerOut = BEAT.caption1 - 14;

  return (
    <AbsoluteFill>
      {/* Top slot */}
      <div style={{position: 'absolute', top: video.safe, left: video.safe, right: video.safe, height: 150}}>
        <div style={{position: 'absolute', top: 30, ...enter(f, BEAT.kicker, {exitAt: kickerOut})}}>
          <Label text={how.kicker} color={colors.amber} style={{fontSize: 34}} />
          <div style={{marginTop: 14, width: 90, height: 4, background: colors.amber, borderRadius: 2}} />
        </div>
        <div style={{position: 'absolute', top: 0, ...enter(f, BEAT.caption1, {exitAt: BEAT.caption2 - 14})}}>
          <Headline text={how.caption1} size={58} />
        </div>
        <div style={{position: 'absolute', top: 0, ...enter(f, BEAT.caption2)}}>
          <Headline text={how.caption2} size={58} />
        </div>
      </div>

      {/* "Your servers" box: dashed boundary that everything stays inside */}
      <div
        style={{
          position: 'absolute',
          top: BOX.top,
          bottom: BOX.bottom,
          left: BOX.side,
          right: BOX.side,
          border: `3px dashed ${colors.amberDim}`,
          borderRadius: 30,
          background: 'rgba(240,165,0,0.025)',
          opacity: boxP,
          transform: `scale(${0.97 + 0.03 * boxP})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -22,
            left: 34,
            padding: '4px 16px',
            background: colors.bg,
            fontFamily: fonts.headline,
            fontWeight: 700,
            fontSize: 34,
            color: colors.amber,
          }}
        >
          {how.box}
        </div>
      </div>

      {/* Incoming messages: slide in from outside the box (left edge of the canvas) */}
      {how.messages.map((m, i) => {
        const p = progress(f, BEAT.messages + i * 9, 30);
        const x = 110 + i * 300;
        const active = activeSource === i;
        const Icon = m.kind === 'email' ? EnvelopeIcon : BubbleIcon;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: MSG_Y,
              left: x,
              width: 260,
              height: 74,
              opacity: p,
              transform: `translateX(${(1 - p) * -(x + 300)}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 20px',
              borderRadius: radius.chip,
              background: colors.surface,
              border: `2px solid ${active ? colors.blue : colors.border}`,
              boxShadow: active ? `0 0 0 6px rgba(88,166,255,0.18)` : 'none',
              fontFamily: fonts.mono,
              fontSize: type.monoSmall,
              color: active ? colors.text : colors.muted,
            }}
          >
            <Icon size={34} color={active ? colors.blue : colors.muted} />
            {m.label}
          </div>
        );
      })}

      {/* Connectors: messages → node → card */}
      <svg width={1080} height={1350} style={{position: 'absolute', inset: 0, opacity: nodeP}}>
        {how.messages.map((_, i) => {
          const x = 110 + i * 300 + 130;
          return (
            <path
              key={i}
              d={`M ${x} ${MSG_Y + 74} C ${x} ${NODE_Y - 20}, 540 ${MSG_Y + 90}, 540 ${NODE_Y - 44}`}
              stroke={activeSource === i ? colors.blue : colors.border}
              strokeWidth={2.5}
              fill="none"
            />
          );
        })}
        <line x1={540} y1={NODE_Y + 44} x2={540} y2={CARD_TOP} stroke={colors.border} strokeWidth={2.5} />
      </svg>

      {/* Private AI node */}
      <div
        style={{
          position: 'absolute',
          top: NODE_Y - 44,
          left: 540 - 44,
          width: 88,
          height: 88,
          borderRadius: 44,
          border: `4px solid ${colors.amber}`,
          background: colors.bg,
          opacity: nodeP,
          transform: `scale(${0.6 + 0.4 * nodeP})`,
          boxShadow: `0 0 0 ${pulse * 26}px rgba(240,165,0,${0.22 * (1 - pulse)})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{width: 26, height: 26, borderRadius: 13, background: colors.amber}} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: NODE_Y - 22,
          left: 540 + 66,
          fontFamily: fonts.headline,
          fontWeight: 500,
          fontSize: 36,
          color: colors.text,
          opacity: nodeP,
        }}
      >
        {how.node}
      </div>

      <TermsCard frame={f} activeRow={typingRow} />
    </AbsoluteFill>
  );
};

const TermsCard: React.FC<{frame: number; activeRow: number}> = ({frame, activeRow}) => {
  const {how} = copy;
  const p = progress(frame, BEAT.rows - 20, 22);
  return (
    <div
      style={{
        position: 'absolute',
        top: CARD_TOP,
        left: BOX.side + 26,
        right: BOX.side + 26,
        padding: '22px 30px 14px',
        borderRadius: radius.card,
        border: `2px dashed ${colors.border}`,
        background: 'rgba(27,45,71,0.55)',
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
        <Label text={how.cardTitle} color={colors.text} />
        <div
          style={{
            fontFamily: fonts.body,
            fontStyle: 'italic',
            fontSize: 22,
            color: colors.muted,
            border: `1.5px solid ${colors.border}`,
            borderRadius: 8,
            padding: '4px 12px',
          }}
        >
          {how.illustration}
        </div>
      </div>
      {how.terms.map((t, i) => {
        const start = BEAT.rows + i * BEAT.rowGap;
        const shown = frame >= start - 4;
        const src = how.messages[t.source].label;
        const tagP = progress(frame, start + 10, 10);
        return (
          <div
            key={t.label}
            style={{
              height: ROW_H,
              display: 'flex',
              alignItems: 'center',
              borderTop: `1px solid ${colors.border}`,
              opacity: shown ? 1 : 0,
            }}
          >
            <div
              style={{
                width: 196,
                fontFamily: fonts.body,
                fontWeight: 500,
                fontSize: 28,
                color: colors.muted,
              }}
            >
              {t.label}
            </div>
            <div style={{flex: 1, fontFamily: fonts.mono, fontSize: 30, color: colors.text, whiteSpace: 'nowrap'}}>
              {typeOn(t.value, frame, start, 1.6)}
            </div>
            <div
              style={{
                opacity: tagP,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: fonts.mono,
                fontSize: 22,
                color: colors.blue,
                border: `1.5px solid ${i === activeRow ? colors.blue : 'rgba(88,166,255,0.45)'}`,
                borderRadius: 8,
                padding: '4px 10px',
                whiteSpace: 'nowrap',
              }}
            >
              ↑ {src}
            </div>
          </div>
        );
      })}
    </div>
  );
};
