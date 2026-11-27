import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, video} from '../theme';
import {enter, progress} from '../components/anim';
import {Headline} from '../components/Text';

/** Scene 5: testing announcement, both lines together (5 words). */
export const Testing: React.FC = () => {
  const f = useCurrentFrame();
  const bar = progress(f, 30, 50);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: video.safe + 20, right: video.safe + 20, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={enter(f, 6)}>
          <Headline text={copy.testing.line1} size={100} />
        </div>
        <div style={{marginTop: 30, ...enter(f, 22)}}>
          <Headline text={`[${copy.testing.line2}]`} size={100} />
        </div>
        <div
          style={{
            marginTop: 60,
            height: 6,
            width: 520 * bar,
            background: colors.amber,
            borderRadius: 3,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

