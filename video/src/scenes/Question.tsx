import {useCurrentFrame} from 'remotion';
import {copy} from '../copy';
import {blurInOut} from '../components/anim';
import {Statement} from '../components/Statement';
import {Headline} from '../components/Text';

// Scene 5: the question to brokers.
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Statement>
      <div style={blurInOut(f, 2)}>
        <Headline text={copy.question.line} size={100} />
      </div>
    </Statement>
  );
};
