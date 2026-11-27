import {AbsoluteFill, Html5Audio as Audio, Sequence, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {timing} from './copy';
import {fonts} from './theme';
import {Background} from './components/Background';
import {SOUND_ON, WHOOSH_COUNT, WHOOSH_LEAD, sfx, volume} from './sound';
import {Hook} from './scenes/Hook';
import {Problem} from './scenes/Problem';
import {HowItWorks} from './scenes/HowItWorks';
import {Positioning} from './scenes/Positioning';
import {Question} from './scenes/Question';
import {Testing} from './scenes/Testing';
import {EndCard} from './scenes/EndCard';

// Scene order. Each scene's length comes from `timing` in copy.ts; neighbouring
// scenes cross-fade for `timing.transition` frames.
const scenes: Array<[React.FC, number]> = [
  [Hook, timing.hook],
  [Problem, timing.problem],
  [HowItWorks, timing.how],
  [Positioning, timing.positioning],
  [Question, timing.question],
  [Testing, timing.testing],
  [EndCard, timing.end],
];

// Frame where each scene after the first starts (its cross-fade begins here).
const sceneStarts = scenes.slice(1).map((_, i) => {
  const before = scenes.slice(0, i + 1).reduce((sum, [, d]) => sum + d, 0);
  return before - (i + 1) * timing.transition;
});

export const Explainer: React.FC = () => (
  // Inter with tabular figures is the default for every piece of text.
  <AbsoluteFill style={{fontFamily: fonts.body, fontFeatureSettings: '"tnum"'}}>
    <Background />
    {SOUND_ON &&
      sceneStarts.slice(0, WHOOSH_COUNT).map((start) => (
        <Sequence key={start} from={Math.max(0, start - WHOOSH_LEAD)} durationInFrames={20}>
          <Audio src={staticFile(sfx.whoosh)} volume={volume.whoosh} />
        </Sequence>
      ))}
    <TransitionSeries>
      {scenes.flatMap(([Scene, duration], i) => {
        const seq = (
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={duration}>
            <Scene />
          </TransitionSeries.Sequence>
        );
        if (i === 0) return [seq];
        return [
          <TransitionSeries.Transition
            key={`t${i}`}
            presentation={fade()}
            timing={linearTiming({durationInFrames: timing.transition})}
          />,
          seq,
        ];
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
