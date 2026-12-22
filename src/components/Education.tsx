import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';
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

  const educationList = EDUCATION_DATA.length > 0 ? EDUCATION_DATA : [{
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
    if (!isInView || total <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 3000);

    return () => clearInterval(timer);
  }, [isInView, total, isHovered]);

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
          <ScrollReveal
            direction="up"
            delay={0.08}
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
                    <div className="group relative p-5 sm:p-8 bg-white border border-zinc-200/90 hover:border-emerald-500/80 rounded-2xl transition-all duration-300 shadow-xs overflow-hidden">
                      {/* Subtle Glowing Emerald Top Highlight Bar on Hover */}
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Animated Timeline Track Bar */}
                      <div className="flex items-center gap-2.5 mb-4">
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={VIEWPORT_CONFIG}
                          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                          className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 shrink-0"
                        />
                        <TimelineRail delay={0.1} />
                      </div>

                      {/* Top Meta */}
                      <StaggerContainer staggerDelay={0.07} delayChildren={0.08}>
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

                        <div className="flex flex-col items-end text-xs font-mono">
                          <span className="px-3 py-1 bg-emerald-50/80 border border-emerald-500/30 text-emerald-950 font-semibold flex items-center gap-1.5 rounded-lg shadow-2xs">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{edu.field}</span>
                          </span>
                        </div>
                      </StaggerItem>

                      {/* Highlights */}
                      <div className="space-y-2 mb-5">
                        <StaggerItem direction="fade-up-soft" className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                          CURRICULUM HIGHLIGHTS & ARCHITECTURAL PRACTICE:
                        </StaggerItem>
                        <div className="space-y-2">
                          {edu.highlights.map((highlight, hIdx) => (
                            <StaggerItem
                              key={hIdx}
                              direction="fade-up-soft"
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-sans-modern text-zinc-700 bg-zinc-50 p-3 rounded-xl border border-zinc-200 hover:border-emerald-500/40 hover:bg-emerald-50/20 transition-colors"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{highlight}</span>
                            </StaggerItem>
                          ))}
                        </div>
                      </div>

                      {/* Competencies Acquired */}
                      {edu.skillsGained && edu.skillsGained.length > 0 && (
                        <StaggerItem direction="fade-up-soft">
                          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2 font-semibold">
                            COMPETENCIES ACQUIRED:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {edu.skillsGained.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 text-xs font-mono bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-md hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/30 transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </StaggerItem>
                      )}
                      </StaggerContainer>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
