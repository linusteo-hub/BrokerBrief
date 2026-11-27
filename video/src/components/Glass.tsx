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
  style?: React.CSSProperties;
}> = ({children, frame = 999, start = -999, strong, highlight, style}) => {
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
        boxShadow: glass.underglow,
        opacity: p,
        transform: `translateY(${(1 - p) * 36}px)`,
        overflow: 'hidden',
        ...style,
      }}
    >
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
