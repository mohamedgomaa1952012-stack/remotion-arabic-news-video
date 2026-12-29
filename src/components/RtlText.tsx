import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface AnimatedWordsProps {
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
  align?: 'right' | 'center' | 'left';
  accentLastWord?: boolean;
  accentColor?: string;
}

/**
 * حركة كلمات عربية سليمة باتجاه RTL:
 * نُقسّم النص حسب الكلمات فقط (المسافات) وليس حسب الحروف
 * للحفاظ على اتصال الحروف العربية وتشكيلها بشكل مثالي.
 */
export const AnimatedWords: React.FC<AnimatedWordsProps> = ({
  text,
  startFrame = 0,
  staggerFrames = 4,
  style,
  align = 'center',
  accentLastWord = false,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.trim().split(/\s+/).filter(Boolean);

  const justifyContent =
    align === 'right' ? 'flex-start' : align === 'left' ? 'flex-end' : 'center';

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent,
        columnGap: '0.26em',
        rowGap: '0.08em',
        textAlign: align,
        letterSpacing: 0,
        ...style,
      }}
    >
      {words.map((word, index) => {
        const delay = startFrame + index * staggerFrames;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: {damping: 16, stiffness: 150, mass: 0.75},
        });
        const translateY = interpolate(progress, [0, 1], [34, 0]);
        const opacity = interpolate(progress, [0, 0.7, 1], [0, 0.9, 1]);
        const isLast = index === words.length - 1;

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translate3d(0, ${translateY}px, 0)`,
              color: accentLastWord && isLast && accentColor ? accentColor : undefined,
              letterSpacing: 0,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  startFrame?: number;
  offsetY?: number;
  style?: React.CSSProperties;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  startFrame = 0,
  offsetY = 26,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 18, stiffness: 130, mass: 0.85},
  });
  const translateY = interpolate(progress, [0, 1], [offsetY, 0]);
  const opacity = interpolate(progress, [0, 0.65, 1], [0, 0.85, 1]);

  return (
    <div
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface AccentRuleProps {
  color: string;
  secondaryColor?: string;
  width?: number;
  height?: number;
  startFrame?: number;
  align?: 'center' | 'right';
}

/**
 * خط تزييني ينمو من اليمين إلى اليسار (مناسب لحركة RTL).
 */
export const AccentRule: React.FC<AccentRuleProps> = ({
  color,
  secondaryColor,
  width = 180,
  height = 5,
  startFrame = 8,
  align = 'center',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 20, stiffness: 120},
  });

  const gradient = secondaryColor
    ? `linear-gradient(270deg, ${color} 0%, ${secondaryColor} 100%)`
    : color;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: height,
        background: gradient,
        boxShadow: `0 0 18px ${color}66`,
        transform: `scaleX(${Math.max(0, Math.min(1, progress))})`,
        transformOrigin: align === 'center' ? 'center center' : 'right center',
      }}
    />
  );
};
