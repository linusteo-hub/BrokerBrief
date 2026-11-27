import {useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors} from '../theme';
import {STAGGER, blurInOut, progress} from '../components/anim';
import {Statement} from '../components/Statement';
import {Headline} from '../components/Text';

// Scene 6: testing announcement, both lines together (5 words).
export const Testing: React.FC = () => {
  const f = useCurrentFrame();
  const bar = progress(f, 20, 30);
  return (
    <Statement>
      <div style={blurInOut(f, 2)}>
        <Headline text={copy.testing.line1} size={104} />
      </div>
      <div style={{marginTop: 24, ...blurInOut(f, 2 + STAGGER * 3)}}>
        <Headline text={copy.testing.line2} size={104} />
      </div>
      <div style={{marginTop: 48, height: 6, width: 520 * bar, background: colors.amber, borderRadius: 3}} />
    </Statement>
  );
};
