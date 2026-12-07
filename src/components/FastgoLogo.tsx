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
  const textSize = size === 'sm' ? 'text-xl' : 'text-[25px]';

  return (
    <div className="group relative inline-flex leading-none select-none">
      <span className={`${textSize} font-extrabold tracking-tight font-display flex items-baseline`}>
        <span className={isDark ? 'text-white' : 'text-[#0C0A09]'}>FAST</span>
        <span className={isDark ? 'logo-go-gradient-dark' : 'logo-go-gradient'}>go</span>
      </span>
    </div>
  );
};
