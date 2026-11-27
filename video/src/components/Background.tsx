import {AbsoluteFill} from 'remotion';
import {colors} from '../theme';

// Same ground as the app: dark base, faint amber and blue glows, deep vignette.
export const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: colors.bg,
      backgroundImage: [
        `radial-gradient(48% 34% at 18% 92%, ${colors.glowAmber}, transparent 72%)`,
        `radial-gradient(50% 36% at 86% 10%, ${colors.glowBlue}, transparent 72%)`,
        `radial-gradient(90% 80% at 50% 50%, transparent 60%, ${colors.bgDeep} 100%)`,
      ].join(','),
    }}
  />
);
