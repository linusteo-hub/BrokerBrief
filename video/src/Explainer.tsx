import {AbsoluteFill, Series} from 'remotion';
import {timing} from './copy';
import {Background} from './components/Background';
import {SceneFade} from './components/SceneFade';
import {Hook} from './scenes/Hook';
import {Problem} from './scenes/Problem';
import {HowItWorks} from './scenes/HowItWorks';
import {Positioning} from './scenes/Positioning';
import {Testing} from './scenes/Testing';
import {Cta} from './scenes/Cta';
import {EndCard} from './scenes/EndCard';

// The scene order. Each scene's length comes from `timing` in copy.ts.
export const Explainer: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Series>
      <Series.Sequence durationInFrames={timing.hook}>
        <SceneFade fadeIn={false}><Hook /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.problem}>
        <SceneFade><Problem /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.how}>
        <SceneFade><HowItWorks /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.positioning}>
        <SceneFade><Positioning /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.testing}>
        <SceneFade><Testing /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.cta}>
        <SceneFade><Cta /></SceneFade>
      </Series.Sequence>
      <Series.Sequence durationInFrames={timing.end}>
        <SceneFade fadeOut={false}><EndCard /></SceneFade>
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);
