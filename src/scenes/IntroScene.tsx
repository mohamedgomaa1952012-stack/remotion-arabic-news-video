import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimeRange, VideoProps} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';
import {AccentRule, TypewriterText} from '../components/RtlText';
import {WhiteboardCharacter} from '../components/WhiteboardCharacter';
import {WhiteboardIllustration} from '../components/WhiteboardIllustration';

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
  const floatY = Math.sin(frame * 0.06) * 5;

  const titleStart = titleCue
    ? Math.round(titleCue.startSeconds * fps)
    : Math.round(0.2 * fps);
  const titleEnd = titleCue
    ? Math.round(titleCue.endSeconds * fps)
    : Math.max(titleStart + 18, Math.round(durationInFrames * 0.42));
  const subtitleStart = subtitleCue
    ? Math.round(subtitleCue.startSeconds * fps)
    : Math.round(durationInFrames * 0.34);
  const subtitleEnd = subtitleCue
    ? Math.round(subtitleCue.endSeconds * fps)
    : Math.max(subtitleStart + 20, Math.round(durationInFrames * 0.78));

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
          gap: isPortrait ? 32 : 24,
          width: '100%',
          maxWidth: isPortrait ? 920 : 1220,
          padding: isPortrait ? '50px 44px' : '44px 60px',
          borderRadius: 36,
          backgroundColor: '#FFFFFF',
          border: `3px solid ${theme.textPrimary}1F`,
          boxShadow: '0 22px 54px rgba(26, 34, 48, 0.09)',
          transform: `translate3d(0, ${floatY}px, 0)`,
        }}
      >
        <div
          style={{
            transform: `scale(${badgeScale})`,
            padding: isPortrait ? '12px 30px' : '9px 26px',
            borderRadius: 999,
            backgroundColor: `${theme.accent}1A`,
            border: `2px solid ${theme.accent}66`,
          }}
        >
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: isPortrait ? 28 : 23,
              fontWeight: 800,
              color: theme.accent,
              letterSpacing: 0,
            }}
          >
            {badge}
          </span>
        </div>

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
            role="presenter"
            accent={theme.accent}
            secondary={theme.accentSecondary}
            ink={theme.textPrimary}
            speakingRanges={speakingRanges}
            variant="full"
            size={isPortrait ? 210 : 185}
          />
          <WhiteboardIllustration
            kind="intro"
            accent={theme.accent}
            secondary={theme.accentSecondary}
            ink={theme.textPrimary}
            width={isPortrait ? 600 : 540}
            height={isPortrait ? 255 : 225}
          />
        </div>

        <TypewriterText
          text={title}
          startFrame={titleStart}
          endFrame={titleEnd}
          align="center"
          accentLastWord
          accentColor={theme.accentSecondary}
          cursorColor={theme.accent}
          keepCursorAfterEndFrames={10}
          style={{
            fontFamily: HEADING_FONT,
            fontSize: isPortrait ? 70 : 68,
            fontWeight: 900,
            lineHeight: 1.32,
            color: theme.textPrimary,
          }}
        />

        <AccentRule
          color={theme.accent}
          secondaryColor={theme.accentSecondary}
          width={isPortrait ? 200 : 220}
          height={6}
          startFrame={Math.max(6, titleStart + 6)}
          align="center"
        />

        <div style={{width: '100%', maxWidth: isPortrait ? 780 : 900}}>
          <TypewriterText
            text={subtitle}
            startFrame={subtitleStart}
            endFrame={subtitleEnd}
            align="center"
            cursorColor={theme.accentSecondary}
            keepCursorAfterEndFrames={18}
            style={{
              fontFamily: BODY_FONT,
              fontSize: isPortrait ? 35 : 29,
              fontWeight: 700,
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
