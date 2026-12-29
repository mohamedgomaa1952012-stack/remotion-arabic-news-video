import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {HighlightSceneData, VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {
  AccentRule,
  RevealBlock,
  SegmentedTypewriterText,
  TypewriterText,
} from '../components/RtlText';
import {SceneIconBadge} from '../components/SceneIconBadge';

interface HighlightSceneProps {
  data: HighlightSceneData;
  index: number;
  theme: VideoProps['theme'];
}

export const HighlightScene: React.FC<HighlightSceneProps> = ({
  data,
  index,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;

  const cardProgress = spring({
    frame,
    fps,
    config: {damping: 17, stiffness: 125, mass: 0.9},
  });
  const cardScale = interpolate(cardProgress, [0, 1], [0.94, 1]);
  const cardOpacity = interpolate(cardProgress, [0, 0.7, 1], [0, 0.9, 1]);

  const accentColor = index % 2 === 0 ? theme.accent : theme.accentSecondary;
  const secondaryColor = index % 2 === 0 ? theme.accentSecondary : theme.accent;

  const titleStart = data.titleCue
    ? Math.round(data.titleCue.startSeconds * fps)
    : 7;
  const titleEnd = data.titleCue
    ? Math.round(data.titleCue.endSeconds * fps)
    : Math.max(titleStart + 24, Math.floor(durationInFrames * 0.16));

  const bodySegments =
    data.bodySegments && data.bodySegments.length > 0
      ? data.bodySegments
      : [
          {
            text: data.body,
            startSeconds: Math.max(0.8, (titleEnd + 4) / fps),
            endSeconds: Math.max(2.0, (durationInFrames - fps * 0.8) / fps),
          },
        ];

  const defaultPointGap = Math.floor(
    (durationInFrames * 0.55) / Math.max(1, data.points.length),
  );
  const pointBaseFrame = Math.min(34, Math.floor(durationInFrames * 0.24));

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: isPortrait ? '0 64px' : '0 130px',
      }}
    >
      {/* Glassmorphic RTL content card */}
      <div
        style={{
          width: '100%',
          maxWidth: isPortrait ? 950 : 1440,
          opacity: cardOpacity,
          transform: `scale(${cardScale})`,
          borderRadius: isPortrait ? 44 : 38,
          padding: isPortrait ? '64px 56px' : '64px 76px',
          background:
            'linear-gradient(150deg, rgba(16, 33, 56, 0.9) 0%, rgba(9, 21, 38, 0.86) 100%)',
          border: `1.5px solid rgba(255,255,255,0.14)`,
          boxShadow: `0 28px 80px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.16)`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top RTL accent edge strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            left: 0,
            height: 5,
            background: `linear-gradient(270deg, ${accentColor} 0%, ${secondaryColor} 55%, transparent 100%)`,
          }}
        />

        {/* Decorative subtle scene index watermark on far top-left */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            top: isPortrait ? 44 : 26,
            left: isPortrait ? 44 : 52,
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 120 : 156,
            fontWeight: 900,
            lineHeight: 1,
            color: 'rgba(255,255,255,0.05)',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            alignItems: isPortrait ? 'stretch' : 'center',
            gap: isPortrait ? 40 : 64,
            position: 'relative',
          }}
        >
          {/* Icon + badge column */}
          <div
            style={{
              display: 'flex',
              flexDirection: isPortrait ? 'row' : 'column',
              alignItems: 'center',
              justifyContent: isPortrait ? 'flex-start' : 'center',
              gap: 24,
              minWidth: isPortrait ? undefined : 220,
            }}
          >
            <RevealBlock startFrame={4} offsetY={18}>
              <SceneIconBadge
                icon={data.icon}
                color={accentColor}
                secondaryColor={secondaryColor}
                size={isPortrait ? 98 : 128}
              />
            </RevealBlock>

            <RevealBlock startFrame={8} offsetY={14}>
              <div
                style={{
                  padding: isPortrait ? '10px 24px' : '9px 22px',
                  borderRadius: 999,
                  backgroundColor: `${accentColor}1F`,
                  border: `1px solid ${accentColor}66`,
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    fontFamily: HEADING_FONT,
                    fontSize: isPortrait ? 26 : 22,
                    fontWeight: 700,
                    color: accentColor,
                    letterSpacing: 0,
                  }}
                >
                  {data.badge}
                </span>
              </div>
            </RevealBlock>
          </div>

          {/* RTL Typography block */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'right',
              gap: isPortrait ? 28 : 22,
            }}
          >
            <TypewriterText
              text={data.title}
              startFrame={titleStart}
              endFrame={titleEnd}
              align="right"
              accentLastWord
              accentColor={accentColor}
              cursorColor={accentColor}
              keepCursorAfterEndFrames={12}
              style={{
                fontFamily: HEADING_FONT,
                fontSize: isPortrait ? 66 : 62,
                fontWeight: 800,
                lineHeight: 1.3,
                color: theme.textPrimary,
              }}
            />

            <AccentRule
              color={accentColor}
              secondaryColor={secondaryColor}
              width={isPortrait ? 160 : 180}
              height={5}
              startFrame={Math.max(10, titleStart + 8)}
              align="right"
            />

            <SegmentedTypewriterText
              segments={bodySegments}
              align="right"
              cursorColor={accentColor}
              keepCursorAfterEndFrames={28}
              style={{
                fontFamily: BODY_FONT,
                fontSize: isPortrait ? 38 : 31,
                fontWeight: 500,
                lineHeight: 1.72,
                color: theme.textMuted,
              }}
            />

            {/* Animated key-point chips synced with narration */}
            {data.points.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 16,
                  marginTop: 10,
                }}
              >
                {data.points.map((point, pIdx) => {
                  const pStart =
                    data.pointStartSeconds?.[pIdx] !== undefined
                      ? Math.round(data.pointStartSeconds[pIdx] * fps)
                      : pointBaseFrame + pIdx * defaultPointGap;
                  const pProgress = spring({
                    frame: frame - pStart,
                    fps,
                    config: {damping: 15, stiffness: 160},
                  });
                  const pX = interpolate(pProgress, [0, 1], [28, 0]);
                  const pOpacity = interpolate(pProgress, [0, 0.7, 1], [0, 0.9, 1]);

                  return (
                    <div
                      key={`${point}-${pIdx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: isPortrait ? '14px 26px' : '11px 22px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(255,255,255,0.06)',
                        border: `1px solid ${accentColor}44`,
                        opacity: pOpacity,
                        transform: `translate3d(${pX}px, 0, 0)`,
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: secondaryColor,
                          boxShadow: `0 0 10px ${secondaryColor}`,
                          flexShrink: 0,
                        }}
                      />
                      <TypewriterText
                        text={point}
                        startFrame={pStart + 2}
                        endFrame={pStart + 24}
                        align="right"
                        showCursor={false}
                        style={{
                          width: 'auto',
                          whiteSpace: 'nowrap',
                          fontFamily: BODY_FONT,
                          fontSize: isPortrait ? 28 : 23,
                          fontWeight: 700,
                          color: theme.textPrimary,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
