import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_SMOOTH } from './MotionPrimitives';

interface IntroLoaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

/**
 * Full-screen hexagon + cursive welcome intro animation shown on initial portfolio load.
 */
export const IntroLoader: React.FC<IntroLoaderProps> = ({ isVisible, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = prefersReducedMotion ? 700 : 2700;
    const timer = window.setTimeout(() => {
      onComplete();
    }, duration);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-intro-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.03,
            transition: { duration: 0.55, ease: EASE_SMOOTH },
          }}
          onClick={onComplete}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090d1b] text-white select-none cursor-pointer overflow-hidden"
          role="status"
          aria-label="Welcome To My Portfolio"
        >
          {/* Subtle ambient radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(56, 82, 164, 0.22) 0%, rgba(9, 13, 27, 0.96) 62%, #050811 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            {/* Animated Hexagon Emblem */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0.85, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE_SMOOTH }}
              className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full drop-shadow-[0_0_16px_rgba(255,255,255,0.28)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer Hexagon Stroke Draw */}
                <motion.path
                  d="M60 8 L105 34 L105 86 L60 112 L15 86 L15 34 Z"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: prefersReducedMotion ? 1 : 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.95, ease: EASE_SMOOTH }}
                />

                {/* Inner Geometric Tri-Node / V Emblem */}
                <motion.g
                  initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.45, duration: 0.55, ease: EASE_SMOOTH }}
                  style={{ transformOrigin: '60px 60px' }}
                >
                  <path
                    d="M46 49 L74 49 L60 75 Z"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M53 56 L67 56 L60 67 Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="46" cy="49" r="3.4" fill="#FFFFFF" />
                  <circle cx="74" cy="49" r="3.4" fill="#FFFFFF" />
                  <circle cx="60" cy="75" r="3.4" fill="#FFFFFF" />
                </motion.g>
              </svg>
            </motion.div>

            {/* Cursive Script Text with Blur-to-Sharp Reveal */}
            <motion.p
              data-no-unicode="true"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: 10, filter: 'blur(10px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.55,
                duration: 0.9,
                ease: EASE_SMOOTH,
              }}
              className="mt-5 text-3xl sm:text-4xl md:text-5xl text-white tracking-wide drop-shadow-[0_2px_14px_rgba(255,255,255,0.28)]"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Welcome To My Portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
