import {AbsoluteFill} from 'remotion';
import {Background} from './components/Background';
import {Hook} from './scenes/Hook';
import {Wordmark} from './scenes/EndCard';
import {fonts, video} from './theme';

// Thumbnail: the hook at its busiest moment, plus a small wordmark.
export const COVER_FRAME = 114; // after the last banner has landed

export const Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily: fonts.body, fontFeatureSettings: '"tnum"'}}>
    <Background />
    <Hook frameOverride={COVER_FRAME} />
    <div
      style={{
        position: 'absolute',
        // Inside the question plate, top right, where the first line leaves room.
        right: video.safe + 44,
        top: 725 - 150 + 44,
        zIndex: 2000,
      }}
    >
      <Wordmark size={44} />
    </div>
  </AbsoluteFill>
);
