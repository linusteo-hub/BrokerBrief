import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts, radius, type, video} from '../theme';
import {enter, progress} from '../components/anim';
import {BubbleIcon, EnvelopeIcon, ThoughtIcon} from '../components/Messages';
import {Headline} from '../components/Text';

// Short fictional fragments under each column (kept under ~15 characters to fit).
const fragments = [
  ['cnt 14.10?', 'ok 14.25 fm', 'sub rcvrs'],
  ['RE: Kestrel', 'FW: recap v2', 'RE: RE: dem'],
  ['dem 12k?', 'laycan…?', 'which cp?'],
];
const icons = [BubbleIcon, EnvelopeIcon, ThoughtIcon];

const colW = (1080 - 2 * video.safe - 2 * 24) / 3;

export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const swap = 95; // frame where the second caption and the version cards take over
  const colsDim = interpolate(f, [swap - 10, swap + 10], [0.55, 0.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      {/* Three sources, side by side */}
      <div
        style={{
          position: 'absolute',
          top: 110,
          left: video.safe,
          right: video.safe,
          display: 'flex',
          gap: 24,
          opacity: colsDim,
        }}
      >
        {copy.problem.columns.map((name, c) => {
          const Icon = icons[c];
          const isMemory = c === 2;
          return (
            <div key={name} style={{width: colW, ...enter(f, 4 + c * 8)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26}}>
                <Icon size={40} color={colors.amber} />
                <div style={{fontFamily: fonts.headline, fontWeight: 700, fontSize: 44, color: colors.text}}>
                  {name}
                </div>
              </div>
              {fragments[c].map((t, i) => (
                <div
                  key={t}
                  style={{
                    marginBottom: 16,
                    padding: '14px 18px',
                    borderRadius: radius.chip,
                    border: `1.5px ${isMemory ? 'dashed' : 'solid'} ${colors.border}`,
                    background: isMemory ? 'transparent' : colors.surface,
                    fontFamily: fonts.mono,
                    fontSize: type.monoSmall,
                    fontStyle: isMemory ? 'italic' : 'normal',
                    color: isMemory ? colors.muted : colors.text,
                    whiteSpace: 'nowrap',
                    ...enter(f, 14 + c * 8 + i * 6, {distance: 16}),
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Two versions of the same term: the newer one slides in behind and is easy to miss. */}
      <VersionCards frame={f} start={swap} />

      {/* Captions */}
      <div style={{position: 'absolute', left: video.safe, right: video.safe, bottom: video.safe + 10}}>
        <div style={{position: 'absolute', bottom: 0, ...enter(f, 8, {exitAt: swap - 14})}}>
          <Headline text={copy.problem.line1} size={type.caption + 8} />
        </div>
        <div style={{position: 'absolute', bottom: 0, ...enter(f, swap + 4)}}>
          <Headline text={copy.problem.line2} size={type.caption + 8} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VersionCard: React.FC<{tag: string; label: string; value: string; accent?: boolean}> = ({
  tag,
  label,
  value,
  accent,
}) => (
  <div
    style={{
      width: 720,
      padding: '30px 36px',
      borderRadius: radius.card,
      background: accent ? '#162539' : colors.surface,
      border: `1.5px solid ${accent ? colors.amberDim : colors.border}`,
      boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      gap: 26,
    }}
  >
    <div
      style={{
        fontFamily: fonts.mono,
        fontSize: type.monoSmall,
        fontWeight: 500,
        padding: '6px 14px',
        borderRadius: 8,
        color: accent ? colors.amber : colors.muted,
        border: `1.5px solid ${accent ? colors.amber : colors.border}`,
      }}
    >
      {tag}
    </div>
    <div style={{fontFamily: fonts.body, fontSize: type.body, fontWeight: 500, color: colors.muted}}>{label}</div>
    <div style={{fontFamily: fonts.mono, fontSize: type.body, color: colors.text, marginLeft: 'auto'}}>{value}</div>
  </div>
);

const VersionCards: React.FC<{frame: number; start: number}> = ({frame, start}) => {
  const front = progress(frame, start - 4, 18);
  const back = progress(frame, start + 22, 30);
  const {versionOld, versionNew} = copy.problem;
  return (
    <div style={{position: 'absolute', top: 590, left: 0, right: 0, height: 300}}>
      {/* v3 (newer) sits behind, half hidden: the change that gets missed */}
      <div
        style={{
          position: 'absolute',
          left: 1080 - video.safe - 720,
          top: 0,
          opacity: back * 0.85,
          transform: `translateX(${(1 - back) * 260}px)`,
        }}
      >
        <VersionCard {...versionNew} accent />
      </div>
      {/* v2 (older) stays in front, the one everyone is still quoting */}
      <div
        style={{
          position: 'absolute',
          left: video.safe,
          top: 80,
          opacity: front,
          transform: `translateY(${(1 - front) * 30}px)`,
        }}
      >
        <VersionCard {...versionOld} />
      </div>
    </div>
  );
};
