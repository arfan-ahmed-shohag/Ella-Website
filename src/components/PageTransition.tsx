import React, { useState } from 'react';
import { motion } from 'motion/react';

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;

interface PageTransitionProps {
  children: React.ReactNode;
  isHomepage: boolean;
}

/**
 * Smooth page fade-out / fade-in wrapper inside <AnimatePresence mode="wait">.
 * - Freezes top header-clearance offset on mount so exiting routes never shift vertically.
 * - Uses pure opacity fade on exit (zero exit jump) and gentle editorial fade-up on enter.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  isHomepage,
}) => {
  // Freeze this route's offset when mounted so an exiting page retains its exact layout geometry
  const [hasHeaderOffset] = useState(!isHomepage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: ENTER_EASE },
      }}
      exit={{
        opacity: 0,
        transition: { duration: 0.3, ease: EXIT_EASE },
      }}
      className={`w-full ${hasHeaderOffset ? 'pt-[80px] lg:pt-[88px] xl:pt-[96px]' : ''}`}
    >
      {children}
    </motion.div>
  );
};
