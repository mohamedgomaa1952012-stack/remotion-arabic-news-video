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
import {
  type CharacterRole,
  WhiteboardCharacter,
} from '../components/WhiteboardCharacter';
import {WhiteboardIllustration} from '../components/WhiteboardIllustration';

const ROLE_BY_ILLUSTRATION: Record<string, CharacterRole> = {
  sports: 'athlete',
  airport_music: 'traveler',
  politics: 'official',
  world_strike: 'reporter',
  economy_weather: 'analyst',
};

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
  const cardScale = interpolate(cardProgress, [0, 1], [0.95, 1]);
  const cardOpacity = interpolate(cardProgress, [0, 0.7, 1], [0, 0.92, 1]);

  const accentColor = index % 2 === 0 ? theme.accent : theme.accentSecondary;
  const secondaryColor = index % 2 === 0 ? theme.accentSecondary : theme.accent;

  const titleStart = data.titleCue
    ? Math.round(data.titleCue.startSeconds * fps)
    : 6;
  const titleEnd = data.titleCue
    ? Math.round(data.titleCue.endSeconds * fps)
    : Math.max(titleStart + 20, Math.floor(durationInFrames * 0.16));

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

  const characterRole: CharacterRole =
    (data.illustration && ROLE_BY_ILLUSTRATION[data.illustration]) || 'presenter';
  const speakingRanges = [
    ...(data.titleCue ? [data.titleCue] : []),
    ...bodySegments.map((s) => ({
      startSeconds: s.startSeconds,
      endSeconds: s.endSeconds,
    })),
  ];

  const defaultPointGap = Math.floor(
    (durationInFrames * 0.55) / Math.max(1, data.points.length),
  );
  const pointBaseFrame = Math.min(28, Math.floor(durationInFrames * 0.24));

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: isPortrait ? '155px 54px 175px' : '82px 110px',
      }}
    >
      {/* Crisp whiteboard RTL content card */}
      <div
        style={{
          width: '100%',
          maxWidth: isPortrait ? 960 : 1520,
          opacity: cardOpacity,
          transform: `scale(${cardScale})`,
          borderRadius: isPortrait ? 38 : 32,
          padding: isPortrait ? '42px 42px' : '46px 56px',
          backgroundColor: '#FFFFFF',
          border: `3px solid ${theme.textPrimary}1F`,
          boxShadow: '0 22px 54px rgba(26, 34, 48, 0.09)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top RTL marker edge strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            left: 0,
            height: 7,
            background: `linear-gradient(270deg, ${accentColor} 0%, ${secondaryColor} 60%, transparent 100%)`,
          }}
        />

        {/* Subtle scene index watermark on far top-left */}
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            top: isPortrait ? 28 : 20,
            left: isPortrait ? 34 : 42,
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 88 : 112,
            fontWeight: 900,
            lineHeight: 1,
            color: 'rgba(26, 34, 48, 0.07)',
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
            gap: isPortrait ? 24 : 48,
            position: 'relative',
          }}
        >
          {/* Whiteboard illustration + animated character row */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: isPortrait ? 'stretch' : 'center',
              gap: isPortrait ? 20 : 20,
              minWidth: isPortrait ? undefined : 540,
              maxWidth: isPortrait ? undefined : 580,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 20,
              }}
            >
              <WhiteboardCharacter
                role={characterRole}
                accent={accentColor}
                secondary={secondaryColor}
                ink={theme.textPrimary}
                speakingRanges={speakingRanges}
                variant="badge"
                size={isPortrait ? 112 : 114}
              />

              <RevealBlock startFrame={6} offsetY={12}>
                <div
                  style={{
                    padding: isPortrait ? '10px 24px' : '9px 22px',
                    borderRadius: 999,
                    backgroundColor: `${accentColor}1A`,
                    border: `2px solid ${accentColor}66`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span
                    style={{
                      fontFamily: HEADING_FONT,
                      fontSize: isPortrait ? 27 : 23,
                      fontWeight: 800,
                      color: accentColor,
                      letterSpacing: 0,
                    }}
                  >
                    {data.badge}
                  </span>
                </div>
              </RevealBlock>
            </div>

            {data.illustration && (
              <WhiteboardIllustration
                kind={data.illustration}
                accent={accentColor}
                secondary={secondaryColor}
                ink={theme.textPrimary}
                width={isPortrait ? 876 : 560}
                height={isPortrait ? 350 : 280}
              />
            )}
          </div>

          {/* RTL Typography block */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'right',
              gap: isPortrait ? 22 : 18,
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
              keepCursorAfterEndFrames={10}
              style={{
                fontFamily: HEADING_FONT,
                fontSize: isPortrait ? 56 : 52,
                fontWeight: 900,
                lineHeight: 1.32,
                color: theme.textPrimary,
              }}
            />

            <AccentRule
              color={accentColor}
              secondaryColor={secondaryColor}
              width={isPortrait ? 150 : 170}
              height={5}
              startFrame={Math.max(8, titleStart + 6)}
              align="right"
            />

            <SegmentedTypewriterText
              segments={bodySegments}
              align="right"
              cursorColor={accentColor}
              keepCursorAfterEndFrames={22}
              style={{
                fontFamily: BODY_FONT,
                fontSize: isPortrait ? 35 : 28,
                fontWeight: 700,
                lineHeight: 1.68,
                color: theme.textMuted,
              }}
            />

            {/* Animated key-point chips synced with narration */}
            {data.points.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                  marginTop: 6,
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
                  const pX = interpolate(pProgress, [0, 1], [24, 0]);
                  const pOpacity = interpolate(pProgress, [0, 0.7, 1], [0, 0.9, 1]);

                  return (
                    <div
                      key={`${point}-${pIdx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: isPortrait ? '11px 22px' : '9px 18px',
                        borderRadius: 999,
                        backgroundColor: `${accentColor}12`,
                        border: `2px solid ${accentColor}55`,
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
                          flexShrink: 0,
                        }}
                      />
                      <TypewriterText
                        text={point}
                        startFrame={pStart + 2}
                        endFrame={pStart + 20}
                        align="right"
                        showCursor={false}
                        style={{
                          width: 'auto',
                          whiteSpace: 'nowrap',
                          fontFamily: BODY_FONT,
                          fontSize: isPortrait ? 25 : 21,
                          fontWeight: 800,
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
