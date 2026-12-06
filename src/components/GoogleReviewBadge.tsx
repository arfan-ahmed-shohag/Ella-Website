import React from 'react';

interface GoogleMarkProps {
  className?: string;
}

/**
 * Official Google "G" brand monogram for verified Google Review attribution.
 */
export const GoogleMark: React.FC<GoogleMarkProps> = ({ className = 'h-4 w-4 shrink-0' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="var(--ilc-google-blue)"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="var(--ilc-google-green)"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="var(--ilc-google-yellow)"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="var(--ilc-google-red)"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

export const VerifiedBadgeIcon: React.FC<GoogleMarkProps> = ({
  className = 'h-3.5 w-3.5 shrink-0',
}) => (
  <svg
    viewBox="0 0 20 20"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="var(--ilc-deep-blue)"
      d="M10 1.5l2.12 1.55 2.61-.24.85 2.49 2.24 1.38-.66 2.54.96 2.44-1.95 1.76-.43 2.59-2.59.43L11.4 19l-2.44-.96-2.54.66-1.38-2.24-2.49-.85.24-2.61L1.25 10.9l1.55-2.12-.24-2.61 2.49-.85L6.43 3.1l2.54.66L10 1.5z"
    />
    <path
      fill="var(--ilc-bg-main)"
      d="M8.72 13.08L6.1 10.46l1.06-1.06 1.56 1.56 4.12-4.12 1.06 1.06-5.18 5.18z"
    />
  </svg>
);
