import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, video} from '../theme';
import {progress} from '../components/anim';
import {TwoLines} from '../components/TwoLines';

/** Scene 4: the dashed "your servers" outline stays as a frame around the statements. */
export const Positioning: React.FC = () => {
  const f = useCurrentFrame();
  const p = progress(f, 0, 20);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          inset: video.safe - 20,
          border: `3px dashed ${colors.amberDim}`,
          borderRadius: 30,
          opacity: 0.6 * p,
        }}
      />
      <TwoLines line1={copy.positioning.line1} line2={copy.positioning.line2} swapAt={92} />
    </AbsoluteFill>
  );
};

