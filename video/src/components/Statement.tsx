import {AbsoluteFill} from 'remotion';
import {video} from '../theme';

// Places big statements in the optical centre: slightly above the middle of the
// frame, never at the bottom.
export const Statement: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill
    style={{
      padding: `0 ${video.safe + 20}px`,
      paddingBottom: 140, // lifts the block above true centre
      justifyContent: 'center',
    }}
  >
    <div style={{position: 'relative'}}>{children}</div>
  </AbsoluteFill>
);
