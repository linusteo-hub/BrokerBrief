import {AbsoluteFill} from 'remotion';
import {Background} from './components/Background';
import {Hook} from './scenes/Hook';
import {Wordmark} from './scenes/EndCard';
import {colors, video} from './theme';

// Thumbnail: the hook frame plus a small wordmark, so the post preview reads on its own.
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Hook />
    <div
      style={{
        position: 'absolute',
        left: video.safe,
        bottom: video.safe,
        padding: '10px 22px',
        borderRadius: 12,
        background: 'rgba(8,13,20,0.92)',
        border: `1px solid ${colors.border}`,
      }}
    >
      <Wordmark size={52} />
    </div>
  </AbsoluteFill>
);
