import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'header' | 'footer';
  className?: string;
}

/**
 * Official Insight Life Care — Concierge Medical Centers brand mark.
 */
export const Logo: React.FC<LogoProps> = ({
  size = 'header',
  className = '',
}) => {
  const heightClass =
    size === 'footer'
      ? 'h-[86px] sm:h-[104px] lg:h-[118px] w-auto'
      : 'h-[64px] sm:h-[72px] lg:h-[76px] xl:h-[86px] w-auto';

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={SITE_CONFIG.brand.logoSrc}
        alt="Insight Life Care — Concierge Medical Centers"
        decoding="async"
        draggable={false}
        className={`${heightClass} object-contain select-none`}
      />
    </span>
  );
};
