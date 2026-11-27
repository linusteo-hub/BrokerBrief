import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, fonts} from '../theme';
import {enter} from '../components/anim';
import {Accented} from '../components/Text';

/** End card: text-only wordmark. */
export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...enter(f, 4, {distance: 16}), textAlign: 'center'}}>
        <Wordmark size={130} />
      </div>
    </AbsoluteFill>
  );
};

export const Wordmark: React.FC<{size: number}> = ({size}) => (
  <div
    style={{
      fontFamily: fonts.headline,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: '-0.03em',
      color: colors.text,
    }}
  >
    <Accented text={copy.end.wordmark} />
  </div>
);
