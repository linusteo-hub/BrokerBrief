import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {colors, video} from '../theme';
import {ChatBubble, EmailCard} from '../components/Messages';
import {Headline} from '../components/Text';

// Where each clutter item sits (top y in px). Left/right alignment comes from the item.
const slots = [90, 205, 330, 455, 885, 995, 1100, 1205];
const emailX = [150, 100];

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  let e = 0;
  return (
    <AbsoluteFill>
      {copy.hook.clutter.map((m, i) => {
        // Slow drift: everything creeps upward with a gentle sway, like a feed scrolling.
        const dy = Math.sin(f / 38 + i * 1.7) * 6 - f * 0.18;
        const pos: React.CSSProperties = {position: 'absolute', top: slots[i] + dy, opacity: 0.5};
        if (m.kind === 'email') {
          return <EmailCard key={i} text={m.text} style={{...pos, left: emailX[e++ % 2]}} />;
        }
        const side = (m as {side: 'left' | 'right'}).side;
        return (
          <ChatBubble
            key={i}
            text={m.text}
            side={side}
            style={{...pos, [side]: video.safe}}
          />
        );
      })}
      {/* Headline on a solid plate so it reads cleanly over the clutter. */}
      <div
        style={{
          position: 'absolute',
          left: video.safe,
          right: video.safe,
          top: 565,
          padding: '40px 48px',
          background: 'rgba(8, 13, 20, 0.92)',
          border: `1px solid ${colors.border}`,
          borderLeft: `6px solid ${colors.amber}`,
          borderRadius: 20,
          boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
        }}
      >
        <Headline text={copy.hook.headline} size={96} />
      </div>
    </AbsoluteFill>
  );
};
