import {colors, fonts, type} from '../theme';

/** Renders "plain [amber] plain": text inside [ ] is drawn in the accent colour. */
export const Accented: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/(\[[^\]]+\])/).map((part, i) =>
      part.startsWith('[') ? (
        <span key={i} style={{color: colors.amber}}>
          {part.slice(1, -1)}
        </span>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

/** Large Space Grotesk headline. */
export const Headline: React.FC<{
  text: string;
  size?: number;
  style?: React.CSSProperties;
  align?: 'left' | 'center';
}> = ({text, size = type.headline, style, align = 'left'}) => (
  <div
    style={{
      fontFamily: fonts.headline,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.08,
      letterSpacing: '-0.02em',
      color: colors.text,
      textAlign: align,
      textWrap: 'balance',
      ...style,
    }}
  >
    <Accented text={text} />
  </div>
);

/** Small uppercase label (Inter). */
export const Label: React.FC<{text: string; color?: string; style?: React.CSSProperties}> = ({
  text,
  color = colors.muted,
  style,
}) => (
  <div
    style={{
      fontFamily: fonts.body,
      fontWeight: 600,
      fontSize: type.label,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {text}
  </div>
);
