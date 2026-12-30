import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {IllustrationKey} from '../config';
import {BODY_FONT, HEADING_FONT} from '../fonts';

export type WhiteboardSceneKind = 'intro' | 'outro' | IllustrationKey;

interface WhiteboardIllustrationProps {
  kind: WhiteboardSceneKind;
  accent: string;
  secondary: string;
  ink?: string;
  width?: number;
  height?: number;
}

const useDrawProgress = (startSec: number, durationSec: number): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.max(startFrame + 1, Math.round((startSec + durationSec) * fps));
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

const usePopProgress = (startSec: number): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({
    frame: frame - Math.round(startSec * fps),
    fps,
    config: {damping: 14, stiffness: 140, mass: 0.8},
  });
};

const strokeDraw = (progress: number): React.SVGProps<SVGPathElement> => ({
  pathLength: 1,
  strokeDasharray: 1,
  strokeDashoffset: Math.max(0, 1 - progress),
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

const RED_MARKER = '#DC2626';
const BLUE_MARKER = '#2563EB';
const PAPER_FILL = '#FFFDF8';

export const WhiteboardIllustration: React.FC<WhiteboardIllustrationProps> = ({
  kind,
  accent,
  secondary,
  ink = '#1E293B',
  width = 560,
  height = 240,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Shared animation timings driven by current scene voiceover cues
  const p1 = useDrawProgress(0.2, 1.4);
  const p2 = useDrawProgress(1.5, 1.5);
  const p3 = useDrawProgress(4.0, 1.6);
  const p4 = useDrawProgress(6.2, 1.4);
  const p5 = useDrawProgress(9.0, 1.6);
  const p6 = useDrawProgress(12.2, 1.6);
  const p7 = useDrawProgress(14.3, 1.6);

  const pop1 = usePopProgress(0.3);
  const pop2 = usePopProgress(4.5);
  const pop3 = usePopProgress(6.8);
  const pop4 = usePopProgress(9.4);
  const pop5 = usePopProgress(12.6);
  const pop6 = usePopProgress(14.6);

  const floatSlow = Math.sin(frame / Math.max(1, fps) * 2.2) * 3;
  const wavePulse = 0.65 + 0.35 * Math.sin(frame / Math.max(1, fps) * 5.2);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: width,
        height,
        borderRadius: 24,
        backgroundColor: PAPER_FILL,
        border: `2.5px solid ${ink}26`,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06), inset 0 0 0 2px rgba(255,255,255,0.8)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 16px',
      }}
    >
      {/* Subtle whiteboard grid dots inside sketch canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${ink}1A 1.25px, transparent 1.25px)`,
          backgroundSize: '20px 20px',
          pointerEvents: 'none',
        }}
      />

      {/* Corner doodle tape pieces */}
      <div
        style={{
          position: 'absolute',
          top: -6,
          right: 26,
          width: 46,
          height: 16,
          backgroundColor: `${secondary}44`,
          border: `1px solid ${secondary}66`,
          borderRadius: 3,
          transform: 'rotate(5deg)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -6,
          left: 26,
          width: 46,
          height: 16,
          backgroundColor: `${accent}33`,
          border: `1px solid ${accent}55`,
          borderRadius: 3,
          transform: 'rotate(-5deg)',
        }}
      />

      <svg
        viewBox="0 0 560 220"
        direction="rtl"
        lang="ar"
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'visible',
          direction: 'rtl',
        }}
      >
        {kind === 'intro' && (
          <g>
            {/* Whiteboard newspaper sketch */}
            <g transform={`translate(76, 36)`}>
              <rect
                x="0"
                y="0"
                width="175"
                height="136"
                rx="12"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3.5"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p1}
              />
              <rect
                x="18"
                y="18"
                width="139"
                height="26"
                rx="5"
                fill={`${accent}28`}
                stroke={accent}
                strokeWidth="2.2"
                opacity={pop1}
              />
              <text
                x="88"
                y="37"
                textAnchor="middle"
                fontFamily={HEADING_FONT}
                fontSize="16"
                fontWeight="800"
                fill={ink}
                opacity={pop1}
              >
                حصاد الأخبار
              </text>
              <path d="M22 64 H152 M22 84 H140 M22 104 H122" stroke={ink} strokeWidth="3" opacity="0.7" {...strokeDraw(p2)} />
              <circle cx="144" cy="108" r="10" fill={secondary} opacity={pop1} />
            </g>

            {/* Connecting hand-drawn arrow */}
            <path
              d="M268 104 Q295 88 320 104"
              fill="none"
              stroke={secondary}
              strokeWidth="4"
              {...strokeDraw(p2)}
            />
            <path
              d="M311 94 L323 105 L309 113"
              fill="none"
              stroke={secondary}
              strokeWidth="4"
              {...strokeDraw(p2)}
            />

            {/* Broadcast microphone + sound waves */}
            <g transform={`translate(392, ${36 + floatSlow * 0.6})`}>
              <rect
                x="-20"
                y="10"
                width="40"
                height="68"
                rx="20"
                fill={`${accent}22`}
                stroke={ink}
                strokeWidth="3.5"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p1}
              />
              <path d="M-12 30 H12 M-12 44 H12 M-12 58 H12" stroke={ink} strokeWidth="2.4" opacity="0.65" {...strokeDraw(p2)} />
              <path d="M-36 52 A36 36 0 0 0 36 52" fill="none" stroke={ink} strokeWidth="3.5" {...strokeDraw(p1)} />
              <path d="M0 88 V116 M-28 116 H28" stroke={ink} strokeWidth="3.5" {...strokeDraw(p2)} />

              {/* Animated radio waves */}
              <path
                d="M46 28 Q60 44 46 62"
                fill="none"
                stroke={accent}
                strokeWidth="3.5"
                opacity={p2 * wavePulse}
                strokeLinecap="round"
              />
              <path
                d="M60 16 Q80 44 60 74"
                fill="none"
                stroke={secondary}
                strokeWidth="3.2"
                opacity={p2 * wavePulse * 0.85}
                strokeLinecap="round"
              />
              <path
                d="M-46 28 Q-60 44 -46 62"
                fill="none"
                stroke={accent}
                strokeWidth="3.5"
                opacity={p2 * wavePulse}
                strokeLinecap="round"
              />
              <path
                d="M-60 16 Q-80 44 -60 74"
                fill="none"
                stroke={secondary}
                strokeWidth="3.2"
                opacity={p2 * wavePulse * 0.85}
                strokeLinecap="round"
              />
            </g>

            {/* Quick highlighter baseline */}
            <path d="M84 192 Q280 184 476 192" fill="none" stroke={accent} strokeWidth="5" opacity="0.45" {...strokeDraw(p3)} />
          </g>
        )}

        {kind === 'sports' && (
          <g>
            {/* Beat 1: Match card + soccer ball (0.4s - 6s) */}
            <g transform="translate(20, 26)">
              <rect
                x="0"
                y="0"
                width="165"
                height="164"
                rx="16"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p1}
              />
              <text x="82" y="34" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="16" fontWeight="800" fill={ink} opacity={pop1}>
                الأهلي × الاتحاد
              </text>
              {/* Mini pitch */}
              <rect x="20" y="48" width="124" height="72" rx="8" fill={`${accent}1F`} stroke={accent} strokeWidth="2.5" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
              <path d="M82 48 V120" stroke={accent} strokeWidth="2" {...strokeDraw(p1)} />
              <circle cx="82" cy="84" r="14" fill="none" stroke={accent} strokeWidth="2" opacity={p1} />
              {/* Soccer ball */}
              <g transform={`translate(82, ${84 + floatSlow * 0.5}) scale(${Math.max(0.1, pop1)})`}>
                <circle cx="0" cy="0" r="11" fill="#FFFFFF" stroke={ink} strokeWidth="2.6" />
                <polygon points="0,-5 4,-1 2.5,4 -2.5,4 -4,-1" fill={ink} />
              </g>
              <text x="82" y="146" textAnchor="middle" fontFamily={BODY_FONT} fontSize="14" fontWeight="700" fill={RED_MARKER} opacity={p2}>
                مواجهة الليلة
              </text>
            </g>

            {/* Beat 2: Player jersey + check (6.2s - 11.5s) */}
            <g transform="translate(200, 26)" opacity={interpolate(p4, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect
                x="0"
                y="0"
                width="160"
                height="164"
                rx="16"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
              />
              {/* Simple jersey outline */}
              <path
                d="M52 38 L66 32 Q80 44 94 32 L108 38 L124 58 L110 70 L102 60 V112 H58 V60 L50 70 L36 58 Z"
                fill="#F8FAFC"
                stroke={ink}
                strokeWidth="3"
                {...strokeDraw(p4)}
              />
              {/* Check badge */}
              <circle cx="114" cy="100" r="15" fill={accent} opacity={pop3} />
              <path d="M107 100 L112 105 L121 94" fill="none" stroke="#FFFFFF" strokeWidth="3.5" {...strokeDraw(p4)} />
              <text x="80" y="146" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="14" fontWeight="800" fill={ink} opacity={pop3}>
                فتوح • مستمر
              </text>
            </g>

            {/* Beat 3: Rising YouTube chart + star (12.3s - 18.2s) */}
            <g transform="translate(375, 26)" opacity={interpolate(p6, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect
                x="0"
                y="0"
                width="165"
                height="164"
                rx="16"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
              />
              {/* Rising bars */}
              <rect x="28" y="92" width="22" height={Math.max(2, 30 * pop5)} rx="4" fill={`${secondary}66`} stroke={ink} strokeWidth="2" />
              <rect x="64" y="72" width="22" height={Math.max(2, 50 * pop5)} rx="4" fill={`${secondary}AA`} stroke={ink} strokeWidth="2" />
              <rect x="100" y="42" width="24" height={Math.max(2, 80 * pop5)} rx="4" fill={accent} stroke={ink} strokeWidth="2" />
              <path d="M22 122 H142" stroke={ink} strokeWidth="3" strokeLinecap="round" />
              {/* Play triangle */}
              <polygon points="107,56 120,64 107,72" fill="#FFFFFF" opacity={pop5} />
              {/* Crown / star */}
              <path
                d="M112 20 L116 28 L124 29 L118 35 L119 42 L112 38 L105 42 L106 35 L100 29 L108 28 Z"
                fill={secondary}
                stroke={ink}
                strokeWidth="1.5"
                opacity={pop5}
              />
              <text x="82" y="146" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="14" fontWeight="800" fill={ink} opacity={pop5}>
                تصدّر صلاح
              </text>
            </g>
          </g>
        )}

        {kind === 'airport_music' && (
          <g>
            {/* Beat 1: Airplane + Passport without paper card (0.4s - 13.8s) */}
            <g transform="translate(24, 24)">
              <rect
                x="0"
                y="0"
                width="248"
                height="170"
                rx="16"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p1}
              />
              {/* Flight path dashed arc */}
              <path
                d="M28 74 Q120 18 214 54"
                fill="none"
                stroke={BLUE_MARKER}
                strokeWidth="3"
                strokeDasharray="7 6"
                opacity={p2}
              />
              {/* Airplane icon gliding */}
              <g transform={`translate(${interpolate(p2, [0, 1], [34, 198])}, ${interpolate(p2, [0, 0.5, 1], [68, 34, 52])}) rotate(-10)`}>
                <path
                  d="M-16 0 L4 -4 L18 -14 L12 -2 L22 2 L10 5 L12 14 L2 4 L-12 6 Z"
                  fill={BLUE_MARKER}
                  stroke={ink}
                  strokeWidth="2"
                />
              </g>
              {/* Passport + crossed paper card */}
              <rect x="44" y="88" width="54" height="58" rx="6" fill={`${accent}28`} stroke={ink} strokeWidth="2.8" opacity={pop2} />
              <circle cx="71" cy="112" r="11" fill="none" stroke={ink} strokeWidth="2.2" opacity={pop2} />
              <rect x="128" y="92" width="76" height="48" rx="6" fill="#FEE2E2" stroke={ink} strokeWidth="2.6" opacity={pop2} />
              <path d="M138 108 H194 M138 122 H178" stroke={ink} strokeWidth="2.4" opacity="0.6" />
              {/* Big X canceling paper card */}
              <path d="M136 96 L196 136 M196 96 L136 136" stroke={RED_MARKER} strokeWidth="4.5" {...strokeDraw(p3)} />
              <text x="124" y="158" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop2}>
                إلغاء الكارت في 13 مطاراً
              </text>
            </g>

            {/* Beat 2: Music note + deleted video frame (14.3s - 22.6s) */}
            <g transform="translate(288, 24)" opacity={interpolate(p7, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect
                x="0"
                y="0"
                width="248"
                height="170"
                rx="16"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="3"
              />
              {/* Video frame */}
              <rect x="42" y="34" width="124" height="86" rx="12" fill={`${secondary}22`} stroke={ink} strokeWidth="3" />
              <polygon points="94,60 120,77 94,94" fill={ink} opacity="0.7" />
              {/* Cancel slash circle */}
              <circle cx="104" cy="77" r="34" fill="none" stroke={RED_MARKER} strokeWidth="4.5" opacity={pop6} />
              <path d="M80 53 L128 101" stroke={RED_MARKER} strokeWidth="4.5" {...strokeDraw(p7)} />
              {/* Music note */}
              <g transform={`translate(198, ${44 + floatSlow * 0.6})`}>
                <path d="M0 54 V12 L24 4 V46" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="-7" cy="54" r="8" fill={secondary} stroke={ink} strokeWidth="2.5" />
                <circle cx="17" cy="46" r="8" fill={secondary} stroke={ink} strokeWidth="2.5" />
              </g>
              <text x="124" y="158" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop6}>
                حذف فيديو توضيح أصالة
              </text>
            </g>
          </g>
        )}

        {kind === 'politics' && (
          <g>
            {/* Beat 1: Building + legal document check (0.3s - 8.8s) */}
            <g transform="translate(24, 24)">
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
              {/* Simple house / apartment sketch */}
              <path d="M36 74 L78 40 L120 74 V130 H36 Z" fill={`${accent}1E`} stroke={ink} strokeWidth="3" {...strokeDraw(p1)} />
              <rect x="52" y="82" width="18" height="18" rx="3" fill="#FFFFFF" stroke={ink} strokeWidth="2.4" opacity={pop1} />
              <rect x="86" y="82" width="18" height="18" rx="3" fill="#FFFFFF" stroke={ink} strokeWidth="2.4" opacity={pop1} />
              <rect x="68" y="108" width="20" height="22" fill={secondary} stroke={ink} strokeWidth="2.4" opacity={pop1} />
              {/* Document + checkmark */}
              <rect x="142" y="48" width="70" height="82" rx="8" fill="#FFFFFF" stroke={ink} strokeWidth="2.8" opacity={pop2} />
              <path d="M156 68 H198 M156 84 H198 M156 100 H182" stroke={ink} strokeWidth="2.5" opacity="0.6" />
              <circle cx="198" cy="112" r="15" fill={accent} opacity={pop2} />
              <path d="M191 112 L196 117 L205 106" fill="none" stroke="#FFFFFF" strokeWidth="3.5" {...strokeDraw(p3)} />
              <text x="124" y="158" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop1}>
                قانون التصالح الجديد
              </text>
            </g>

            {/* Beat 2: Shield + Damascus message (9.1s - 15.5s) */}
            <g transform="translate(288, 24)" opacity={interpolate(p5, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" />
              {/* Shield */}
              <path
                d="M78 34 L122 48 V86 Q122 118 78 134 Q34 118 34 86 V48 Z"
                fill={`${accent}24`}
                stroke={ink}
                strokeWidth="3.2"
                {...strokeDraw(p5)}
              />
              <path d="M62 84 L74 96 L96 70" fill="none" stroke={accent} strokeWidth="4.5" {...strokeDraw(p5)} />
              {/* Speech bubble */}
              <rect x="136" y="46" width="88" height="62" rx="14" fill={`${secondary}22`} stroke={ink} strokeWidth="2.8" opacity={pop4} />
              <path d="M150 108 L142 122 L166 108" fill={`${secondary}22`} stroke={ink} strokeWidth="2.8" opacity={pop4} />
              <text x="180" y="75" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="14" fontWeight="800" fill={ink} opacity={pop4}>
                لا للتقسيم
              </text>
              <text x="180" y="95" textAnchor="middle" fontFamily={BODY_FONT} fontSize="12" fontWeight="700" fill={RED_MARKER} opacity={pop4}>
                وحدة سوريا
              </text>
              <text x="124" y="158" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop4}>
                رسائل حاسمة من دمشق
              </text>
            </g>
          </g>
        )}

        {kind === 'world_strike' && (
          <g>
            {/* Beat 1: F-35 delta jet + 4 depots (0.4s - 11.7s) */}
            <g transform="translate(24, 24)">
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
              {/* Jet flying */}
              <g transform={`translate(${interpolate(p2, [0, 1], [48, 178])}, 52)`}>
                <path
                  d="M-24 0 L4 -6 L24 0 L4 6 L-12 16 L-8 4 L-24 0 Z"
                  fill={ink}
                  stroke={ink}
                  strokeWidth="2"
                />
                <path d="M-36 0 H-26" stroke={RED_MARKER} strokeWidth="3.5" strokeLinecap="round" opacity={wavePulse} />
              </g>
              {/* Radar target rings */}
              <circle cx="124" cy="108" r="28" fill="none" stroke={RED_MARKER} strokeWidth="2" strokeDasharray="4 4" opacity={p3} />
              {/* 4 depot boxes */}
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={44 + i * 44}
                  y={96}
                  width="30"
                  height="28"
                  rx="5"
                  fill={i % 2 === 0 ? '#FEE2E2' : '#FEF3C7'}
                  stroke={ink}
                  strokeWidth="2.4"
                  opacity={pop2}
                />
              ))}
              <text x="124" y="156" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={RED_MARKER} opacity={pop2}>
                32 قنبلة • 4 مستودعات
              </text>
            </g>

            {/* Beat 2: Cancelled Miami-Havana flight line (12.2s - 19.5s) */}
            <g transform="translate(288, 24)" opacity={interpolate(p6, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" />
              <circle cx="52" cy="76" r="14" fill={`${BLUE_MARKER}22`} stroke={BLUE_MARKER} strokeWidth="3" />
              <text x="52" y="110" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink}>
                ميامي
              </text>
              <circle cx="196" cy="76" r="14" fill={`${RED_MARKER}22`} stroke={RED_MARKER} strokeWidth="3" />
              <text x="196" y="110" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink}>
                هافانا
              </text>
              <path d="M70 76 H178" stroke={ink} strokeWidth="3" strokeDasharray="8 6" {...strokeDraw(p6)} />
              {/* Big cancel badge */}
              <circle cx="124" cy="76" r="22" fill="#FFFFFF" stroke={RED_MARKER} strokeWidth="4.2" opacity={pop5} />
              <path d="M111 63 L137 89 M137 63 L111 89" stroke={RED_MARKER} strokeWidth="4.2" {...strokeDraw(p6)} />
              <text x="124" y="156" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop5}>
                إلغاء الرحلات الجوية
              </text>
            </g>
          </g>
        )}

        {kind === 'economy_weather' && (
          <g>
            {/* Beat 1: Dollar + Gold 24K + Euro down (0.25s - 8.8s) */}
            <g transform="translate(24, 24)">
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
              {/* Dollar coin */}
              <g transform={`translate(58, 70) scale(${Math.max(0.1, pop1)})`}>
                <circle cx="0" cy="0" r="28" fill={`${accent}24`} stroke={accent} strokeWidth="3.2" />
                <text x="0" y="10" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="30" fontWeight="900" fill={ink}>
                  $
                </text>
              </g>
              {/* Gold trapezoid bar */}
              <g opacity={pop1}>
                <polygon points="108,86 130,52 192,52 214,86" fill={`${secondary}55`} stroke={secondary} strokeWidth="3.2" />
                <text x="161" y="76" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="900" fill={ink}>
                  24K
                </text>
              </g>
              {/* Euro slight down indicator */}
              <path d="M56 122 H110" stroke={accent} strokeWidth="3.5" strokeLinecap="round" {...strokeDraw(p2)} />
              <text x="124" y="152" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop1}>
                الذهب: 6411 ج • استقرار الدولار
              </text>
            </g>

            {/* Beat 2: Cloud + animated rain strokes (9.2s - 14.7s) */}
            <g transform="translate(288, 24)" opacity={interpolate(p5, [0, 0.25], [0.22, 1], {extrapolateRight: 'clamp'})}>
              <rect x="0" y="0" width="248" height="170" rx="16" fill="#FFFFFF" stroke={ink} strokeWidth="3" />
              {/* Cloud */}
              <path
                d="M72 86 Q56 86 56 70 Q56 54 74 52 Q84 32 112 36 Q134 30 148 48 Q174 48 176 68 Q178 86 156 86 Z"
                fill="#E0F2FE"
                stroke={BLUE_MARKER}
                strokeWidth="3.2"
                {...strokeDraw(p5)}
              />
              {/* Falling raindrops */}
              {[84, 108, 132, 154].map((x, idx) => {
                const fall = ((frame * 2.6 + idx * 14) % 34);
                return (
                  <path
                    key={x}
                    d={`M${x} ${94 + fall * 0.65} L${x - 6} ${108 + fall * 0.65}`}
                    stroke={BLUE_MARKER}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={p5 * (1 - fall / 42)}
                  />
                );
              })}
              <text x="124" y="152" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="15" fontWeight="800" fill={ink} opacity={pop4}>
                فرص أمطار بالسواحل
              </text>
            </g>
          </g>
        )}

        {kind === 'outro' && (
          <g>
            {/* Comment bubble + question mark */}
            <g transform={`translate(76, ${34 + floatSlow * 0.5})`}>
              <rect
                x="0"
                y="0"
                width="178"
                height="118"
                rx="22"
                fill={`${accent}1E`}
                stroke={ink}
                strokeWidth="3.5"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p1}
              />
              <path d="M52 118 L34 148 L88 118" fill={`${accent}1E`} stroke={ink} strokeWidth="3.5" {...strokeDraw(p1)} />
              <text x="89" y="76" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="54" fontWeight="900" fill={accent} opacity={pop1}>
                ؟
              </text>
            </g>

            {/* Drawn arrow */}
            <path d="M276 92 H316" stroke={secondary} strokeWidth="4.5" {...strokeDraw(p2)} />
            <path d="M304 80 L320 92 L304 104" fill="none" stroke={secondary} strokeWidth="4.5" {...strokeDraw(p2)} />

            {/* Bell / Follow badge */}
            <g transform={`translate(408, ${38 + floatSlow * 0.5})`}>
              <circle cx="0" cy="56" r="54" fill={`${secondary}22`} stroke={ink} strokeWidth="3.2" opacity={pop1} />
              <path
                d="M-24 72 Q-20 48 -18 38 A18 18 0 0 1 18 38 Q20 48 24 72 Z"
                fill={secondary}
                stroke={ink}
                strokeWidth="3"
                {...strokeDraw(p2)}
              />
              <circle cx="0" cy="79" r="7" fill={ink} opacity={pop1} />
              <path d="M-36 30 Q-44 42 -36 54 M36 30 Q44 42 36 54" fill="none" stroke={accent} strokeWidth="3.5" opacity={p2 * wavePulse} strokeLinecap="round" />
            </g>

            <text x="280" y="198" textAnchor="middle" fontFamily={HEADING_FONT} fontSize="18" fontWeight="800" fill={ink} opacity={pop1}>
              اكتب توقعك في التعليقات وتابعنا
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
