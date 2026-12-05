import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonLinkProps {
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'darkSurface' | 'darkOutline';
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const EditorialButton: React.FC<ButtonLinkProps> = ({
  to,
  href,
  target,
  rel,
  onClick,
  variant = 'primary',
  showArrow = true,
  className = '',
  children,
  type = 'button',
  disabled = false,
}) => {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 rounded-editorial px-6 py-3.5 text-[14.5px] font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2';

  const variantClasses: Record<NonNullable<ButtonLinkProps['variant']>, string> = {
    primary: 'bg-petrol text-surface hover:bg-petrol-hover border border-petrol',
    secondary:
      'bg-transparent text-petrol border border-petrol hover:bg-petrol hover:text-surface',
    darkSurface: 'bg-ivory text-petrol border border-ivory hover:bg-beige hover:border-beige',
    darkOutline: 'bg-transparent text-ivory border border-ivory/45 hover:border-ivory hover:bg-ivory/10',
  };

  const content = (
    <>
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const combined = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={combined}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={combined}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${combined} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {content}
    </button>
  );
};
