import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_SMOOTH } from './MotionPrimitives';

interface IntroLoaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

const DOT_MATRIX = Array.from({ length: 25 }, (_, index) => index);

/**
 * Full-screen light cyber-grid welcome intro matching the VB orange/black portfolio theme.
 * Plays once on initial page load, transitions through "PORTFOLIO READY" at 100%,
 * and reveals the portfolio cleanly without flicker.
 */
export const IntroLoader: React.FC<IntroLoaderProps> = ({ isVisible, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(() => (prefersReducedMotion ? 100 : 0));
  const [isReady, setIsReady] = useState(() => Boolean(prefersReducedMotion));
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!isVisible) return;

    completedRef.current = false;
    const finishIntro = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      setProgress(100);
      setIsReady(true);
      const reducedTimer = window.setTimeout(finishIntro, 450);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          finishIntro();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(reducedTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }

    setProgress(0);
    setIsReady(false);

    const fillDuration = 1850;
    const completionHoldMs = 500;
    const startTime = performance.now();
    let rafId = 0;
    let holdTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / fillDuration);
      // Smooth ease-out curve for the fluid percentage bar
      const eased = 1 - Math.pow(1 - ratio, 2.25);
      const nextProgress = ratio >= 1 ? 100 : Math.min(99.9, eased * 100);
      setProgress(nextProgress);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setIsReady(true);
        holdTimer = window.setTimeout(finishIntro, completionHoldMs);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible, prefersReducedMotion]);

  const displayPercent = Math.round(progress);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-intro-loader"
          data-no-unicode="true"
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.045,
            filter: prefersReducedMotion ? 'blur(0px)' : 'blur(4px)',
            transition: { duration: 0.58, ease: EASE_SMOOTH }
          }}
          onClick={() => {
            if (!completedRef.current) {
              completedRef.current = true;
              onCompleteRef.current();
            }
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fcfcfd] text-zinc-900 select-none cursor-pointer overflow-hidden will-change-transform"
          role="status"
          aria-label={isReady ? 'Portfolio Ready' : 'Welcome To My Portfolio'}
        >
          {/* Subtle faint square background grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-65"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(228, 228, 231, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 231, 0.45) 1px, transparent 1px)',
              backgroundSize: '44px 44px'
            }}
            aria-hidden="true"
          />

          {/* Top-right & Bottom-left 5x5 dot matrices */}
          <div
            className="hidden sm:grid grid-cols-5 gap-3.5 absolute top-8 right-10 pointer-events-none opacity-55"
            aria-hidden="true"
          >
            {DOT_MATRIX.map((idx) => (
              <span key={`tr-${idx}`} className="w-1 h-1 rounded-full bg-orange-300/60" />
            ))}
          </div>
          <div
            className="hidden sm:grid grid-cols-5 gap-3.5 absolute bottom-8 left-10 pointer-events-none opacity-55"
            aria-hidden="true"
          >
            {DOT_MATRIX.map((idx) => (
              <span key={`bl-${idx}`} className="w-1 h-1 rounded-full bg-orange-300/60" />
            ))}
          </div>

          {/* Sweeping faint orange orbital curves & soft glow nodes */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="introGlowDot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FF6A00" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#FF6A00" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Delicate curved wave lines */}
            <path
              d="M -40 340 C 120 260, 180 60, 420 40"
              stroke="#FF6A00"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            <path
              d="M 1120 -20 C 1180 240, 1300 320, 1480 280"
              stroke="#FF6A00"
              strokeOpacity="0.2"
              strokeWidth="1.2"
            />
            <path
              d="M -20 640 C 200 580, 320 760, 190 920"
              stroke="#FF6A00"
              strokeOpacity="0.2"
              strokeWidth="1.2"
            />
            <path
              d="M 1010 920 C 1020 700, 1240 580, 1460 560"
              stroke="#FF6A00"
              strokeOpacity="0.2"
              strokeWidth="1.2"
            />
            <path
              d="M 880 920 C 1020 760, 1260 800, 1320 560"
              stroke="#FF6A00"
              strokeOpacity="0.14"
              strokeWidth="1.1"
            />

            {/* Soft blurred orange glows */}
            <circle cx="285" cy="48" r="46" fill="url(#introGlowDot)" />
            <circle cx="1028" cy="792" r="44" fill="url(#introGlowDot)" />
            <circle cx="1390" cy="645" r="42" fill="url(#introGlowDot)" />

            {/* Subtle scattered geometric accents */}
            <circle cx="35" cy="548" r="4" fill="#FF6A00" />
            <circle cx="768" cy="246" r="3" fill="#FF6A00" />
            <circle cx="1014" cy="260" r="3" fill="#FF6A00" />
            <circle cx="1310" cy="534" r="5" fill="#FF6A00" />
            <circle cx="1158" cy="634" r="3" fill="#FF6A00" />
            <circle cx="802" cy="788" r="3" fill="#FF6A00" />
            <circle cx="534" cy="792" r="3" fill="#FF6A00" />
            <circle cx="312" cy="770" r="3.5" fill="#FF6A00" />
            <circle cx="258" cy="222" r="6" stroke="#FF6A00" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="876" cy="112" r="4.5" stroke="#FF6A00" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="1395" cy="262" r="5" stroke="#FF6A00" strokeOpacity="0.7" strokeWidth="1.6" />
            <circle cx="384" cy="744" r="4.5" stroke="#FF6A00" strokeOpacity="0.55" strokeWidth="1.4" />

            {/* Tiny black dots */}
            <circle cx="70" cy="296" r="1.8" fill="#18181b" />
            <circle cx="234" cy="634" r="1.8" fill="#18181b" />
            <circle cx="1128" cy="364" r="1.8" fill="#18181b" />
            <circle cx="712" cy="726" r="1.8" fill="#18181b" />
            <circle cx="918" cy="842" r="1.8" fill="#18181b" />

            {/* Tiny + and triangle shapes */}
            <path d="M 422 332 v 10 M 417 337 h 10" stroke="#FF6A00" strokeOpacity="0.65" strokeWidth="1.4" />
            <path d="M 1312 406 v 10 M 1307 411 h 10" stroke="#FF6A00" strokeOpacity="0.65" strokeWidth="1.4" />
            <path d="M 1212 248 l 6 10 h -12 Z" stroke="#FF6A00" strokeOpacity="0.6" strokeWidth="1.3" />
            <path d="M 1272 786 l 6 10 h -12 Z" stroke="#FF6A00" strokeOpacity="0.6" strokeWidth="1.3" />
          </svg>

          {/* Center Hero Splash Stack */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-2xl w-full">
            {/* VB Rounded Square Badge with Subtle Completion Glow */}
            <div className="relative flex items-center justify-center">
              {isReady && !prefersReducedMotion && (
                <motion.div
                  initial={{ opacity: 0.7, scale: 0.9 }}
                  animate={{ opacity: 0, scale: 1.75 }}
                  transition={{ duration: 0.55, ease: EASE_SMOOTH }}
                  className="absolute inset-0 rounded-2xl border-2 border-[#FF6A00]/60 pointer-events-none"
                  aria-hidden="true"
                />
              )}

              <motion.div
                initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78, y: 8 }}
                animate={{
                  opacity: 1,
                  scale: isReady && !prefersReducedMotion ? 1.06 : 1,
                  y: 0,
                  boxShadow: isReady
                    ? '0 0 34px rgba(255, 106, 0, 0.42), 0 14px 32px rgba(0, 0, 0, 0.18)'
                    : '0 12px 28px rgba(0, 0, 0, 0.16)',
                  borderColor: isReady ? 'rgba(255, 106, 0, 0.75)' : 'rgba(39, 39, 42, 0.8)'
                }}
                transition={{ duration: 0.42, ease: EASE_SMOOTH }}
                className="w-16 h-16 sm:w-[4.25rem] sm:h-[4.25rem] rounded-2xl bg-[#09090b] flex items-center justify-center p-1.5 border overflow-hidden"
              >
                <img src="/favicon.png?v=2" alt="VB Logo" className="w-full h-full object-contain" />
              </motion.div>
            </div>

            {/* WELCOME TO */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.12, duration: 0.4, ease: EASE_SMOOTH }}
              className="mt-6 text-xs sm:text-sm font-semibold tracking-[0.34em] text-zinc-700 uppercase"
            >
              WELCOME TO
            </motion.p>

            {/* MY PORTFOLIO */}
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.22, duration: 0.45, ease: EASE_SMOOTH }}
              className="mt-2.5 text-3xl sm:text-5xl md:text-[3.25rem] font-black tracking-wide uppercase leading-none"
            >
              <span className="text-zinc-950">MY </span>
              <span className="text-[#FF7A18]">PORTFOLIO</span>
            </motion.h1>

            {/* — VICKY BHELAVE — */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.34, duration: 0.4, ease: EASE_SMOOTH }}
              className="mt-5 flex items-center justify-center gap-3.5"
            >
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#FF7A18]/80 rounded-full" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.26em] text-[#FF7A18] uppercase">
                VICKY BHELAVE
              </span>
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#FF7A18]/80 rounded-full" />
            </motion.div>

            {/* FULL STACK DEVELOPER */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.42, duration: 0.4, ease: EASE_SMOOTH }}
              className="mt-3 text-[11px] sm:text-xs font-semibold tracking-[0.32em] text-zinc-700 uppercase"
            >
              FULL STACK DEVELOPER
            </motion.p>

            {/* </> Code Brackets */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.5, duration: 0.35, ease: EASE_SMOOTH }}
              className="mt-5 text-lg sm:text-xl font-mono font-bold text-[#FF7A18] tracking-tight"
            >
              &lt;/&gt;
            </motion.div>

            {/* Horizontal Progress Bar + Percentage */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.56, duration: 0.35, ease: EASE_SMOOTH }}
              className="mt-5 flex items-center justify-center gap-3 w-full max-w-[290px] sm:max-w-[330px]"
            >
              <div className="flex-1 h-[3px] rounded-full bg-orange-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FF8A2B]"
                  style={{
                    width: `${progress}%`,
                    boxShadow: isReady ? '0 0 10px rgba(255, 106, 0, 0.65)' : 'none'
                  }}
                />
              </div>
              <span className="text-[11px] sm:text-xs font-bold tabular-nums text-zinc-900 min-w-[2.4rem] text-right">
                {displayPercent}%
              </span>
            </motion.div>

            {/* Dynamic Status Text: transitions smoothly to PORTFOLIO READY at 100% */}
            <div className="mt-3 h-5 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {isReady ? (
                  <motion.div
                    key="portfolio-ready"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.28em] text-[#FF6A00] uppercase"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] shadow-[0_0_6px_#FF6A00]" />
                    <span>PORTFOLIO READY</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="portfolio-loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18 }}
                    className="text-[10px] sm:text-[11px] font-mono font-medium tracking-[0.26em] text-zinc-400 uppercase"
                  >
                    INITIALIZING
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
