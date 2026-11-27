import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {timing} from '../copy';

// Wraps a scene: fades it in at the start and out at the end.
// fadeIn={false} on the first scene so frame 0 already shows the hook.
export const SceneFade: React.FC<{children: React.ReactNode; fadeIn?: boolean; fadeOut?: boolean}> = ({
  children,
  fadeIn = true,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const f = timing.fade;
  const inO = fadeIn ? interpolate(frame, [0, f], [0, 1], {extrapolateRight: 'clamp'}) : 1;
  const outO = fadeOut
    ? interpolate(frame, [durationInFrames - f, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'})
    : 1;
  return <AbsoluteFill style={{opacity: Math.min(inO, outO)}}>{children}</AbsoluteFill>;
};
