import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ProjectImageCycler } from './ProjectImageCycler';
import { ImageLightboxModal } from './ImageLightboxModal';
import {
  EASE_SMOOTH,
  ImageReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_CONFIG
} from './MotionPrimitives';
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null);
  const [inspectImageIndex, setInspectImageIndex] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: ''
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isMobile = useIsMobileViewport();

  const visibleProjects = PROJECTS_DATA.filter((p) => p.visible !== false);
  const total = visibleProjects.length;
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
    if (isMobile || !isInView || total <= 1 || isHovered || inspectedProject || lightboxState.isOpen) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [isMobile, isInView, total, isHovered, inspectedProject, lightboxState.isOpen]);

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

  const handleOpenInspect = (project: Project, imageIndex = 0) => {
    setInspectImageIndex(imageIndex);
    setInspectedProject(project);
  };

  return (
    <section ref={sectionRef} id="projects" className="w-full my-5 sm:my-6 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-7 sm:py-9 px-4 sm:px-8 xl:px-12">
        <div className="w-full">

          {/* Section Header - Only PROJECTS + Slide Counter */}
          <div className="mb-5 flex items-end justify-between gap-4 flex-wrap">
            <ScrollReveal direction="left" className="relative inline-block">
              <h2 className="text-2xl sm:text-4xl font-black font-sans-modern text-zinc-900 tracking-tight">
                PROJECTS
              </h2>
              <div className="mt-2 h-[3px] w-20 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
            </ScrollReveal>

            {total > 1 && (
              <ScrollReveal direction="right" className="flex items-center gap-2 text-xs font-mono text-zinc-600">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-bold text-[#FF6A00]">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-zinc-400">/</span>
                <span>{String(total).padStart(2, '0')}</span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </ScrollReveal>
            )}
          </div>

          {/* Single-View Projects Carousel */}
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
                aria-label="Previous project"
                className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Right Arrow Button (Desktop/Tablet) */}
            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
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
                {visibleProjects.map((project, idx) => {
                  const isReversed = idx % 2 === 1;
                  return (
                  <div key={project.id} className="w-full shrink-0">
                    <motion.div
                      initial={{ opacity: 0, y: 36 }}
                      {...(idx === 0
                        ? { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_CONFIG }
                        : { animate: safeIndex === idx ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 16 } })}
                      transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                      className="group relative bg-white border border-[#FF6A00]/75 sm:border-zinc-200/90 sm:hover:border-[#FF6A00] transition-colors duration-300 rounded-2xl overflow-hidden shadow-xs"
                    >
                      {/* Top Full-Width Tech Stack Strip */}
                      <div className="w-full bg-zinc-50 border-b border-zinc-200 px-4 sm:px-5 py-2 flex items-center gap-3 overflow-hidden">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-900 tracking-wider shrink-0 uppercase font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                          <span>𝑻𝑬𝑪𝑯 𝑺𝑻𝑨𝑪𝑲:</span>
                        </div>

                        {/* Single line skills badge strip */}
                        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 no-scrollbar">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[11px] font-mono border border-zinc-200 bg-white text-zinc-800 rounded-md whitespace-nowrap hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors shrink-0 shadow-2xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center p-4 sm:p-6">

                        {/* Visual Project Preview Container (6 Cols) */}
                        <div className={`lg:col-span-6 xl:col-span-6 relative min-w-0 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                          {/* Title with Number directly in front & Tagline above Image */}
                          <div className="space-y-0.5 mb-2.5">
                            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                              <span className="text-xl sm:text-2xl font-black font-sans-modern text-[#FF6A00]">
                                {project.number}
                              </span>
                              <h3 className="text-lg sm:text-xl font-sans-modern font-bold text-zinc-900 group-hover:text-[#FF6A00] transition-colors">
                                {project.title}
                              </h3>
                              <div className="h-3.5 w-px bg-zinc-300 hidden sm:block" />
                              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                                OP // {project.role}
                              </span>
                              {project.featured && (
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-orange-100 text-[#FF6A00] border border-[#FF6A00]/30">
                                  FEATURED
                                </span>
                              )}
                            </div>

                            <p className="text-xs font-sans-modern text-zinc-700 font-semibold tracking-wide">
                              {project.tagline}
                            </p>
                          </div>

                          <ImageReveal delay={0.1}>
                            <ProjectImageCycler
                              images={project.images && project.images.length > 0 ? project.images : [project.image]}
                              title={project.title}
                              status={project.status}
                              onOpenInspect={(imgIndex) => handleOpenInspect(project, imgIndex)}
                            />
                          </ImageReveal>

                          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mt-1.5 px-1">
                            <span>𝑺𝑬𝑪𝑻𝑶𝑹_𝑰𝑵𝑫𝑬𝑿: <span className="text-[#FF6A00] font-bold">0{idx + 1}</span></span>
                            <span className="text-zinc-600 font-medium">
                              {project.images && project.images.length > 1
                                ? '1080𝑷 𝑫𝑬𝑺𝑲𝑻𝑶𝑷 𝑼𝑰 // 𝑨𝑼𝑻𝑶-𝑪𝒀𝑪𝑳𝑬 2𝑺'
                                : '1080𝑷 𝑫𝑬𝑺𝑲𝑻𝑶𝑷 𝑼𝑰'}
                            </span>
                          </div>
                        </div>

                        {/* Project Details & Tech Arsenal (6 Cols) */}
                        <div className={`lg:col-span-6 xl:col-span-6 space-y-3 lg:pt-10 min-w-0 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                          {/* Short Description */}
                          {project.description && (
                            <p className="text-xs sm:text-sm font-sans-modern text-zinc-600 leading-snug">
                              {project.description}
                            </p>
                          )}

                          {/* Architecture Highlights / Key Features */}
                          <StaggerContainer
                            staggerDelay={0.04}
                            delayChildren={0.1}
                            className={project.architectureHighlights.length > 4 ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 py-0.5' : 'space-y-1.5 py-0.5'}
                          >
                            {project.architectureHighlights.map((item, hIdx) => (
                              <StaggerItem key={hIdx} direction="fade-up-soft" className="flex items-start gap-1.5 text-xs font-sans-modern text-zinc-700">
                                <span className="text-[#FF6A00] font-mono mt-0.5 shrink-0 font-bold">{'>'}</span>
                                <span className="leading-snug">{item}</span>
                              </StaggerItem>
                            ))}
                          </StaggerContainer>

                          {/* Action Link Button - Centered */}
                          <ScrollReveal direction="fade-up-soft" delay={0.2} className="pt-4 flex flex-wrap items-center justify-center gap-3 w-full">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-5 py-2 bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all inline-flex items-center justify-center gap-2 rounded-xl shadow-[0_2px_10px_rgba(255,106,0,0.3)] hover:-translate-y-0.5 cursor-pointer"
                            >
                              <span>𝑽𝑰𝑬𝑾 𝑷𝑹𝑶𝑱𝑬𝑪𝑻</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </ScrollReveal>
                        </div>

                      </div>
                    </motion.div>
                  </div>
                  );
                })}
              </div>
            </div>

            {total > 1 && (
              <div className="flex sm:hidden items-center justify-between gap-3 mt-4 px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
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
                      aria-label={`Go to project ${dotIdx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        safeIndex === dotIdx ? 'w-6 bg-[#FF6A00]' : 'w-2 bg-zinc-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Project Inspector Modal */}
          <ProjectModal
            project={inspectedProject}
            initialImageIndex={inspectImageIndex}
            onClose={() => setInspectedProject(null)}
          />

          {/* Full-Screen Image Lightbox with Side Navigation */}
          <ImageLightboxModal
            isOpen={lightboxState.isOpen}
            onClose={() => setLightboxState(prev => ({ ...prev, isOpen: false }))}
            images={lightboxState.images}
            currentIndex={lightboxState.currentIndex}
            onSelectIndex={(index) => setLightboxState(prev => ({ ...prev, currentIndex: index }))}
            title={lightboxState.title}
          />

        </div>
      </div>
    </section>
  );
};
