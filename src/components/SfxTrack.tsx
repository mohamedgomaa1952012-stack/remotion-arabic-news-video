import React from 'react';
import {Audio} from '@remotion/media';
import {ding, mouseClick, pageTurn, uiSwitch, whip, whoosh} from '@remotion/sfx';
import {Sequence} from 'remotion';

interface SfxTrackProps {
  enabled: boolean;
  volume: number;
  sceneStarts: number[];
  sceneDurations: number[];
  highlightPointCounts: number[];
}

/**
 * مسار المؤثرات الصوتية باستخدام حزمة @remotion/sfx الرسمية:
 * - whoosh / whip عند الانتقال بين المشاهد
 * - pageTurn عند دخول بطاقة المحور
 * - uiSwitch / mouseClick عند ظهور النقاط التوضيحية
 * - ding في بداية الخاتمة (CTA)
 */
export const SfxTrack: React.FC<SfxTrackProps> = ({
  enabled,
  volume,
  sceneStarts,
  sceneDurations,
  highlightPointCounts,
}) => {
  if (!enabled || volume <= 0 || sceneStarts.length === 0) {
    return null;
  }

  const lastIndex = sceneStarts.length - 1;
  const introStart = sceneStarts[0] ?? 0;

  return (
    <>
      {/* Subtle opening lift */}
      <Sequence from={Math.max(0, introStart + 2)} durationInFrames={45} layout="none">
        <Audio src={whoosh} volume={volume * 0.72} />
      </Sequence>

      {/* Highlight scene transitions & card accents */}
      {sceneStarts.slice(1, lastIndex).map((start, idx) => {
        const sceneDuration = sceneDurations[idx + 1] ?? 120;
        const pointCount = highlightPointCounts[idx] ?? 0;
        const transitionSfx = idx % 2 === 0 ? whip : whoosh;
        const pointBase = start + Math.min(34, Math.floor(sceneDuration * 0.28));

        return (
          <React.Fragment key={`sfx-scene-${idx}`}>
            <Sequence from={Math.max(0, start - 3)} durationInFrames={45} layout="none">
              <Audio src={transitionSfx} volume={volume * 0.85} />
            </Sequence>
            <Sequence from={start + 10} durationInFrames={45} layout="none">
              <Audio src={pageTurn} volume={volume * 0.45} />
            </Sequence>
            {Array.from({length: Math.min(pointCount, 3)}, (_, pIdx) => (
              <Sequence
                key={`sfx-point-${idx}-${pIdx}`}
                from={pointBase + pIdx * 10}
                durationInFrames={30}
                layout="none"
              >
                <Audio
                  src={pIdx % 2 === 0 ? uiSwitch : mouseClick}
                  volume={volume * 0.48}
                />
              </Sequence>
            ))}
          </React.Fragment>
        );
      })}

      {/* Outro reveal & notification ding */}
      {lastIndex > 0 && (
        <>
          <Sequence
            from={Math.max(0, sceneStarts[lastIndex] - 2)}
            durationInFrames={45}
            layout="none"
          >
            <Audio src={whoosh} volume={volume * 0.85} />
          </Sequence>
          <Sequence from={sceneStarts[lastIndex] + 18} durationInFrames={60} layout="none">
            <Audio src={ding} volume={volume * 0.9} />
          </Sequence>
        </>
      )}
    </>
  );
};
