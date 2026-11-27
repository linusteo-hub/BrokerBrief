import './fonts';
import {Composition, Still} from 'remotion';
import {Explainer} from './Explainer';
import {Cover} from './Cover';
import {totalFrames} from './copy';
import {video} from './theme';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Explainer"
      component={Explainer}
      durationInFrames={totalFrames}
      fps={video.fps}
      width={video.width}
      height={video.height}
    />
    <Still id="Cover" component={Cover} width={video.width} height={video.height} />
  </>
);
