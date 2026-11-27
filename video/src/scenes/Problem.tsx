import {AbsoluteFill, Html5Audio as Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, glass, video} from '../theme';
import {DUR, blurInOut, progress} from '../components/anim';
import {Chip, GlassCard} from '../components/Glass';
import {ChatBubble, EmailCard, MemoryCloud} from '../components/Messages';
import {Eyebrow, Headline} from '../components/Text';
import {SOUND_ON, sfx, volume} from '../sound';

// Scene 2: chats, emails and memory scramble around; conflicting versions of
// the same term crash into each other.

const CAPTION_SWAP = 96;
const CLASH_AT = [40, 80, 120]; // frame each pair collides
const CLASH_TOP = [360, 600, 840];
const CARD_W = 440;
const MEET_OVERLAP = 44;

// Rough widths so each fragment's wandering path stays inside the safe area.
const estWidth = (kind: string, text: string) => text.length * 17 + (kind === 'chat' ? 64 : 110);

export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const {problem} = copy;
  // Things speed up as the scene goes on: the overwhelm builds.
  const phase = t * (1 + t * 0.22);
  const scrambleDim = interpolate(f, [CLASH_AT[0] - 10, CLASH_AT[0] + 20], [0.95, 0.62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      {SOUND_ON &&
        CLASH_AT.map((at) => (
          <Sequence key={`buzz${at}`} from={at} durationInFrames={16}>
            <Audio src={staticFile(sfx.buzzer)} volume={volume.buzzer} />
          </Sequence>
        ))}
      {/* Scrambling fragments */}
      {[...problem.scramble, ...problem.scramble].map((m, i) => {
        const w = estWidth(m.kind, m.text);
        const ax = (960 - w) / 2;
        const cx = 540 + ax * Math.sin(phase * (0.9 + (i % 4) * 0.23) + i * 1.9);
        const cy = 820 + 420 * Math.cos(phase * (0.7 + (i % 3) * 0.29) + i * 2.6);
        const rot = Math.sin(phase * 1.3 + i) * 7;
        const appear = progress(f, i * 1.6, DUR.base);
        const style: React.CSSProperties = {
          position: 'absolute',
          left: cx - w / 2,
          top: cy - 40,
          opacity: appear * scrambleDim,
          transform: `rotate(${rot}deg) scale(${0.8 + 0.2 * appear})`,
        };
        if (m.kind === 'chat') return <ChatBubble key={i} text={m.text} side={i % 2 ? 'right' : 'left'} style={style} />;
        if (m.kind === 'email') return <EmailCard key={i} text={m.text} style={style} />;
        return <MemoryCloud key={i} text={m.text} style={style} />;
      })}

      {/* Clashing versions */}
      {problem.clashes.map((c, k) => (
        <Clash key={c.label} frame={f} at={CLASH_AT[k]} top={CLASH_TOP[k]} clash={c} conflict={problem.conflict} />
      ))}

      {/* Caption plate, upper third */}
      <div
        style={{
          position: 'absolute',
          left: video.safe,
          right: video.safe,
          top: 90,
          height: 210,
          borderRadius: 30,
          background: 'rgba(8, 13, 20, 0.88)',
          backdropFilter: glass.blur,
          border: `1px solid ${glass.border}`,
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          zIndex: 1000,
        }}
      >
        <div style={{position: 'absolute', inset: '0 44px', display: 'flex', alignItems: 'center', ...blurInOut(f, 2, CAPTION_SWAP - 10)}}>
          <Headline text={problem.line1} size={70} />
        </div>
        <div style={{position: 'absolute', inset: '0 44px', display: 'flex', alignItems: 'center', ...blurInOut(f, CAPTION_SWAP)}}>
          <Headline text={problem.line2} size={70} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

type ClashData = (typeof copy.problem.clashes)[number];

const Clash: React.FC<{frame: number; at: number; top: number; clash: ClashData; conflict: string}> = ({
  frame,
  at,
  top,
  clash,
  conflict,
}) => {
  const travel = 16; // frames to fly in
  const p = progress(frame, at - travel, travel);
  if (p <= 0) return null;
  // Rest positions: the two cards overlap slightly at the centre seam.
  const leftRest = 540 - CARD_W + MEET_OVERLAP / 2;
  const rightRest = 540 - MEET_OVERLAP / 2;
  // Impact shake: decays over ~10 frames after contact.
  const since = frame - at;
  const shake = since >= 0 && since < 12 ? Math.sin(since * 2.4) * 10 * (1 - since / 12) : 0;
  const leftX = -CARD_W + (leftRest + CARD_W) * p - shake;
  const rightX = 1080 + (rightRest - 1080) * p + shake;
  const hit = progress(frame, at, 6);
  const chipP = progress(frame, at + 2, DUR.fast);

  const card = (v: {value: string; src: string}, _side: 'a' | 'b') => (
    <GlassCard
      frame={frame}
      start={at - travel}
      strong
      style={{
        width: CARD_W,
        padding: '22px 26px',
        border: `1.5px solid ${hit > 0 ? `rgba(255,107,107,${0.25 + 0.6 * hit})` : glass.border}`,
      }}
    >
      <Eyebrow text={clash.label} />
      <div
        style={{
          marginTop: 6,
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: 38,
          fontFeatureSettings: '"tnum"',
          color: colors.text,
          whiteSpace: 'nowrap',
        }}
      >
        {v.value}
      </div>
      <Chip text={v.src} dot="blue" size={24} style={{marginTop: 12}} />
    </GlassCard>
  );

  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, zIndex: 500 + at}}>
      <div style={{position: 'absolute', left: leftX, transform: `rotate(${-2.5 * hit}deg)`}}>{card(clash.a, 'a')}</div>
      <div style={{position: 'absolute', left: rightX, transform: `rotate(${2.5 * hit}deg)`}}>{card(clash.b, 'b')}</div>
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: -26,
          transform: `translateX(-50%) scale(${0.8 + 0.2 * chipP})`,
          opacity: chipP,
        }}
      >
        <Chip text={conflict} dot="red" size={26} style={{border: `1px solid rgba(255,107,107,0.6)`}} />
      </div>
    </div>
  );
};
