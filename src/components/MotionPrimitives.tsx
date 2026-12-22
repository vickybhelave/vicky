import React from 'react';
import { motion, type Variants, type HTMLMotionProps } from 'motion/react';

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.12 as const,
};

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.62, ease: EASE_SMOOTH },
  },
};

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.62, ease: EASE_SMOOTH },
  },
};

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

export const fadeUpSoftVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.64, ease: EASE_SMOOTH },
  },
};

export const centerRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

export const imageRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.93, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE_SMOOTH },
  },
};

export const timelineLineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0.35 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: EASE_SMOOTH },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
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
            transition: { duration: 0.62, ease: EASE_SMOOTH, delay },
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
 * Smooth scale-and-fade entrance container tailored for project and credential imagery.
 */
export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  delay = 0.08,
  className,
  ...rest
}) => {
  const variants: Variants = {
    hidden: imageRevealVariants.hidden,
    visible: {
      ...(imageRevealVariants.visible as object),
      transition: { duration: 0.72, ease: EASE_SMOOTH, delay },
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
      transition={{ duration: 0.85, ease: EASE_SMOOTH, delay }}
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
  staggerDelay = 0.08,
  delayChildren = 0.05,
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
