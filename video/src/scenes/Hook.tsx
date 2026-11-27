import {AbsoluteFill, Html5Audio as Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {glass, video} from '../theme';
import {DUR, ease, progress} from '../components/anim';
import {ChatBubble, NotificationBanner} from '../components/Messages';
import {Headline} from '../components/Text';
import {SOUND_ON, dingRate, sfx, volume} from '../sound';

// Scene 1: the question sits in the middle while the phone is spammed.
// Notification banners stack from the top (newest on top, older ones pushed
// down), and chat bubbles burst out from behind the question.

const BANNER_TOP = video.safe;
const BANNER_STEP = 142; // banner height + gap
const PLATE_CENTRE = {x: 540, y: 725};

// Where each burst bubble lands (centre point). Clamped to the safe area below.
const burstTargets: Array<[number, number]> = [
  [230, 960],
  [820, 930],
  [420, 1070],
  [800, 1090],
  [250, 1190],
  [770, 1205],
  [190, 470],
  [880, 505],
  [560, 1250],
  [300, 370],
  [720, 330],
  [540, 960],
];
const BURST_START = 16;
const BURST_GAP = 7.5;

const estWidth = (text: string) => text.length * 19 + 64; // Inter 500 at 34 px
const BUBBLE_H = 84;

export const Hook: React.FC<{frameOverride?: number}> = ({frameOverride}) => {
  const current = useCurrentFrame();
  const f = frameOverride ?? current;
  const {notifications, bursts} = copy.hook;

  // One ding per notification that lands during the scene, getting louder.
  const landing = notifications.filter((n) => n.at >= 0);

  return (
    <AbsoluteFill>
      {SOUND_ON &&
        frameOverride === undefined &&
        landing.map((n, i) => (
          <Sequence key={`ding${i}`} from={n.at} durationInFrames={24}>
            <Audio
              src={staticFile(sfx.ding)}
              playbackRate={dingRate(i)}
              volume={volume.dingFirst + ((volume.dingLast - volume.dingFirst) * i) / Math.max(1, landing.length - 1)}
            />
          </Sequence>
        ))}
      {/* Notification stack */}
      {notifications.map((n, i) => {
        const landed = progress(f, n.at, DUR.base);
        // Depth = how many newer banners have landed above this one (smoothly).
        const depth = notifications
          .slice(i + 1)
          .reduce((d, m) => d + progress(f, m.at, DUR.base), 0);
        const y = BANNER_TOP + depth * BANNER_STEP - (1 - landed) * 170;
        const fadeLow = interpolate(y, [980, 1150], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const dim = Math.max(0.6, 1 - depth * 0.07);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: video.safe,
              top: y,
              opacity: landed * fadeLow * dim,
              transform: `scale(${1 - Math.min(depth, 6) * 0.012})`,
              zIndex: 100 + i,
            }}
          >
            <NotificationBanner from={n.from} text={n.text} />
          </div>
        );
      })}

      {/* Bubbles bursting out from behind the question */}
      {bursts.map((text, k) => {
        const start = BURST_START + k * BURST_GAP;
        const p = progress(f, start, DUR.slow);
        if (p <= 0) return null;
        const w = estWidth(text);
        const [tx, ty] = burstTargets[k % burstTargets.length];
        const cx = Math.min(Math.max(tx, video.safe + w / 2), 1080 - video.safe - w / 2);
        const cy = Math.min(Math.max(ty, video.safe + BUBBLE_H / 2), 1350 - video.safe - BUBBLE_H / 2);
        const drift = Math.sin((f - start) / 22 + k) * 5;
        const x = PLATE_CENTRE.x + (cx - PLATE_CENTRE.x) * p;
        const y = PLATE_CENTRE.y + (cy - PLATE_CENTRE.y) * p + drift * p;
        const rot = (k % 2 ? 1 : -1) * (2 + (k % 3)) * ease(p);
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: x - w / 2,
              top: y - BUBBLE_H / 2,
              opacity: Math.min(1, p * 1.6),
              transform: `scale(${0.55 + 0.45 * p}) rotate(${rot}deg)`,
              zIndex: 200 + k,
            }}
          >
            <ChatBubble text={text} side={k % 2 ? 'right' : 'left'} />
          </div>
        );
      })}

      {/* The question, always on top and readable */}
      <div
        style={{
          position: 'absolute',
          left: video.safe,
          right: video.safe,
          top: PLATE_CENTRE.y - 150,
          padding: '42px 50px',
          borderRadius: 30,
          background: 'rgba(8, 13, 20, 0.9)',
          backdropFilter: glass.blur,
          border: `1px solid ${glass.border}`,
          borderLeft: `6px solid #f0a500`,
          boxShadow: '0 40px 100px rgba(0,0,0,0.65), 0 30px 70px -28px rgba(240,165,0,0.45)',
          zIndex: 1000,
        }}
      >
        <Headline text={copy.hook.headline} size={100} />
      </div>
    </AbsoluteFill>
  );
};
