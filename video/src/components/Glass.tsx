import {interpolate} from 'remotion';
import {colors, fonts, glass, radius, type} from '../theme';
import {DUR, progress} from './anim';

/**
 * Frosted-glass card. When `frame` and `start` are given it rises in, and a
 * thin light sweeps along its top edge once it lands.
 */
export const GlassCard: React.FC<{
  children: React.ReactNode;
  frame?: number;
  start?: number;
  strong?: boolean;
  highlight?: boolean;
  sheen?: boolean; // premium finish: top-left light and a 1 px inner highlight
  glow?: 'amber' | 'soft'; // amber underglow (default) or a plain soft shadow
  style?: React.CSSProperties;
}> = ({children, frame = 999, start = -999, strong, highlight, sheen, glow = 'amber', style}) => {
  const p = progress(frame, start, DUR.slow);
  const sweep = interpolate(frame, [start + 4, start + 26], [-0.4, 1.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sweepVisible = frame >= start + 4 && frame <= start + 30;
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: radius.card,
        background: strong ? glass.fillStrong : glass.fill,
        backdropFilter: glass.blur,
        border: `1px solid ${highlight ? 'rgba(240,165,0,0.45)' : glass.border}`,
        boxShadow: [
          glow === 'amber' ? glass.underglow : '0 18px 44px rgba(0,0,0,0.42)',
          sheen ? 'inset 0 1px 0 rgba(255,255,255,0.14)' : '',
        ]
          .filter(Boolean)
          .join(', '),
        opacity: p,
        transform: `translateY(${(1 - p) * 36}px)`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {sheen && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(140deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 32%, transparent 55%)',
          }}
        />
      )}
      {sweepVisible && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${sweep * 100}%`,
            width: '45%',
            height: 2,
            transform: 'translateX(-50%)',
            background: `linear-gradient(90deg, transparent, ${colors.amber}, rgba(255,255,255,0.9), ${colors.amber}, transparent)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

export type Dot = 'blue' | 'red' | 'green' | 'amber' | 'none';

/** Pill chip with a coloured status dot. Sentence case; use " · " as separator. */
export const Chip: React.FC<{text: string; dot?: Dot; style?: React.CSSProperties; size?: number}> = ({
  text,
  dot = 'blue',
  style,
  size = type.chip,
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.4,
      padding: `${size * 0.28}px ${size * 0.6}px`,
      borderRadius: radius.chip,
      background: 'rgba(14, 23, 34, 0.75)',
      border: `1px solid ${glass.border}`,
      fontFamily: fonts.body,
      fontWeight: 500,
      fontSize: size,
      color: colors.text,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {dot !== 'none' && (
      <span
        style={{
          width: size * 0.36,
          height: size * 0.36,
          borderRadius: '50%',
          background: colors[dot],
          boxShadow: `0 0 ${size * 0.4}px ${colors[dot]}`,
          flexShrink: 0,
        }}
      />
    )}
    {text}
  </div>
);

/** Status pill (amber fill) as on the reference fixes list. */
export const StatusPill: React.FC<{text: string; tone?: 'amber' | 'red'}> = ({text, tone = 'amber'}) => (
  <div
    style={{
      padding: '8px 20px',
      borderRadius: radius.chip,
      background: tone === 'amber' ? 'rgba(240,165,0,0.16)' : 'rgba(255,107,107,0.16)',
      color: tone === 'amber' ? colors.amber : colors.red,
      fontFamily: fonts.body,
      fontWeight: 500,
      fontSize: 26,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

/**
 * Negotiation stage as a segmented bar: filled segments up to the current
 * stage, the current one in amber, plus one readable label
 * (e.g. "Counter · stage 4 of 6"). Replaces six tiny stage labels.
 */
export const SegmentedStage: React.FC<{
  stages: string[];
  current: number; // index into stages
  fill: number; // 0–1 animation progress
  compact?: boolean;
}> = ({stages, current, fill, compact}) => {
  const reached = fill * (current + 1);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: compact ? 18 : 22}}>
      <div style={{display: 'flex', gap: 6, flex: 1}}>
        {stages.map((s, i) => {
          const on = Math.max(0, Math.min(1, reached - i));
          const isCurrent = i === current;
          return (
            <div
              key={s}
              style={{
                flex: 1,
                height: compact ? 8 : 10,
                borderRadius: 5,
                background: 'rgba(230,237,243,0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${on * 100}%`,
                  height: '100%',
                  background: isCurrent ? colors.amber : colors.blue,
                  boxShadow: isCurrent && on > 0.9 ? `0 0 12px ${colors.amber}` : 'none',
                }}
              />
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: fonts.body,
          fontWeight: 500,
          fontSize: compact ? 24 : 26,
          color: colors.label,
          whiteSpace: 'nowrap',
          fontFeatureSettings: '"tnum"',
        }}
      >
        <span style={{color: colors.text, fontWeight: 600}}>{stages[current]}</span>
        {compact ? ` · ${current + 1}/${stages.length}` : ` · stage ${current + 1} of ${stages.length}`}
      </div>
    </div>
  );
};
