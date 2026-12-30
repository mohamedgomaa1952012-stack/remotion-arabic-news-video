import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimeRange, VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {AccentRule, RevealBlock, TypewriterText} from '../components/RtlText';
import {WhiteboardCharacter} from '../components/WhiteboardCharacter';
import {WhiteboardIllustration} from '../components/WhiteboardIllustration';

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
    : Math.max(titleStart + 20, Math.round(durationInFrames * 0.45));
  const subtitleStart = subtitleCue
    ? Math.round(subtitleCue.startSeconds * fps)
    : Math.round(durationInFrames * 0.48);
  const subtitleEnd = subtitleCue
    ? Math.round(subtitleCue.endSeconds * fps)
    : Math.max(subtitleStart + 20, Math.round(durationInFrames * 0.9));
  const ctaStart =
    ctaStartSeconds !== undefined
      ? Math.round(ctaStartSeconds * fps)
      : Math.round(durationInFrames * 0.65);

  const ctaProgress = spring({
    frame: frame - ctaStart,
    fps,
    config: {damping: 12, stiffness: 150},
  });
  const ctaPulse = 1 + 0.03 * Math.sin(frame * 0.16);
  const speakingRanges: TimeRange[] = [
    ...(titleCue ? [titleCue] : []),
    ...(subtitleCue ? [subtitleCue] : []),
  ];

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: isPortrait ? '150px 64px 170px' : '80px 140px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: isPortrait ? 28 : 22,
          width: '100%',
          maxWidth: isPortrait ? 900 : 1140,
          padding: isPortrait ? '46px 42px' : '42px 54px',
          borderRadius: 36,
          backgroundColor: '#FFFFFF',
          border: `3px solid ${theme.textPrimary}1F`,
          boxShadow: '0 22px 54px rgba(26, 34, 48, 0.09)',
        }}
      >
        <RevealBlock startFrame={2} offsetY={14}>
          <div
            style={{
              padding: isPortrait ? '10px 28px' : '8px 24px',
              borderRadius: 999,
              backgroundColor: `${theme.accentSecondary}1A`,
              border: `2px solid ${theme.accentSecondary}66`,
            }}
          >
            <span
              style={{
                fontFamily: HEADING_FONT,
                fontSize: isPortrait ? 27 : 22,
                fontWeight: 800,
                color: theme.accentSecondary,
                letterSpacing: 0,
              }}
            >
              {badge}
            </span>
          </div>
        </RevealBlock>

        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isPortrait ? 20 : 28,
          }}
        >
          <WhiteboardCharacter
            role="outro_host"
            accent={theme.accent}
            secondary={theme.accentSecondary}
            ink={theme.textPrimary}
            speakingRanges={speakingRanges}
            variant="full"
            size={isPortrait ? 204 : 180}
          />
          <WhiteboardIllustration
            kind="outro"
            accent={theme.accent}
            secondary={theme.accentSecondary}
            ink={theme.textPrimary}
            width={isPortrait ? 580 : 510}
            height={isPortrait ? 248 : 220}
          />
        </div>

        <TypewriterText
          text={title}
          startFrame={titleStart}
          endFrame={titleEnd}
          align="center"
          accentLastWord
          accentColor={theme.accent}
          cursorColor={theme.accent}
          keepCursorAfterEndFrames={10}
          style={{
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 64 : 62,
            fontWeight: 900,
            lineHeight: 1.32,
            color: theme.textPrimary,
          }}
        />

        <AccentRule
          color={theme.accentSecondary}
          secondaryColor={theme.accent}
          width={isPortrait ? 190 : 210}
          height={5}
          startFrame={Math.max(8, titleStart)}
          align="center"
        />

        <div style={{width: '100%', maxWidth: isPortrait ? 760 : 880}}>
          <TypewriterText
            text={subtitle}
            startFrame={subtitleStart}
            endFrame={subtitleEnd}
            align="center"
            cursorColor={theme.accentSecondary}
            keepCursorAfterEndFrames={24}
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 34 : 28,
              fontWeight: 700,
              lineHeight: 1.65,
              color: theme.textMuted,
              letterSpacing: 0,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 8,
            opacity: Math.max(0, Math.min(1, ctaProgress)),
            transform: `scale(${Math.max(0.75, ctaProgress) * ctaPulse})`,
            padding: isPortrait ? '20px 52px' : '16px 44px',
            borderRadius: 999,
            background: `linear-gradient(270deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
            boxShadow: `0 12px 30px ${theme.accent}38`,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 34 : 28,
              fontWeight: 900,
              color: '#FFFFFF',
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
