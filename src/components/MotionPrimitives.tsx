import React from 'react';
import { motion, type Variants, type HTMLMotionProps } from 'motion/react';

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.12 as const,
};

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: EASE_SMOOTH },
  },
};

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: EASE_SMOOTH },
  },
};

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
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

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

type Direction = 'left' | 'right' | 'up' | 'center';

const VARIANT_MAP: Record<Direction, Variants> = {
  left: slideLeftVariants,
  right: slideRightVariants,
  up: slideUpVariants,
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
