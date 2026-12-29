import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {AccentRule, AnimatedWords, RevealBlock} from '../components/RtlText';

interface IntroSceneProps {
  badge: string;
  title: string;
  subtitle: string;
  theme: VideoProps['theme'];
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  badge,
  title,
  subtitle,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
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

        <AnimatedWords
          text={title}
          startFrame={5}
          staggerFrames={4}
          align="center"
          accentLastWord
          accentColor={theme.accentSecondary}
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
          startFrame={16}
          align="center"
        />

        <RevealBlock startFrame={20} offsetY={20}>
          <p
            style={{
              margin: 0,
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 38 : 32,
              fontWeight: 500,
              lineHeight: 1.65,
              color: theme.textMuted,
              maxWidth: isPortrait ? 800 : 940,
              letterSpacing: 0,
            }}
          >
            {subtitle}
          </p>
        </RevealBlock>
      </div>
    </AbsoluteFill>
  );
};
