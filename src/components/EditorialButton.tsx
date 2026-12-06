import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonLinkProps {
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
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
    'group inline-flex items-center justify-center gap-2.5 rounded-editorial px-5 py-3.5 text-[14.5px] tracking-[0.01em] transition-colors duration-300 sm:px-6';

  const variantClasses: Record<NonNullable<ButtonLinkProps['variant']>, string> = {
    primary: 'ilc-primary-button',
    secondary:
      'border border-brand-deep-blue bg-bg-card font-semibold text-brand-deep-blue hover:bg-bg-soft-blue hover:text-brand-blue-hover',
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
