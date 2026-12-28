import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import {
  EASE_SMOOTH,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  TimelineRail,
  VIEWPORT_CONFIG
} from './MotionPrimitives';
import { GraduationCap, BookOpen, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export const Education: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isMobile = useIsMobileViewport();

  const visibleEducation = EDUCATION_DATA.filter((e) => (e as any).visible !== false);
  const educationList = visibleEducation.length > 0 ? visibleEducation : [{
    institution: 'N/A',
    degree: 'Education data unavailable',
    field: 'Information not available',
    period: 'N/A',
    location: 'N/A',
    grade: '',
    highlights: ['Education details are temporarily unavailable.'],
    skillsGained: [] as string[]
  }];

  const total = educationList.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setCurrentIndex(0);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isMobile || !isInView || total <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [isMobile, isInView, total, isHovered]);

  const handlePrev = () => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section ref={sectionRef} id="education" className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-10 sm:py-14 px-4 sm:px-8 xl:px-14">
        <div className="w-full">

          {/* Section Header - Only EDUCATION + Slide Counter */}
          <div className="mb-8 flex items-end justify-between gap-4 flex-wrap">
            <ScrollReveal direction="left" className="relative inline-block">
              <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                EDUCATION
              </h2>
              <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
            </ScrollReveal>

            {total > 1 && (
              <ScrollReveal direction="right" className="flex items-center gap-2 text-xs font-mono text-zinc-600">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous education"
                  className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-bold text-emerald-600">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-zinc-400">/</span>
                <span>{String(total).padStart(2, '0')}</span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next education"
                  className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </ScrollReveal>
            )}
          </div>

          {/* Single-View Education Carousel */}
          <div
            className="relative sm:px-12"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left Arrow Button (Desktop/Tablet) */}
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous education"
                className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Right Arrow Button (Desktop/Tablet) */}
            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next education"
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Sliding Viewport */}
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${safeIndex * 100}%)` }}
              >
                {educationList.map((edu, idx) => (
                  <div key={`${edu.institution}-${idx}`} className="w-full shrink-0">
                    <motion.div
                      initial={{ opacity: 0, y: 32 }}
                      {...(idx === 0
                        ? { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_CONFIG }
                        : { animate: safeIndex === idx ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 16 } })}
                      transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                      className="group relative p-5 sm:p-8 bg-white border border-emerald-500/75 sm:border-zinc-200/90 sm:hover:border-emerald-500/80 rounded-2xl transition-colors duration-300 shadow-xs overflow-hidden"
                    >
                      {/* Subtle Glowing Emerald Top Highlight Bar on Hover */}
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Animated Timeline Track Bar */}
                      <div className="flex items-center gap-2.5 mb-4">
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          {...(idx === 0
                            ? { whileInView: { scale: 1, opacity: 1 }, viewport: VIEWPORT_CONFIG }
                            : { animate: safeIndex === idx ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0.4 } })}
                          transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: 0.05 }}
                          className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 shrink-0"
                        />
                        <TimelineRail delay={0.14} />
                      </div>

                      {/* Top Meta */}
                      <StaggerContainer staggerDelay={0.09} delayChildren={0.12}>
                      <StaggerItem direction="fade-up-soft" className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 flex-wrap">
                            <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                            <span>𝑻𝑰𝑴𝑬𝑳𝑰𝑵𝑬: <span className="text-zinc-900 font-semibold">{edu.period}</span></span>
                            <span className="text-zinc-300">/</span>
                            <span className="text-zinc-500">{edu.location}</span>
                          </div>

                          <h3 className="text-xl sm:text-3xl font-sans-modern font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
                            {edu.degree}
                          </h3>

                          <div className="text-sm sm:text-base font-sans-modern font-semibold text-zinc-800 flex items-center gap-2 flex-wrap">
                            <span>@ <span className="text-emerald-600 font-bold">{edu.institution}</span></span>
                            {edu.grade && (
                              <span className="text-xs font-mono px-2 py-0.5 border border-emerald-500/30 bg-emerald-50 text-emerald-700 rounded font-semibold">
                                {edu.grade}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col items-start md:items-end text-xs font-mono">
                          <span className="px-3 py-1 bg-emerald-50/80 border border-emerald-500/30 text-emerald-950 font-semibold flex items-center gap-1.5 rounded-lg shadow-2xs">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{edu.field}</span>
                          </span>
                        </div>
                      </StaggerItem>

                      {/* Highlights with Progressive Vertical Timeline Spine */}
                      <div className="space-y-2 mb-5">
                        <StaggerItem direction="fade-up-soft" className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                          CURRICULUM HIGHLIGHTS & ARCHITECTURAL PRACTICE:
                        </StaggerItem>
                        <div className="relative pl-5 space-y-2">
                          <motion.div
                            initial={{ scaleY: 0 }}
                            {...(idx === 0
                              ? { whileInView: { scaleY: 1 }, viewport: VIEWPORT_CONFIG }
                              : { animate: safeIndex === idx ? { scaleY: 1 } : { scaleY: 0 } })}
                            transition={{ duration: 0.85, ease: EASE_SMOOTH, delay: 0.18 }}
                            style={{ originY: 0 }}
                            className="absolute left-1.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-500 via-emerald-400/60 to-emerald-200/30 rounded-full"
                            aria-hidden="true"
                          />
                          {edu.highlights.map((highlight, hIdx) => (
                            <StaggerItem
                              key={hIdx}
                              direction="fade-up-soft"
                              className="relative flex items-start gap-2.5 text-xs sm:text-sm font-sans-modern text-zinc-700 bg-zinc-50 p-3 rounded-xl border border-emerald-500/35 sm:border-zinc-200 sm:hover:border-emerald-500/40 hover:bg-emerald-50/20 transition-colors"
                            >
                              <span
                                className="absolute -left-[19px] top-4 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"
                                aria-hidden="true"
                              />
                              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{highlight}</span>
                            </StaggerItem>
                          ))}
                        </div>
                      </div>

                      {/* Competencies Acquired */}
                      {edu.skillsGained && edu.skillsGained.length > 0 && (
                        <StaggerItem direction="fade-up-soft">
                          <div className="text-[11px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2 font-semibold text-center sm:text-left">
                            COMPETENCIES ACQUIRED:
                          </div>
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                            {edu.skillsGained.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-mono bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-md hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/30 transition-colors whitespace-nowrap"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </StaggerItem>
                      )}
                      </StaggerContainer>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {total > 1 && (
              <div className="flex sm:hidden items-center justify-between gap-3 mt-4 px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous education entry"
                  className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: total }).map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={`Go to education item ${dotIdx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        safeIndex === dotIdx ? 'w-6 bg-emerald-600' : 'w-2 bg-zinc-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next education entry"
                  className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
