import React from 'react';
import type {SceneIcon} from '../config';

interface SceneIconBadgeProps {
  icon: SceneIcon;
  color: string;
  secondaryColor: string;
  size?: number;
}

export const SceneIconBadge: React.FC<SceneIconBadgeProps> = ({
  icon,
  color,
  secondaryColor,
  size = 92,
}) => {
  const strokeProps = {
    fill: 'none',
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: `linear-gradient(135deg, ${color}26 0%, ${secondaryColor}14 100%)`,
        border: `1.5px solid ${color}55`,
        boxShadow: `0 18px 42px ${color}22, inset 0 1px 0 rgba(255,255,255,0.22)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width={Math.round(size * 0.48)} height={Math.round(size * 0.48)} viewBox="0 0 24 24">
        {icon === 'spark' && (
          <path
            {...strokeProps}
            d="M12 2.5 14.6 9.4 21.5 12 14.6 14.6 12 21.5 9.4 14.6 2.5 12 9.4 9.4 12 2.5Z"
          />
        )}
        {icon === 'bolt' && (
          <path {...strokeProps} d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z" />
        )}
        {icon === 'shield' && (
          <>
            <path
              {...strokeProps}
              d="M12 3 5 6v5.5c0 4.6 3 8.4 7 9.5 4-1.1 7-4.9 7-9.5V6l-7-3Z"
            />
            <path {...strokeProps} d="m9.2 12.2 2 2 3.8-4.2" />
          </>
        )}
        {icon === 'target' && (
          <>
            <circle {...strokeProps} cx="12" cy="12" r="8.5" />
            <circle {...strokeProps} cx="12" cy="12" r="4.5" />
            <circle cx="12" cy="12" r="1.4" fill={secondaryColor} />
          </>
        )}
      </svg>
    </div>
  );
};
