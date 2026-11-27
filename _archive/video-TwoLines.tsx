import {useCurrentFrame} from 'remotion';
import {video} from '../theme';
import {enter} from './anim';
import {Headline} from './Text';

const centre: React.CSSProperties = {position: 'absolute', inset: 0, display: 'flex', alignItems: 'center'};

// One big statement, then a second one in the same place (never both at once).
export const TwoLines: React.FC<{line1: string; line2: string; swapAt: number; size?: number}> = ({
  line1,
  line2,
  swapAt,
  size = 92,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: video.safe + 20, right: video.safe + 20, top: 0, bottom: 0}}>
      <div style={{...centre, ...enter(f, 6, {exitAt: swapAt - 12})}}>
        <Headline text={line1} size={size} />
      </div>
      <div style={{...centre, ...enter(f, swapAt)}}>
        <Headline text={line2} size={size} />
      </div>
    </div>
  );
};

