import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Quote, Star, X } from 'lucide-react';
import { VerifiedBadgeIcon } from './GoogleReviewBadge';
import type { PatientReview } from '../data/content';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ReviewModalProps {
  review: PatientReview | null;
  onClose: () => void;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/**
 * Full patient review in a dialog: blurred backdrop, light card in the logo's
 * blue and green, Escape / backdrop / close button to dismiss.
 */
export const ReviewModal: React.FC<ReviewModalProps> = ({ review, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!review) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Keep keyboard focus inside the dialog: the close button is its only control.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusRef.current?.focus?.();
    };
  }, [review, onClose]);

  return createPortal(
    <AnimatePresence>
      {review && (
        <motion.div
          key="review-modal"
          className="fixed inset-0 z-[60] flex items-center justify-center px-5 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-brand-navy/35 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-author"
            className="relative w-full max-w-[640px] overflow-hidden rounded-[22px] border border-border-default bg-white text-brand-navy shadow-[0_40px_90px_-30px_rgb(11_43_61/0.45)]"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {/* Soft brand tint (logo blue to light green) + top rule */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-br from-bg-soft-blue via-white to-bg-soft-green/60"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-brand-blue to-brand-green"
            />

            <div className="relative flex max-h-[calc(100dvh-4rem)] flex-col p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <motion.div
                  className="flex items-center gap-1"
                  aria-label={`${review.stars} out of 5 stars`}
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
                >
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0, scale: 0.4, rotate: -30 },
                        show: { opacity: 1, scale: 1, rotate: 0 },
                      }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <Star className="h-[18px] w-[18px] fill-brand-green text-brand-green" aria-hidden="true" />
                    </motion.span>
                  ))}
                </motion.div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close review"
                  className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-default bg-white text-brand-deep-blue transition-[background-color,transform,border-color,color] duration-300 hover:rotate-90 hover:border-brand-deep-blue hover:bg-brand-deep-blue hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <motion.div
                className="relative mt-6 overflow-y-auto pr-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
              >
                <Quote
                  className="absolute -left-1 -top-1 h-9 w-9 text-brand-blue/35"
                  aria-hidden="true"
                />
                <blockquote className="relative m-0 pl-1 pt-10 text-[17px] leading-[1.75] text-body-text sm:text-[18px]">
                  {review.text}
                </blockquote>
              </motion.div>

              <motion.div
                className="mt-7 flex items-center gap-4 border-t border-border-default pt-6"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-green bg-bg-blue-tint font-editorial text-[18px] font-medium text-brand-deep-blue"
                  aria-hidden="true"
                >
                  {initialsOf(review.author)}
                </span>
                <div className="flex flex-col gap-1">
                  <p id="review-modal-author" className="m-0 font-editorial text-[22px] font-medium leading-tight text-brand-navy">
                    {review.author}
                  </p>
                  <p className="m-0 flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] text-brand-deep-blue">
                    <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0" />
                    Verified Google review
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
