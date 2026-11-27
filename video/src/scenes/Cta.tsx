import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, video} from '../theme';
import {enter, progress} from '../components/anim';
import {Headline} from '../components/Text';

/** Scene 6: call to action. */
export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const swap = 95;
  const underline = progress(f, swap + 20, 30);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: video.safe + 20, right: video.safe + 20, top: 0, bottom: 0}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', ...enter(f, 6, {exitAt: swap - 12})}}>
          <Headline text={copy.cta.line1} size={96} />
        </div>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', ...enter(f, swap)}}>
          <Headline text={copy.cta.line2} size={110} />
          <div
            style={{
              marginTop: 40,
              height: 8,
              width: 600 * underline,
              background: colors.amber,
              borderRadius: 4,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

