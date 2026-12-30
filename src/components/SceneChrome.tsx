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

const BAR_COUNT = 14;

export const SceneChrome: React.FC<SceneChromeProps> = ({
  brandTag,
  sceneIndex,
  totalScenes,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const padX = isPortrait ? 58 : 84;
  const padTop = isPortrait ? 86 : 44;
  const padBottom = isPortrait ? 96 : 42;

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
      {/* Top whiteboard header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: isPortrait ? '11px 24px' : '9px 22px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${theme.textPrimary}22`,
            boxShadow: '0 6px 18px rgba(26, 34, 48, 0.08)',
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              backgroundColor: theme.accent,
              opacity: 0.72 + 0.28 * Math.sin(frame * 0.18),
            }}
          />
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 25 : 21,
              fontWeight: 800,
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
            fontSize: isPortrait ? 23 : 19,
            fontWeight: 700,
            color: theme.textMuted,
            padding: '9px 18px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${theme.textPrimary}1F`,
            boxShadow: '0 4px 12px rgba(26, 34, 48, 0.06)',
          }}
        >
          <span style={{color: theme.accent}}>{currentNum}</span>
          <span> / {totalNum}</span>
        </div>
      </div>

      {/* Bottom progress & minimal ink equalizer */}
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              height: 28,
            }}
          >
            {Array.from({length: BAR_COUNT}, (_, i) => {
              const wave =
                0.28 +
                0.72 *
                  Math.abs(
                    Math.sin(frame * 0.2 + i * 0.55) *
                      Math.cos(frame * 0.09 + i * 0.35),
                  );
              return (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: Math.round(6 + wave * 20),
                    borderRadius: 999,
                    background: `linear-gradient(180deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
                    opacity: 0.85,
                  }}
                />
              );
            })}
          </div>

          <span
            dir="ltr"
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 20 : 17,
              color: theme.textMuted,
              fontWeight: 700,
            }}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>

        {/* RTL progress track filling from right to left */}
        <div
          style={{
            width: '100%',
            height: 8,
            borderRadius: 999,
            backgroundColor: 'rgba(26, 34, 48, 0.12)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(270deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
              transform: `scaleX(${progress})`,
              transformOrigin: 'right center',
            }}
          />
        </div>
      </div>
    </div>
  );
};
