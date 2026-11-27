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

/** Large Space Grotesk headline. Space Grotesk is for headlines and the wordmark only. */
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

/** Eyebrow label: Inter 500, uppercase, 0.08em tracking, 60% opacity. */
export const Eyebrow: React.FC<{text: string; color?: string; style?: React.CSSProperties}> = ({
  text,
  color = colors.text,
  style,
}) => (
  <div
    style={{
      fontFamily: fonts.body,
      fontWeight: 500,
      fontSize: type.eyebrow,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color,
      opacity: 0.6,
      ...style,
    }}
  >
    {text}
  </div>
);
