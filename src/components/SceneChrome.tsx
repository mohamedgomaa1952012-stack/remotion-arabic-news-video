import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';

interface SceneChromeProps {
  brandTag: string;
  sceneIndex: number;
  totalScenes: number;
  theme: VideoProps['theme'];
}

const BAR_COUNT = 16;

export const SceneChrome: React.FC<SceneChromeProps> = ({
  brandTag,
  sceneIndex,
  totalScenes,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const padX = isPortrait ? 64 : 88;
  const padTop = isPortrait ? 86 : 52;
  const padBottom = isPortrait ? 82 : 48;

  const progress = Math.max(0, Math.min(1, frame / Math.max(1, durationInFrames - 1)));
  const currentNum = String(sceneIndex + 1).padStart(2, '0');
  const totalNum = String(totalScenes).padStart(2, '0');

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: `${padTop}px ${padX}px ${padBottom}px`,
      }}
    >
      {/* Top editorial header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: isPortrait ? '12px 24px' : '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(13, 28, 48, 0.82)',
            border: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              backgroundColor: theme.accent,
              boxShadow: `0 0 12px ${theme.accent}`,
              opacity: 0.75 + 0.25 * Math.sin(frame * 0.14),
            }}
          />
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 26 : 22,
              fontWeight: 700,
              color: theme.textPrimary,
              letterSpacing: 0,
            }}
          >
            {brandTag}
          </span>
        </div>

        <div
          dir="ltr"
          style={{
            fontFamily: BODY_FONT,
            fontSize: isPortrait ? 24 : 20,
            fontWeight: 700,
            color: theme.textMuted,
            padding: '10px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <span style={{color: theme.accent}}>{currentNum}</span>
          <span> / {totalNum}</span>
        </div>
      </div>

      {/* Bottom progress & minimal equalizer */}
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          {/* Minimal animated audio bars */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              height: 30,
            }}
          >
            {Array.from({length: BAR_COUNT}, (_, i) => {
              const wave =
                0.28 +
                0.72 *
                  Math.abs(
                    Math.sin(frame * 0.16 + i * 0.55) *
                      Math.cos(frame * 0.07 + i * 0.35),
                  );
              return (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: Math.round(6 + wave * 22),
                    borderRadius: 999,
                    background: `linear-gradient(180deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
                    opacity: 0.72,
                  }}
                />
              );
            })}
          </div>

          <span
            dir="ltr"
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 21 : 18,
              color: theme.textMuted,
              fontWeight: 500,
            }}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>

        {/* RTL progress track filling from right to left */}
        <div
          style={{
            width: '100%',
            height: 6,
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(270deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
              boxShadow: `0 0 14px ${theme.accent}88`,
              transform: `scaleX(${progress})`,
              transformOrigin: 'right center',
            }}
          />
        </div>
      </div>
    </div>
  );
};
