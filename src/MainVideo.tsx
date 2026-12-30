import React from 'react';
import {Audio} from '@remotion/media';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  computeSceneDurations,
  computeSceneStarts,
  TRANSITION_FRAMES,
  type VideoProps,
} from './config';
import {Background} from './components/Background';
import {SceneChrome} from './components/SceneChrome';
import {SfxTrack} from './components/SfxTrack';
import {HighlightScene} from './scenes/HighlightScene';
import {IntroScene} from './scenes/IntroScene';
import {OutroScene} from './scenes/OutroScene';

export const MainVideo: React.FC<VideoProps> = (props) => {
  const {durationInFrames, width, height} = useVideoConfig();
  const frame = useCurrentFrame();
  const isPortrait = height > width;
  const logicalWidth = isPortrait ? 1080 : width;
  const logicalHeight = isPortrait ? 1920 : height;
  const visualScale = isPortrait ? width / logicalWidth : 1;

  const weights = [
    props.introWeight,
    ...props.scenes.map((s) => s.weight),
    props.outroWeight,
  ];
  const effectiveTransition = Math.min(
    TRANSITION_FRAMES,
    Math.floor(durationInFrames / (weights.length * 3)),
  );
  const sceneDurations = computeSceneDurations(
    durationInFrames,
    weights,
    effectiveTransition,
  );
  const sceneStarts = computeSceneStarts(sceneDurations, effectiveTransition);

  // Determine active scene index for top editorial counter
  let activeSceneIndex = 0;
  for (let i = 0; i < sceneStarts.length; i++) {
    if (frame >= sceneStarts[i]) {
      activeSceneIndex = i;
    }
  }

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{backgroundColor: props.theme.bgPrimary, overflow: 'hidden'}}
    >
      {/* Scale logical 1080x1920 portrait canvas uniformly into 720x1280 for Shorts */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: logicalWidth,
          height: logicalHeight,
          transform: `scale(${visualScale})`,
          transformOrigin: 'top left',
          overflow: 'hidden',
        }}
      >
        <Background theme={props.theme} />

        <TransitionSeries>
          {/* Intro */}
          <TransitionSeries.Sequence durationInFrames={sceneDurations[0]}>
            <IntroScene
              badge={props.introBadge}
              title={props.introTitle}
              subtitle={props.introSubtitle}
              titleCue={props.introTitleCue}
              subtitleCue={props.introSubtitleCue}
              theme={props.theme}
            />
          </TransitionSeries.Sequence>

          {/* Highlight Scenes */}
          {props.scenes.map((scene, idx) => (
            <React.Fragment key={`scene-${idx}`}>
              <TransitionSeries.Transition
                presentation={slide({direction: 'from-left'})}
                timing={linearTiming({durationInFrames: effectiveTransition})}
              />
              <TransitionSeries.Sequence durationInFrames={sceneDurations[idx + 1]}>
                <HighlightScene data={scene} index={idx} theme={props.theme} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          ))}

          {/* Outro */}
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({durationInFrames: effectiveTransition})}
          />
          <TransitionSeries.Sequence
            durationInFrames={sceneDurations[sceneDurations.length - 1]}
          >
            <OutroScene
              badge={props.outroBadge}
              title={props.outroTitle}
              subtitle={props.outroSubtitle}
              cta={props.outroCta}
              titleCue={props.outroTitleCue}
              subtitleCue={props.outroSubtitleCue}
              ctaStartSeconds={props.outroCtaStartSeconds}
              theme={props.theme}
            />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        <SceneChrome
          brandTag={props.brandTag}
          sceneIndex={activeSceneIndex}
          totalScenes={sceneDurations.length}
          theme={props.theme}
        />
      </div>

      {/* Main voiceover MP3 (downloaded into public/voiceover.mp3 during workflow) */}
      {props.hasAudio && (
        <Audio
          src={staticFile(props.audioFile)}
          volume={props.voiceVolume}
        />
      )}

      {/* Synchronized sound effects from @remotion/sfx */}
      <SfxTrack
        enabled={props.enableSfx}
        volume={props.sfxVolume}
        sceneStarts={sceneStarts}
        sceneDurations={sceneDurations}
        highlightPointCounts={props.scenes.map((s) => s.points.length)}
        highlightPointStartSeconds={props.scenes.map((s) => s.pointStartSeconds)}
        outroCtaStartSeconds={props.outroCtaStartSeconds}
      />
    </AbsoluteFill>
  );
};
