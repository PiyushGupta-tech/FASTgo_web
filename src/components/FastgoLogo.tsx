import React from 'react';

interface FastgoLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const FastgoLogo: React.FC<FastgoLogoProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const isDark = variant === 'dark';
  const dim = size === 'sm' ? 36 : 44;

  return (
    <div
      className="group relative inline-flex items-center select-none"
      title="FASTgo"
      aria-hidden={false}
    >
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-[1.04]"
        role="img"
        aria-label="FASTgo"
      >
        <defs>
          <linearGradient id="fg-mark-amber" x1="8" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="0.55" stopColor="#D97706" />
            <stop offset="1" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="fg-mark-ink" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor={isDark ? '#FAFAF9' : '#1C1917'} />
            <stop offset="1" stopColor={isDark ? '#E7E5E4' : '#0C0A09'} />
          </linearGradient>
        </defs>

        {/* Outer shield / badge */}
        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="16"
          fill="url(#fg-mark-amber)"
        />
        <rect
          x="8"
          y="8"
          width="48"
          height="48"
          rx="13"
          fill={isDark ? '#0C0A09' : '#FAFAF9'}
        />

        {/* Abstract road + forward motion mark (no letters) */}
        <path
          d="M20 40.5h10.5l3.2-9.5h7.8L45 40.5h3"
          stroke="url(#fg-mark-amber)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="45" r="2.2" fill="url(#fg-mark-amber)" className="logo-go-dot" />
        <circle cx="42" cy="45" r="2.2" fill="url(#fg-mark-amber)" />

        {/* Speed chevrons */}
        <path
          d="M22 22h8M26 17h12M30 12h10"
          stroke="url(#fg-mark-ink)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.9"
          className="logo-chevron-glide"
        />

        {/* RFID-style signal arcs */}
        <path
          d="M46 18c3.2 2.2 5.2 5.6 5.2 9.4"
          stroke="url(#fg-mark-amber)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          className="logo-signal-arc"
        />
        <path
          d="M49.2 15.2c4.4 2.8 7.2 7.4 7.2 12.6"
          stroke="url(#fg-mark-amber)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
          className="logo-signal-arc-2"
        />
      </svg>
    </div>
  );
};
