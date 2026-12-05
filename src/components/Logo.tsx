import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface LogoProps {
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Temporary minimalist editorial wordmark & refined ILC monogram.
 * Colors bind directly to centralized CSS variables (--ilc-*).
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showDescriptor = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-ivory' : 'text-petrol';
  const descriptorText = isLight ? 'text-ivory/75' : 'text-muted';
  const strokeColor = isLight ? 'var(--ilc-accent)' : 'var(--ilc-primary)';
  const letterColor = isLight ? 'var(--ilc-ivory)' : 'var(--ilc-primary)';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="2"
          stroke={strokeColor}
          strokeOpacity={isLight ? '0.45' : '0.28'}
          strokeWidth="1"
        />
        <path
          d="M9 11V25M15.5 11V25H21M27 12.5C25.9 11.4 24.4 10.9 22.8 11.2"
          stroke={letterColor}
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        <line x1="6" y1="30" x2="30" y2="30" stroke="var(--ilc-accent)" strokeWidth="0.9" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-[16px] xl:text-[20px] font-medium tracking-[0.15em] xl:tracking-[0.18em] whitespace-nowrap ${primaryText}`}
        >
          {SITE_CONFIG.brand.wordmarkUpper}
        </span>
        {showDescriptor && (
          <span
            className={`mt-1.5 text-[10px] font-medium uppercase tracking-[0.22em] whitespace-nowrap ${descriptorText}`}
          >
            {SITE_CONFIG.brand.descriptor}
          </span>
        )}
      </span>
    </span>
  );
};
