import React from 'react';
import { motion, useReducedMotion, type Variants, type HTMLMotionProps } from 'motion/react';

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15 as const,
  margin: '0px 0px -60px 0px',
};

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.68, ease: EASE_SMOOTH },
  },
};

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.68, ease: EASE_SMOOTH },
  },
};

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE_SMOOTH },
  },
};

export const fadeUpSoftVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE_SMOOTH },
  },
};

export const centerRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.66, ease: EASE_SMOOTH },
  },
};

export const timelineLineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0.25 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_SMOOTH },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

type Direction = 'left' | 'right' | 'up' | 'fade-up-soft' | 'center';

const VARIANT_MAP: Record<Direction, Variants> = {
  left: slideLeftVariants,
  right: slideRightVariants,
  up: slideUpVariants,
  'fade-up-soft': fadeUpSoftVariants,
  center: centerRevealVariants,
};

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}

/**
 * Reusable scroll-triggered reveal wrapper using Motion's whileInView.
 */
export const ScrollReveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  className,
  ...rest
}) => {
  const base = VARIANT_MAP[direction];
  const variants: Variants =
    delay > 0
      ? {
          hidden: base.hidden,
          visible: {
            ...(base.visible as object),
            transition: { duration: 0.68, ease: EASE_SMOOTH, delay },
          },
        }
      : base;

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface ImageRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Premium image clipping reveal with subtle zoom-out and opacity fade on viewport entry.
 */
export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  delay = 0.08,
  className,
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.35, ease: EASE_SMOOTH },
        },
      }
    : {
        hidden: {
          opacity: 0,
          clipPath: 'inset(14% 6% 14% 6% round 12px)',
          scale: 1.09,
        },
        visible: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          scale: 1,
          transition: { duration: 0.85, ease: EASE_SMOOTH, delay },
        },
      };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface TimelineRailProps {
  className?: string;
  delay?: number;
}

/**
 * Animated horizontal progress line used to draw timeline tracks when entering view.
 */
export const TimelineRail: React.FC<TimelineRailProps> = ({
  className = 'h-[2px] w-full bg-gradient-to-r from-emerald-500 via-emerald-400/70 to-transparent rounded-full',
  delay = 0.12,
}) => {
  return (
    <motion.div
      variants={timelineLineVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.9, ease: EASE_SMOOTH, delay }}
      style={{ originX: 0 }}
      className={className}
      aria-hidden="true"
    />
  );
};

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
}

/**
 * Coordinates staggered scroll-triggered entrance animations across child items.
 */
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.09,
  delayChildren = 0.08,
  className,
  ...rest
}) => {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: Direction;
  className?: string;
}

/**
 * Child item inside a StaggerContainer that inherits parent whileInView timing.
 */
export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  direction = 'up',
  className,
  ...rest
}) => {
  return (
    <motion.div variants={VARIANT_MAP[direction]} className={className} {...rest}>
      {children}
    </motion.div>
  );
};
