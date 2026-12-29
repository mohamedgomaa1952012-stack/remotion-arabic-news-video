import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {VideoProps} from '../config';

interface BackgroundProps {
  theme: VideoProps['theme'];
}

const PARTICLES = Array.from({length: 18}, (_, i) => ({
  id: i,
  x: (i * 53 + 17) % 100,
  y: (i * 37 + 11) % 100,
  size: 3 + (i % 4) * 2,
  speed: 0.35 + (i % 5) * 0.14,
  phase: i * 1.15,
  isGold: i % 3 === 0,
}));

export const Background: React.FC<BackgroundProps> = ({theme}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const isPortrait = height > width;

  const drift1X = Math.sin(frame * 0.011) * 70;
  const drift1Y = Math.cos(frame * 0.009) * 55;
  const drift2X = Math.cos(frame * 0.008) * 85;
  const drift2Y = Math.sin(frame * 0.012) * 60;
  const ringRotate = interpolate(frame, [0, 900], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 85% 15%, ${theme.bgSecondary} 0%, ${theme.bgPrimary} 62%, #030912 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Ambient emerald orb */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 820 : 940,
          height: isPortrait ? 820 : 940,
          borderRadius: '50%',
          top: isPortrait ? -200 : -280,
          right: isPortrait ? -240 : -160,
          background: `radial-gradient(circle, ${theme.accent}2E 0%, ${theme.accent}0D 42%, transparent 70%)`,
          transform: `translate3d(${drift1X}px, ${drift1Y}px, 0)`,
        }}
      />

      {/* Ambient warm gold orb */}
      <div
        style={{
          position: 'absolute',
          width: isPortrait ? 740 : 840,
          height: isPortrait ? 740 : 840,
          borderRadius: '50%',
          bottom: isPortrait ? -220 : -300,
          left: isPortrait ? -240 : -140,
          background: `radial-gradient(circle, ${theme.accentSecondary}26 0%, ${theme.accentSecondary}09 45%, transparent 70%)`,
          transform: `translate3d(${drift2X}px, ${drift2Y}px, 0)`,
        }}
      />

      {/* Subtle architectural grid */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          opacity: 0.14,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: isPortrait ? '72px 72px' : '84px 84px',
          transform: `translate3d(0, ${(frame * 0.28) % (isPortrait ? 72 : 84)}px, 0)`,
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Subtle geometric 8-point inspired rotating ring */}
      <svg
        width={isPortrait ? 900 : 1020}
        height={isPortrait ? 900 : 1020}
        viewBox="0 0 600 600"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          opacity: 0.08,
          transform: `translate(-50%, -50%) rotate(${ringRotate * 0.18}deg)`,
          pointerEvents: 'none',
        }}
      >
        <circle
          cx="300"
          cy="300"
          r="245"
          fill="none"
          stroke={theme.accent}
          strokeWidth="1.2"
          strokeDasharray="10 14"
        />
        <rect
          x="130"
          y="130"
          width="340"
          height="340"
          fill="none"
          stroke={theme.accentSecondary}
          strokeWidth="1"
          rx="18"
        />
        <rect
          x="130"
          y="130"
          width="340"
          height="340"
          fill="none"
          stroke={theme.accent}
          strokeWidth="1"
          rx="18"
          transform="rotate(45 300 300)"
        />
      </svg>

      {/* Drifting soft particles */}
      {PARTICLES.map((p) => {
        const yOffset = Math.sin(frame * 0.025 * p.speed + p.phase) * 26;
        const xOffset = Math.cos(frame * 0.02 * p.speed + p.phase) * 18;
        const opacity = 0.22 + 0.28 * ((Math.sin(frame * 0.04 + p.phase) + 1) / 2);

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.isGold ? theme.accentSecondary : theme.accent,
              opacity,
              boxShadow: `0 0 ${p.size * 3}px ${p.isGold ? theme.accentSecondary : theme.accent}`,
              transform: `translate3d(${xOffset}px, ${yOffset}px, 0)`,
            }}
          />
        );
      })}

      {/* Soft vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 50% 50%, transparent 52%, rgba(2, 6, 14, 0.58) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
