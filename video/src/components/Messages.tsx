import {colors, fonts, radius, type} from '../theme';

// Generic message shapes, drawn from scratch. They copy no messaging app's design:
// plain rounded rectangles, no logos, no app colours, no avatars.

export const ChatBubble: React.FC<{text: string; side?: 'left' | 'right'; style?: React.CSSProperties}> = ({
  text,
  side = 'left',
  style,
}) => (
  <div
    style={{
      display: 'inline-block',
      padding: '18px 24px',
      borderRadius: 26,
      borderBottomLeftRadius: side === 'left' ? 6 : 26,
      borderBottomRightRadius: side === 'right' ? 6 : 26,
      background: side === 'left' ? colors.surface : '#24364f',
      border: `1px solid ${colors.border}`,
      fontFamily: fonts.mono,
      fontSize: type.mono,
      color: colors.text,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {text}
  </div>
);

export const EmailCard: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 18,
      padding: '18px 24px',
      borderRadius: radius.chip,
      background: '#121e2c',
      border: `1px solid ${colors.border}`,
      fontFamily: fonts.mono,
      fontSize: type.monoSmall + 2,
      color: colors.text,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <EnvelopeIcon size={34} />
    {text}
  </div>
);

export const EnvelopeIcon: React.FC<{size?: number; color?: string}> = ({size = 40, color = colors.muted}) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 50 36" fill="none">
    <rect x="1.5" y="1.5" width="47" height="33" rx="4" stroke={color} strokeWidth="3" />
    <path d="M3 4 L25 20 L47 4" stroke={color} strokeWidth="3" fill="none" />
  </svg>
);

export const BubbleIcon: React.FC<{size?: number; color?: string}> = ({size = 40, color = colors.muted}) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 50 45" fill="none">
    <path
      d="M6 2 H44 A4 4 0 0 1 48 6 V28 A4 4 0 0 1 44 32 H18 L8 42 V32 H6 A4 4 0 0 1 2 28 V6 A4 4 0 0 1 6 2 Z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const ThoughtIcon: React.FC<{size?: number; color?: string}> = ({size = 40, color = colors.muted}) => (
  <svg width={size} height={size} viewBox="0 0 50 50" fill="none">
    <circle cx="27" cy="20" r="17" stroke={color} strokeWidth="3" />
    <circle cx="9" cy="40" r="4" stroke={color} strokeWidth="3" />
    <circle cx="3.5" cy="47" r="2" fill={color} />
  </svg>
);
