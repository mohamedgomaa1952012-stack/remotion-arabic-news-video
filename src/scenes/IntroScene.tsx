import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimeRange, VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {AccentRule, TypewriterText} from '../components/RtlText';

interface IntroSceneProps {
  badge: string;
  title: string;
  subtitle: string;
  titleCue?: TimeRange;
  subtitleCue?: TimeRange;
  theme: VideoProps['theme'];
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  badge,
  title,
  subtitle,
  titleCue,
  subtitleCue,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;

  const badgeScale = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 160},
  });
  const floatY = Math.sin(frame * 0.05) * 6;
  const ringOpacity = interpolate(frame, [0, 18], [0, 0.7], {
    extrapolateRight: 'clamp',
  });

  const titleStart = titleCue
    ? Math.round(titleCue.startSeconds * fps)
    : Math.round(0.2 * fps);
  const titleEnd = titleCue
    ? Math.round(titleCue.endSeconds * fps)
    : Math.max(titleStart + 20, Math.round(durationInFrames * 0.42));
  const subtitleStart = subtitleCue
    ? Math.round(subtitleCue.startSeconds * fps)
    : Math.round(durationInFrames * 0.34);
  const subtitleEnd = subtitleCue
    ? Math.round(subtitleCue.endSeconds * fps)
    : Math.max(subtitleStart + 24, Math.round(durationInFrames * 0.78));

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: isPortrait ? '0 76px' : '0 160px',
      }}
    >
      {/* Subtle hero glow halo behind headline */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 680 : 820,
          height: isPortrait ? 680 : 480,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.accent}22 0%, transparent 68%)`,
          opacity: ringOpacity,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: isPortrait ? 34 : 26,
          maxWidth: isPortrait ? 920 : 1260,
          transform: `translate3d(0, ${floatY}px, 0)`,
        }}
      >
        <div
          style={{
            transform: `scale(${badgeScale})`,
            padding: isPortrait ? '14px 32px' : '11px 28px',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.accent}26 0%, ${theme.accentSecondary}22 100%)`,
            border: `1.5px solid ${theme.accent}70`,
            boxShadow: `0 10px 30px ${theme.accent}22`,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 28 : 24,
              fontWeight: 700,
              color: theme.accent,
              letterSpacing: 0,
            }}
          >
            {badge}
          </span>
        </div>

        <TypewriterText
          text={title}
          startFrame={titleStart}
          endFrame={titleEnd}
          align="center"
          accentLastWord
          accentColor={theme.accentSecondary}
          cursorColor={theme.accent}
          keepCursorAfterEndFrames={12}
          style={{
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 86 : 82,
            fontWeight: 900,
            lineHeight: 1.28,
            color: theme.textPrimary,
            textShadow: '0 10px 32px rgba(0,0,0,0.45)',
          }}
        />

        <AccentRule
          color={theme.accent}
          secondaryColor={theme.accentSecondary}
          width={isPortrait ? 210 : 240}
          height={6}
          startFrame={Math.max(8, titleStart + 8)}
          align="center"
        />

        <div style={{width: '100%', maxWidth: isPortrait ? 800 : 940}}>
          <TypewriterText
            text={subtitle}
            startFrame={subtitleStart}
            endFrame={subtitleEnd}
            align="center"
            cursorColor={theme.accentSecondary}
            keepCursorAfterEndFrames={24}
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 38 : 32,
              fontWeight: 500,
              lineHeight: 1.65,
              color: theme.textMuted,
              letterSpacing: 0,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
