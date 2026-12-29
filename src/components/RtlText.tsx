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

export interface TimedSegment {
  text: string;
  startSeconds: number;
  endSeconds: number;
}

/**
 * تقسيم النص العربي إلى وحدات رسومية (Graphemes) للحفاظ على التصاق
 * التشكيل والتنوين بالحروف وعدم تقطيع الحرف عن حركته أثناء الكتابة.
 */
export const splitGraphemes = (text: string): string[] => {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('ar', {granularity: 'grapheme'});
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
};

interface TypewriterCursorProps {
  color: string;
  visible: boolean;
  opacity?: number;
}

const TypewriterCursor: React.FC<TypewriterCursorProps> = ({
  color,
  visible,
  opacity = 1,
}) => {
  if (!visible) {
    return null;
  }

  return (
    <span
      aria-hidden
      style={{
        display: 'inline-block',
        width: '0.09em',
        minWidth: 3,
        maxWidth: 6,
        height: '1.02em',
        marginInlineStart: '0.14em',
        verticalAlign: '-0.14em',
        borderRadius: 999,
        backgroundColor: color,
        boxShadow: `0 0 12px ${color}CC`,
        opacity,
      }}
    />
  );
};

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  endFrame: number;
  style?: React.CSSProperties;
  align?: 'right' | 'center' | 'left';
  cursorColor?: string;
  showCursor?: boolean;
  keepCursorAfterEndFrames?: number;
  accentLastWord?: boolean;
  accentColor?: string;
}

/**
 * تأثير الآلة الكاتبة المتزامن مع الصوت باتجاه RTL:
 * - يحجز مساحة النص الكاملة بشكل مخفي لمنع اهتزاز البطاقة أو القفز الرأسي.
 * - يعرض النص الظاهر كـ text run واحد متصل للحفاظ على اتصال الحروف العربية.
 */
export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  endFrame,
  style,
  align = 'right',
  cursorColor = '#2EE6A6',
  showCursor = true,
  keepCursorAfterEndFrames = 20,
  accentLastWord = false,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const fullText = text.trim();
  const graphemes = React.useMemo(() => splitGraphemes(fullText), [fullText]);
  const total = graphemes.length;

  const lastSpaceIdx = React.useMemo(() => {
    if (!accentLastWord || !accentColor) return -1;
    for (let i = graphemes.length - 1; i >= 0; i--) {
      if (/\s/.test(graphemes[i])) return i;
    }
    return -1;
  }, [graphemes, accentLastWord, accentColor]);

  const safeEnd = Math.max(startFrame + 1, endFrame);
  const progress = interpolate(frame, [startFrame, safeEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visibleCount = Math.min(total, Math.round(progress * total));

  const isTyping = frame >= startFrame && frame < safeEnd;
  const isLingering =
    frame >= safeEnd && frame <= safeEnd + keepCursorAfterEndFrames;
  const cursorVisible = showCursor && (isTyping || isLingering);
  const cursorOpacity = isTyping
    ? 0.96
    : Math.floor((frame - safeEnd) / 7) % 2 === 0
      ? 0.92
      : 0.12;

  const renderGhost = () => {
    if (lastSpaceIdx >= 0 && accentColor) {
      return (
        <>
          <span>{graphemes.slice(0, lastSpaceIdx + 1).join('')}</span>
          <span>{graphemes.slice(lastSpaceIdx + 1).join('')}</span>
        </>
      );
    }
    return fullText;
  };

  const renderVisible = () => {
    if (visibleCount <= 0) return null;
    if (lastSpaceIdx >= 0 && accentColor && visibleCount > lastSpaceIdx + 1) {
      return (
        <>
          <span>{graphemes.slice(0, lastSpaceIdx + 1).join('')}</span>
          <span style={{color: accentColor}}>
            {graphemes.slice(lastSpaceIdx + 1, visibleCount).join('')}
          </span>
        </>
      );
    }
    return graphemes.slice(0, visibleCount).join('');
  };

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'relative',
        width: '100%',
        textAlign: align,
        letterSpacing: 0,
        ...style,
      }}
    >
      <div aria-hidden style={{visibility: 'hidden'}}>
        {renderGhost()}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          textAlign: align,
          letterSpacing: 0,
        }}
      >
        {renderVisible()}
        <TypewriterCursor
          color={cursorColor}
          visible={cursorVisible}
          opacity={cursorOpacity}
        />
      </div>
    </div>
  );
};

interface SegmentedTypewriterTextProps {
  segments: TimedSegment[];
  style?: React.CSSProperties;
  align?: 'right' | 'center' | 'left';
  cursorColor?: string;
  showCursor?: boolean;
  keepCursorAfterEndFrames?: number;
}

/**
 * آلة كاتبة متعددة المقاطع للفقرات الإخبارية بحيث يبدأ كل جزء
 * في اللحظة الزمنية التي ينطقها المذيع في ملف الصوت.
 */
export const SegmentedTypewriterText: React.FC<SegmentedTypewriterTextProps> = ({
  segments,
  style,
  align = 'right',
  cursorColor = '#2EE6A6',
  showCursor = true,
  keepCursorAfterEndFrames = 26,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const prepared = React.useMemo(
    () =>
      segments.map((seg) => ({
        ...seg,
        graphemes: splitGraphemes(seg.text),
      })),
    [segments],
  );

  const fullText = React.useMemo(
    () => segments.map((s) => s.text).join(''),
    [segments],
  );

  let visibleCombined = '';
  let anyActive = false;
  let startedAny = false;
  let lastEndFrame = 0;
  let firstStartFrame = Infinity;

  for (const seg of prepared) {
    const startFrame = Math.round(seg.startSeconds * fps);
    const endFrame = Math.max(startFrame + 1, Math.round(seg.endSeconds * fps));
    firstStartFrame = Math.min(firstStartFrame, startFrame);
    lastEndFrame = Math.max(lastEndFrame, endFrame);

    if (frame >= startFrame) {
      startedAny = true;
      const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const count = Math.min(
        seg.graphemes.length,
        Math.round(progress * seg.graphemes.length),
      );
      visibleCombined += seg.graphemes.slice(0, count).join('');
      if (frame < endFrame) {
        anyActive = true;
      }
    }
  }

  const isWaitingBetweenSegments =
    startedAny && !anyActive && frame < lastEndFrame;
  const isLingeringAfterEnd =
    startedAny &&
    frame >= lastEndFrame &&
    frame <= lastEndFrame + keepCursorAfterEndFrames;
  const cursorVisible =
    showCursor &&
    startedAny &&
    (anyActive || isWaitingBetweenSegments || isLingeringAfterEnd);
  const cursorOpacity = anyActive
    ? 0.96
    : Math.floor((frame - Math.max(0, Math.floor(firstStartFrame))) / 8) % 2 === 0
      ? 0.9
      : 0.14;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'relative',
        width: '100%',
        textAlign: align,
        letterSpacing: 0,
        ...style,
      }}
    >
      <div aria-hidden style={{visibility: 'hidden'}}>
        {fullText}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          textAlign: align,
          letterSpacing: 0,
        }}
      >
        {visibleCombined}
        <TypewriterCursor
          color={cursorColor}
          visible={cursorVisible}
          opacity={cursorOpacity}
        />
      </div>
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
