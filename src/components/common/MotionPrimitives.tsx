import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export interface ScrollProgressBarProps {
  className?: string;
}

/**
 * Thin fixed optical gradient scroll progress bar driven by compositor scaleX.
 */
export function ScrollProgressBar({ className = '' }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#00b4d8] via-[#6d5ef6] to-[#00b4d8] ${className}`}
    />
  );
}

export interface OpticalRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle compositor-only once-per-section reveal animation.
 */
export function OpticalReveal({ children, className = '', delay = 0 }: OpticalRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface SpringPillIndicatorProps {
  layoutId: string;
  className?: string;
}

/**
 * Shared-element spring pill indicator for tabs and active navigation controls.
 */
export function SpringPillIndicator({
  layoutId,
  className = 'absolute inset-0 rounded-md bg-white/[0.09] border border-white/[0.14]',
}: SpringPillIndicatorProps) {
  return (
    <motion.span
      aria-hidden="true"
      layoutId={layoutId}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      className={className}
    />
  );
}

export interface OpticalSurfaceCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}

/**
 * Crisp optical border surface with optional compositor-only hover lift.
 */
export function OpticalSurfaceCard({
  children,
  className = '',
  hoverLift = true,
}: OpticalSurfaceCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -2 } : undefined}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-xl border border-[#dce0d9] bg-white ${className}`}
    >
      {children}
    </motion.div>
  );
}
