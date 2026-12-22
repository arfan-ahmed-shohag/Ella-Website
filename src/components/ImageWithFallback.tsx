import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  aspectRatioClass?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  showCaption?: boolean;
  hoverZoom?: boolean;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  caption,
  className = '',
  imgClassName = 'object-cover',
  aspectRatioClass = 'aspect-[4/3]',
  loading = 'lazy',
  fetchPriority = 'auto',
  showCaption = false,
  hoverZoom = false,
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src;

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-editorial bg-bg-soft-blue border border-border-default/70 ${aspectRatioClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={loading}
            fetchPriority={fetchPriority}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrc(src)}
            className={`h-full w-full ${imgClassName} ${
              hoverZoom
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.04]'
                : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-bg-soft-blue p-6 text-center">
            <img
              src={SITE_CONFIG.brand.logoSrc}
              alt=""
              className="h-14 w-auto object-contain opacity-90"
            />
            <span className="mt-2 text-xs uppercase tracking-[0.18em] text-body-text">
              Photo unavailable
            </span>
          </div>
        )}
      </div>
      {showCaption && caption && !hasError && (
        <figcaption className="mt-2.5 text-[12px] leading-snug text-body-text">{caption}</figcaption>
      )}
    </figure>
  );
};
