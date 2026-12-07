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
  const titleSize = size === 'sm' ? 'text-xl' : 'text-3xl';
  const subSize = size === 'sm' ? 'text-[7px]' : 'text-[8px]';

  return (
    <div className="group relative inline-flex flex-col leading-none select-none" title="FASTgo">
      <span className={`${titleSize} font-display font-black tracking-[-0.04em]`}>
        <span className={`${isDark ? 'text-white' : 'text-[#0C0A09]'} italic`}>FAST</span>
        <span className="text-amber-500 font-black italic logo-go-word-anim">go</span>
      </span>
      <span className={`mt-1 ${subSize} font-bold tracking-[0.22em] uppercase ${isDark ? 'text-amber-300/90' : 'text-amber-700'}`}>
        Mobility Stack
      </span>
      <span className={`mt-1.5 h-[2px] w-full rounded-full ${isDark ? 'bg-amber-300/30' : 'bg-amber-200'}`} />
    </div>
  );
};
