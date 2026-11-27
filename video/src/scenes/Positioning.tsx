import {useCurrentFrame} from 'remotion';
import {copy, timing} from '../copy';
import {blurInOut} from '../components/anim';
import {Statement} from '../components/Statement';
import {Headline} from '../components/Text';

// Scene 4: two statements, one at a time, quick blur swap.
const SWAP = Math.round(timing.positioning / 2);

export const Positioning: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Statement>
      <div style={blurInOut(f, 2, SWAP - 8)}>
        <Headline text={copy.positioning.line1} size={96} />
      </div>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, ...blurInOut(f, SWAP)}}>
        <Headline text={copy.positioning.line2} size={96} />
      </div>
    </Statement>
  );
};
