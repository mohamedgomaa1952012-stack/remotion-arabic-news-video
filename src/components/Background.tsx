import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {VideoProps} from '../config';

interface BackgroundProps {
  theme: VideoProps['theme'];
}

const DOODLES = Array.from({length: 10}, (_, i) => ({
  id: i,
  x: (i * 47 + 11) % 94,
  y: (i * 31 + 9) % 92,
  size: 10 + (i % 3) * 6,
  isAccent: i % 2 === 0,
}));

export const Background: React.FC<BackgroundProps> = ({theme}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const isPortrait = height > width;
  const drift = Math.sin(frame * 0.015) * 18;
  const ringRotate = interpolate(frame, [0, 720], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(125% 95% at 80% 10%, ${theme.bgPrimary} 0%, ${theme.bgSecondary} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle whiteboard dot-grid paper texture */}
      <div
        style={{
          position: 'absolute',
          inset: -40,
          backgroundImage: `radial-gradient(rgba(26, 34, 48, 0.11) 1.5px, transparent 1.5px)`,
          backgroundSize: isPortrait ? '38px 38px' : '42px 42px',
          transform: `translate3d(0, ${(frame * 0.22) % (isPortrait ? 38 : 42)}px, 0)`,
        }}
      />

      {/* Soft highlighter wash top-right */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 680 : 760,
          height: isPortrait ? 680 : 760,
          borderRadius: '50%',
          top: isPortrait ? -260 : -320,
          right: isPortrait ? -240 : -180,
          background: `radial-gradient(circle, ${theme.accent}18 0%, transparent 68%)`,
          transform: `translate3d(${drift}px, ${drift * 0.5}px, 0)`,
        }}
      />

      {/* Soft highlighter wash bottom-left */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 640 : 720,
          height: isPortrait ? 640 : 720,
          borderRadius: '50%',
          bottom: isPortrait ? -260 : -300,
          left: isPortrait ? -240 : -160,
          background: `radial-gradient(circle, ${theme.accentSecondary}1A 0%, transparent 68%)`,
          transform: `translate3d(${-drift}px, ${-drift * 0.4}px, 0)`,
        }}
      />

      {/* Subtle sketch ring watermark */}
      <svg
        width={isPortrait ? 860 : 940}
        height={isPortrait ? 860 : 940}
        viewBox="0 0 600 600"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          opacity: 0.08,
          transform: `translate(-50%, -50%) rotate(${ringRotate * 0.08}deg)`,
          pointerEvents: 'none',
        }}
      >
        <circle
          cx="300"
          cy="300"
          r="250"
          fill="none"
          stroke={theme.textPrimary}
          strokeWidth="2"
          strokeDasharray="14 14"
        />
      </svg>

      {/* Minimal whiteboard plus / circle doodles */}
      {DOODLES.map((d) => {
        const yOff = Math.sin(frame * 0.03 + d.id) * 10;
        const color = d.isAccent ? theme.accent : theme.accentSecondary;
        return (
          <svg
            key={d.id}
            width={d.size * 2}
            height={d.size * 2}
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              left: `${d.x}%`,
              top: `${d.y}%`,
              opacity: 0.22,
              transform: `translate3d(0, ${yOff}px, 0)`,
            }}
          >
            {d.id % 2 === 0 ? (
              <path
                d="M12 4 V20 M4 12 H20"
                stroke={color}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            ) : (
              <circle
                cx="12"
                cy="12"
                r="7"
                fill="none"
                stroke={color}
                strokeWidth="2.4"
              />
            )}
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};
