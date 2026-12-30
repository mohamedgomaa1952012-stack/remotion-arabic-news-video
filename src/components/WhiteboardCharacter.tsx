import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TimeRange} from '../config';

export type CharacterRole =
  | 'presenter'
  | 'outro_host'
  | 'athlete'
  | 'traveler'
  | 'official'
  | 'reporter'
  | 'analyst';

interface WhiteboardCharacterProps {
  role: CharacterRole;
  accent: string;
  secondary: string;
  ink?: string;
  /** Audio speaking windows in seconds relative to the current scene */
  speakingRanges?: TimeRange[];
  /** Compact bust mode for scene headers vs full stick-figure mode */
  variant?: 'badge' | 'full';
  size?: number;
}

const isWithinRanges = (sec: number, ranges?: TimeRange[]): boolean => {
  if (!ranges || ranges.length === 0) return true;
  return ranges.some((r) => sec >= r.startSeconds && sec <= r.endSeconds);
};

export const WhiteboardCharacter: React.FC<WhiteboardCharacterProps> = ({
  role,
  accent,
  secondary,
  ink = '#1A2230',
  speakingRanges,
  variant = 'full',
  size = 120,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const currentSec = frame / Math.max(1, fps);

  // Smooth entrance (spring) and gentle exit fade/slide before transition
  const enterProgress = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 135, mass: 0.85},
  });
  const exitFrames = Math.min(12, Math.floor(durationInFrames * 0.15));
  const exitProgress = interpolate(
    frame,
    [Math.max(0, durationInFrames - exitFrames), durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const overallOpacity = Math.max(
    0,
    Math.min(1, interpolate(enterProgress, [0, 0.65, 1], [0, 0.92, 1]) * exitProgress),
  );
  const slideX = interpolate(enterProgress, [0, 1], [26, 0]) + interpolate(exitProgress, [0, 1], [-18, 0]);
  const scale = interpolate(enterProgress, [0, 1], [0.84, 1]) * interpolate(exitProgress, [0, 1], [0.92, 1]);

  // Voice-synced movement intensity
  const speaking = isWithinRanges(currentSec, speakingRanges);
  const amp = speaking ? 1 : 0.22;

  const nodDeg = Math.sin(currentSec * 6.4) * (speaking ? 4.5 : 1.5);
  const headBobY = Math.abs(Math.sin(currentSec * 6.4)) * (speaking ? -2.8 : -0.8);
  const armWaveDeg = Math.sin(currentSec * 5.2) * (speaking ? 18 : 5);
  const otherArmDeg = Math.cos(currentSec * 3.8) * (speaking ? 9 : 3);
  const bodyFloatY = Math.sin(currentSec * 2.6) * 2.2;

  // Natural eye blink every ~3.4s
  const blinkCycle = currentSec % 3.4;
  const isBlinking = blinkCycle > 3.24;

  // Animated mouth opening while speaking
  const mouthOpen = speaking ? 2.2 + Math.abs(Math.sin(currentSec * 12.5)) * 3.4 : 0;

  // Secondary beat detection for dual-topic scenes
  const inSecondHalf = speakingRanges && speakingRanges.length > 1
    ? currentSec >= speakingRanges[speakingRanges.length - 1].startSeconds
    : false;

  const isBadge = variant === 'badge';
  const boxW = isBadge ? size : Math.round(size * 0.88);
  const boxH = isBadge ? size : Math.round(size * 1.18);

  return (
    <div
      style={{
        width: boxW,
        height: boxH,
        borderRadius: isBadge ? Math.round(size * 0.28) : 24,
        backgroundColor: isBadge ? `${accent}14` : '#FFFDF8',
        border: `2.5px solid ${accent}${isBadge ? '66' : '44'}`,
        boxShadow: isBadge
          ? `0 8px 18px ${accent}1A`
          : '0 8px 22px rgba(26, 34, 48, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        position: 'relative',
        overflow: 'hidden',
        opacity: overallOpacity,
        transform: `translate3d(${slideX}px, ${bodyFloatY}px, 0) scale(${scale})`,
      }}
    >
      {/* Subtle whiteboard dot texture inside character frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${ink}14 1px, transparent 1px)`,
          backgroundSize: '14px 14px',
          pointerEvents: 'none',
        }}
      />

      {/* Active speaking pulse ring behind character */}
      {speaking && (
        <div
          style={{
            position: 'absolute',
            top: isBadge ? 8 : 14,
            left: isBadge ? 8 : 12,
            width: 9,
            height: 9,
            borderRadius: '50%',
            backgroundColor: accent,
            opacity: 0.45 + 0.55 * Math.abs(Math.sin(currentSec * 7.5)),
          }}
        />
      )}

      <svg
        viewBox={isBadge ? '0 0 110 110' : '0 0 120 160'}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'visible',
        }}
      >
        <g transform={isBadge ? 'translate(5, 6)' : 'translate(10, 8)'}>
          {/* Ground shadow line for full-body stick character */}
          {!isBadge && (
            <ellipse
              cx="50"
              cy="140"
              rx={24 + Math.sin(currentSec * 2.6) * 2}
              ry="4.5"
              fill={`${ink}18`}
            />
          )}

          {/* Legs (full body only) */}
          {!isBadge && (
            <g stroke={ink} strokeWidth="4.6" strokeLinecap="round" fill="none">
              <path d="M50 100 L36 138" />
              <path d="M50 100 L64 138" />
            </g>
          )}

          {/* Torso */}
          <path
            d="M50 56 L50 100"
            stroke={ink}
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Role-specific outfit accents */}
          {(role === 'presenter' || role === 'official' || role === 'outro_host') && (
            <polygon
              points="50,58 45,67 50,82 55,67"
              fill={accent}
              stroke={ink}
              strokeWidth="1.8"
            />
          )}
          {role === 'athlete' && (
            <rect
              x="40"
              y="60"
              width="20"
              height="26"
              rx="6"
              fill={`${accent}28`}
              stroke={accent}
              strokeWidth="2.4"
            />
          )}
          {role === 'analyst' && (
            <path
              d="M41 64 L50 74 L59 64"
              fill="none"
              stroke={secondary}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}

          {/* Left Arm (gesturing / waving synced to audio) */}
          <g
            transform={`translate(50, 64) rotate(${
              role === 'outro_host'
                ? -112 + armWaveDeg * 0.9
                : -28 - armWaveDeg
            })`}
          >
            <path
              d="M0 0 L-22 18 L-30 4"
              fill="none"
              stroke={ink}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="-30" cy="4" r="3.4" fill="#FFFFFF" stroke={ink} strokeWidth="2.2" />

            {/* Prop on gesturing hand */}
            {role === 'presenter' && (
              <g transform="translate(-31, -8)">
                <rect x="-4" y="-8" width="8" height="14" rx="4" fill={secondary} stroke={ink} strokeWidth="1.8" />
                <line x1="0" y1="6" x2="0" y2="14" stroke={ink} strokeWidth="2.4" />
              </g>
            )}
            {role === 'reporter' && (
              <line
                x1="-30"
                y1="4"
                x2="-46"
                y2="-14"
                stroke={accent}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            )}
            {role === 'analyst' && inSecondHalf && (
              <g transform="translate(-30, -14)">
                <path d="M-14 0 A14 14 0 0 1 14 0 Z" fill="#2563EB" stroke={ink} strokeWidth="2" />
                <line x1="0" y1="0" x2="0" y2="18" stroke={ink} strokeWidth="2.2" />
              </g>
            )}
          </g>

          {/* Right Arm (subtle balance or role prop) */}
          <g transform={`translate(50, 64) rotate(${24 + otherArmDeg * amp})`}>
            <path
              d="M0 0 L20 20 L26 30"
              fill="none"
              stroke={ink}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="26" cy="30" r="3.2" fill="#FFFFFF" stroke={ink} strokeWidth="2.2" />

            {role === 'official' && (
              <rect
                x="18"
                y="18"
                width="16"
                height="20"
                rx="2.5"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="2"
                transform="rotate(-14 26 28)"
              />
            )}
            {role === 'traveler' && !inSecondHalf && (
              <rect
                x="16"
                y="26"
                width="18"
                height="14"
                rx="3"
                fill={`${secondary}66`}
                stroke={ink}
                strokeWidth="2"
              />
            )}
            {role === 'athlete' && (
              <circle
                cx="30"
                cy="34"
                r="6.5"
                fill="#FFFFFF"
                stroke={ink}
                strokeWidth="2.2"
              />
            )}
            {role === 'analyst' && !inSecondHalf && (
              <g transform="translate(28, 28)">
                <circle cx="0" cy="0" r="7.5" fill={`${secondary}66`} stroke={ink} strokeWidth="2" />
              </g>
            )}
          </g>

          {/* Head with subtle speaking nod & blink */}
          <g transform={`translate(50, ${34 + headBobY}) rotate(${nodDeg})`}>
            {/* Athlete headband */}
            <circle
              cx="0"
              cy="0"
              r="21"
              fill="#FFFFFF"
              stroke={ink}
              strokeWidth="4.4"
            />
            {role === 'athlete' && (
              <path
                d="M-19 -8 Q0 -15 19 -8"
                fill="none"
                stroke={accent}
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}
            {role === 'traveler' && inSecondHalf && (
              <g>
                <path d="M-21 -2 A21 21 0 0 1 21 -2" fill="none" stroke={secondary} strokeWidth="3.5" />
                <rect x="-24" y="-6" width="6" height="12" rx="3" fill={secondary} stroke={ink} strokeWidth="1.6" />
                <rect x="18" y="-6" width="6" height="12" rx="3" fill={secondary} stroke={ink} strokeWidth="1.6" />
              </g>
            )}
            {/* Simple expressive tuft of hair */}
            <path
              d="M-6 -20 Q0 -29 8 -20"
              fill="none"
              stroke={ink}
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Eyes */}
            {isBlinking ? (
              <>
                <line x1="-10" y1="-3" x2="-4" y2="-3" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
                <line x1="4" y1="-3" x2="10" y2="-3" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="-7" cy="-3" r="2.7" fill={ink} />
                <circle cx="7" cy="-3" r="2.7" fill={ink} />
              </>
            )}

            {/* Eyebrow micro-expression while speaking */}
            {speaking && (
              <>
                <line x1="-11" y1="-10" x2="-3" y2="-11" stroke={ink} strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="-11" x2="11" y2="-10" stroke={ink} strokeWidth="2" strokeLinecap="round" />
              </>
            )}

            {/* Rosy whiteboard cheeks */}
            <circle cx="-12" cy="4" r="3" fill={`${accent}28`} />
            <circle cx="12" cy="4" r="3" fill={`${accent}28`} />

            {/* Mouth synced to voice */}
            {mouthOpen > 0.8 ? (
              <ellipse
                cx="0"
                cy="8"
                rx="6"
                ry={mouthOpen}
                fill={accent}
                stroke={ink}
                strokeWidth="2"
              />
            ) : (
              <path
                d="M-7 7 Q0 13 7 7"
                fill="none"
                stroke={ink}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>
      </svg>
    </div>
  );
};
