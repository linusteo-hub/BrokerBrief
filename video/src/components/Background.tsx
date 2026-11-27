import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../theme';

// Dark navy ground, slow amber/blue glow drift and a faint radial grid.
// The drift is driven by the video's global frame so it never jumps between scenes.
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const ax = 20 + Math.sin(t / 5) * 8;
  const ay = 88 - Math.cos(t / 6) * 6;
  const bx = 84 - Math.sin(t / 7) * 8;
  const by = 12 + Math.cos(t / 5) * 6;
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg}}>
      <AbsoluteFill
        style={{
          backgroundImage: [
            `radial-gradient(52% 38% at ${ax}% ${ay}%, ${colors.glowAmber}, transparent 72%)`,
            `radial-gradient(56% 40% at ${bx}% ${by}%, ${colors.glowBlue}, transparent 72%)`,
            `radial-gradient(95% 85% at 50% 50%, transparent 58%, ${colors.bgDeep} 100%)`,
          ].join(','),
        }}
      />
      <RadialGrid />
    </AbsoluteFill>
  );
};

// Concentric rings and spokes centred below the frame, very faint.
const RadialGrid: React.FC = () => {
  const cx = 540;
  const cy = 1650;
  const rings = Array.from({length: 16}, (_, i) => 160 + i * 130);
  const spokes = Array.from({length: 13}, (_, i) => -90 + (i - 6) * 9);
  return (
    <svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
      <g stroke="rgba(230,237,243,0.045)" strokeWidth={1.2} fill="none">
        {rings.map((r) => (
          <circle key={r} cx={cx} cy={cy} r={r} />
        ))}
        {spokes.map((deg) => {
          const a = (deg * Math.PI) / 180;
          return <line key={deg} x1={cx} y1={cy} x2={cx + Math.cos(a) * 2400} y2={cy + Math.sin(a) * 2400} />;
        })}
      </g>
    </svg>
  );
};
