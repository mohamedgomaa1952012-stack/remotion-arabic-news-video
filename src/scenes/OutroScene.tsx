import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimeRange, VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {AccentRule, RevealBlock, TypewriterText} from '../components/RtlText';

interface OutroSceneProps {
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  titleCue?: TimeRange;
  subtitleCue?: TimeRange;
  ctaStartSeconds?: number;
  theme: VideoProps['theme'];
}

export const OutroScene: React.FC<OutroSceneProps> = ({
  badge,
  title,
  subtitle,
  cta,
  titleCue,
  subtitleCue,
  ctaStartSeconds,
  theme,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;

  const titleStart = titleCue
    ? Math.round(titleCue.startSeconds * fps)
    : Math.round(0.3 * fps);
  const titleEnd = titleCue
    ? Math.round(titleCue.endSeconds * fps)
    : Math.max(titleStart + 24, Math.round(durationInFrames * 0.45));
  const subtitleStart = subtitleCue
    ? Math.round(subtitleCue.startSeconds * fps)
    : Math.round(durationInFrames * 0.48);
  const subtitleEnd = subtitleCue
    ? Math.round(subtitleCue.endSeconds * fps)
    : Math.max(subtitleStart + 24, Math.round(durationInFrames * 0.9));
  const ctaStart =
    ctaStartSeconds !== undefined
      ? Math.round(ctaStartSeconds * fps)
      : Math.round(durationInFrames * 0.65);

  const ctaProgress = spring({
    frame: frame - ctaStart,
    fps,
    config: {damping: 12, stiffness: 150},
  });
  const ctaPulse = 1 + 0.03 * Math.sin(frame * 0.14);
  const ringExpand = interpolate(frame % 60, [0, 60], [0.9, 1.38]);
  const ringAlpha = interpolate(frame % 60, [0, 60], [0.5, 0]);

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
      {/* Pulsing rings behind emblem */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 520 : 480,
          height: isPortrait ? 520 : 480,
          borderRadius: '50%',
          border: `2px solid ${theme.accent}`,
          opacity: ringAlpha * 0.65,
          transform: `scale(${ringExpand})`,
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
          maxWidth: isPortrait ? 900 : 1180,
        }}
      >
        <RevealBlock startFrame={2} offsetY={16}>
          <div
            style={{
              padding: isPortrait ? '12px 28px' : '10px 24px',
              borderRadius: 999,
              backgroundColor: `${theme.accentSecondary}1E`,
              border: `1.5px solid ${theme.accentSecondary}66`,
            }}
          >
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: isPortrait ? 28 : 24,
                fontWeight: 700,
                color: theme.accentSecondary,
                letterSpacing: 0,
              }}
            >
              {badge}
            </span>
          </div>
        </RevealBlock>

        <TypewriterText
          text={title}
          startFrame={titleStart}
          endFrame={titleEnd}
          align="center"
          accentLastWord
          accentColor={theme.accent}
          cursorColor={theme.accent}
          keepCursorAfterEndFrames={12}
          style={{
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 82 : 76,
            fontWeight: 900,
            lineHeight: 1.3,
            color: theme.textPrimary,
          }}
        />

        <AccentRule
          color={theme.accentSecondary}
          secondaryColor={theme.accent}
          width={isPortrait ? 200 : 220}
          height={5}
          startFrame={Math.max(10, titleStart)}
          align="center"
        />

        <div style={{width: '100%', maxWidth: isPortrait ? 780 : 900}}>
          <TypewriterText
            text={subtitle}
            startFrame={subtitleStart}
            endFrame={subtitleEnd}
            align="center"
            cursorColor={theme.accentSecondary}
            keepCursorAfterEndFrames={30}
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 36 : 30,
              fontWeight: 500,
              lineHeight: 1.68,
              color: theme.textMuted,
              letterSpacing: 0,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 12,
            opacity: Math.max(0, Math.min(1, ctaProgress)),
            transform: `scale(${Math.max(0.75, ctaProgress) * ctaPulse})`,
            padding: isPortrait ? '22px 54px' : '18px 46px',
            borderRadius: 999,
            background: `linear-gradient(270deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
            boxShadow: `0 18px 48px ${theme.accent}44`,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 36 : 30,
              fontWeight: 800,
              color: '#06111F',
              letterSpacing: 0,
            }}
          >
            {cta}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
