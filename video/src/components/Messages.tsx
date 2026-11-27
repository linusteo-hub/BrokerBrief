import {colors, fonts, glass, radius} from '../theme';

// Generic message shapes, drawn from scratch. They copy no messaging app's
// design: no logos, no app names, no app colours, no avatars.

/** Phone-style notification banner: generic icon, sender, "now", message. */
export const NotificationBanner: React.FC<{from: string; text: string; style?: React.CSSProperties}> = ({
  from,
  text,
  style,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      width: 960,
      height: 128,
      padding: '0 30px',
      borderRadius: radius.banner,
      background: 'rgba(36, 52, 76, 0.78)',
      backdropFilter: glass.blur,
      border: `1px solid ${glass.border}`,
      boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
      ...style,
    }}
  >
    <div
      style={{
        width: 72,
        height: 72,
        flexShrink: 0,
        borderRadius: 18,
        background: 'linear-gradient(160deg, #3b5478, #22344f)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BubbleIcon size={40} color={colors.text} />
    </div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 28, color: colors.text}}>{from}</div>
        <div style={{fontFamily: fonts.body, fontWeight: 500, fontSize: 24, color: colors.muted}}>now</div>
      </div>
      <div
        style={{
          marginTop: 4,
          fontFamily: fonts.body,
          fontSize: 32,
          color: colors.text,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {text}
      </div>
    </div>
  </div>
);

export const ChatBubble: React.FC<{text: string; side?: 'left' | 'right'; style?: React.CSSProperties}> = ({
  text,
  side = 'left',
  style,
}) => (
  <div
    style={{
      display: 'inline-block',
      padding: '18px 28px',
      borderRadius: 30,
      borderBottomLeftRadius: side === 'left' ? 8 : 30,
      borderBottomRightRadius: side === 'right' ? 8 : 30,
      background: side === 'left' ? 'rgba(39, 60, 90, 0.92)' : 'rgba(58, 84, 120, 0.92)',
      border: `1px solid ${glass.border}`,
      boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      fontFamily: fonts.body,
      fontWeight: 500,
      fontSize: 34,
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
      gap: 16,
      padding: '18px 26px',
      borderRadius: 18,
      background: 'rgba(18, 30, 46, 0.92)',
      border: `1px solid ${glass.border}`,
      boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
      fontFamily: fonts.body,
      fontWeight: 500,
      fontSize: 30,
      color: colors.text,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <EnvelopeIcon size={36} color={colors.blue} />
    {text}
  </div>
);

export const MemoryCloud: React.FC<{text: string; style?: React.CSSProperties}> = ({text, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      padding: '16px 26px',
      borderRadius: 40,
      border: `2px dashed rgba(154,164,176,0.7)`,
      background: 'rgba(14, 23, 34, 0.55)',
      fontFamily: fonts.body,
      fontSize: 30,
      color: colors.muted,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <ThoughtIcon size={32} color={colors.muted} />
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
