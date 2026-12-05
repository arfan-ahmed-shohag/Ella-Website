import React, { useState } from 'react';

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
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-editorial bg-beige border border-hairline/70 ${aspectRatioClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={loading}
            fetchPriority={fetchPriority}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full ${imgClassName} ${
              hoverZoom
                ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-beige p-6 text-center">
            <span className="font-editorial text-lg text-petrol">Insight Life Care</span>
            <span className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
              Editorial Photography Placeholder
            </span>
          </div>
        )}
      </div>
      {showCaption && caption && (
        <figcaption className="mt-2.5 text-[12px] leading-snug text-muted">{caption}</figcaption>
      )}
    </figure>
  );
};
