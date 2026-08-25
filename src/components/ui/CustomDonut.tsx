import React from 'react';

interface CustomDonutProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  glowColor?: string;
  trackColor?: string;
  sublabel?: string;
  fontSize?: string;
}

export const CustomDonut: React.FC<CustomDonutProps> = ({
  percentage,
  size = 110,
  strokeWidth = 10,
  color = '#10b981', // green/cyan
  glowColor = 'rgba(16, 185, 129, 0.4)',
  trackColor = '#1a2233',
  sublabel,
  fontSize = 'text-xl',
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Clamped percentage 0 to 100 for circle stroke
  const clamped = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg] transform"
      >
        {/* Drop shadow / glow filter */}
        <defs>
          <filter id={`glow-${size}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
          style={{
            filter: `drop-shadow(0 0 6px ${glowColor})`,
          }}
        />
      </svg>

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none pointer-events-none">
        <span className={`font-mono font-bold text-theme-text tracking-tight ${fontSize}`}>
          {percentage}%
        </span>
        {sublabel && (
          <span className="text-[9px] uppercase tracking-wider text-theme-textMuted font-semibold -mt-0.5">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
