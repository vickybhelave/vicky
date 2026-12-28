import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { ExperienceItem } from '../types';
import { resolveAssetUrl } from '../utils/assetResolver';
import { EASE_SMOOTH, ScrollReveal } from './MotionPrimitives';
import {
  Briefcase,
  Calendar,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Globe,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const Experience: React.FC = () => {
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const groupSectionRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isMobile = useIsMobileViewport();

  const visibleExperiences = EXPERIENCE_DATA.filter((e) => (e as { visible?: boolean }).visible !== false);

  const primaryExperiences = visibleExperiences.filter(
    (e) => !e.company.toLowerCase().includes('navgurukul')
  );
  const groupedExperiences = visibleExperiences.filter((e) =>
    e.company.toLowerCase().includes('navgurukul')
  );

  const groupTotal = groupedExperiences.length;
  const safeGroupIndex = groupTotal > 0 ? carouselIndex % groupTotal : 0;
  const isActiveGroupExpanded = Boolean(expandedMap[`group-${safeGroupIndex}`]);

  useEffect(() => {
    const el = groupSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setCarouselIndex(0);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [groupTotal]);

  useEffect(() => {
    if (isMobile || !isInView || groupTotal <= 1 || isHovered || isActiveGroupExpanded) return;

    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % groupTotal);
    }, 5000);

    return () => clearInterval(timer);
  }, [isMobile, isInView, groupTotal, isHovered, isActiveGroupExpanded]);

  if (visibleExperiences.length === 0) {
    return null;
  }

  const handlePrev = () => {
    if (groupTotal <= 1) return;
    setCarouselIndex((prev) => (prev - 1 + groupTotal) % groupTotal);
  };

  const handleNext = () => {
    if (groupTotal <= 1) return;
    setCarouselIndex((prev) => (prev + 1) % groupTotal);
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

  const toggleExpand = (key: string) => {
    setExpandedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Helper to format each bullet point with bold highlights on key phrases
  const formatBullet = (text: string) => {
    const boldPhrases = [
      'responsive website features and user interfaces',
      'full-stack development and backend integrations',
      'custom admin panels',
      'SEO improvements',
      'Google Analytics and website performance tracking',
      'website content, pages, images, and other dynamic information',
      'website functionality, user experience, and overall performance',
      'daily academic schedules',
      'campus schedules and daily routines',
      'morning exercise schedules',
      'conflict resolution',
      'campus decorum',
      'campus rules, guidelines, and non-negotiable policies',
      'fair and transparent decision-making',
      'room and bed reallocation processes',
      'positive learning environment',
      'campus health and hygiene initiatives',
      'campus hygiene standards',
      'workout sessions',
      'personal hygiene, health, and wellness',
      'health-related supplies and medicine inventory',
      'medical supplies and campus health requirements',
      'health awareness sessions',
      'healthy habits, physical fitness, and personal responsibility',
      'safe and supportive campus environment',
      'personal and professional development',
      'student leadership, teamwork, communication',
      'student-led initiatives, campus activities, and community engagement',
      'inclusive campus culture',
      'English Communication Days, House Activities, and Council Engagement',
      'confidence, and build leadership skills',
      'overall soft skills development',
      'meaningful and engaging activities'
    ];

    for (const phrase of boldPhrases) {
      if (text.includes(phrase)) {
        const parts = text.split(phrase);
        return (
          <span>
            {parts[0]}
            <strong className="font-bold text-zinc-900">{phrase}</strong>
            {parts[1]}
          </span>
        );
      }
    }

    return <span>{text}</span>;
  };

  const renderExperienceCard = (exp: ExperienceItem, expandKey: string) => {
    const isExpanded = !!expandedMap[expandKey];
    const isNavGurukul = exp.company.toLowerCase().includes('navgurukul');
    const companyUrl =
      exp.projects?.[0]?.url ||
      (exp.company.toLowerCase().includes('trivotours')
        ? 'https://www.trivotours.com/'
        : isNavGurukul
          ? 'https://www.linkedin.com/school/13245704/'
          : undefined);
    const roleBadgeSubtitle = isNavGurukul
      ? 'Campus Leadership & Operations'
      : 'Live Production Team';
    const expWithLogo = exp as typeof exp & { logoUrl?: string };

    return (
      <div className="relative p-5 sm:p-7 bg-white border border-[#FF6A00]/75 sm:border-zinc-200/90 sm:hover:border-[#FF6A00] rounded-2xl transition-all duration-300 shadow-xs hover:shadow-[0_16px_36px_-6px_rgba(255,106,0,0.2),0_6px_16px_rgba(0,0,0,0.04)] group overflow-hidden">

        {/* Subtle top glow line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Header: Title, Company, Date & Mode */}
        <div className="border-b border-zinc-200 pb-4 mb-4 space-y-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
            <ScrollReveal direction="left" delay={0.1} className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-600 flex-wrap">
                <Briefcase className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span className="font-semibold uppercase tracking-wider text-[#FF6A00]">𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑾𝑶𝑹𝑲 𝑬𝑿𝑷𝑬𝑹𝑰𝑬𝑵𝑪𝑬</span>
                <span className="text-zinc-300">•</span>
                <span className="text-zinc-500">{roleBadgeSubtitle}</span>
              </div>

              {/* Job Title & Company */}
              <div className="flex items-center gap-3">
                {expWithLogo.logoUrl && (
                  <img
                    src={resolveAssetUrl(expWithLogo.logoUrl)}
                    alt={`${exp.company} logo`}
                    className="w-10 h-10 rounded-xl object-contain border border-zinc-200 bg-zinc-50 p-1 shrink-0"
                  />
                )}
                {companyUrl ? (
                  <a
                    href={companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block group/link cursor-pointer"
                    title={`Visit ${exp.company}`}
                  >
                    <h3 className="text-xl sm:text-2xl font-sans-modern font-bold text-zinc-900 group-hover/link:text-[#FF6A00] transition-colors leading-tight flex flex-wrap items-center gap-2">
                      <span>{exp.position}</span>
                      <span className="text-zinc-400 font-normal">—</span>
                      <span className="text-[#FF6A00] inline-flex items-center gap-1.5">
                        {exp.company}
                        <ExternalLink className="w-4 h-4 opacity-75 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                      </span>
                    </h3>
                  </a>
                ) : (
                  <h3 className="text-xl sm:text-2xl font-sans-modern font-bold text-zinc-900 leading-tight flex flex-wrap items-center gap-2">
                    <span>{exp.position}</span>
                    <span className="text-zinc-400 font-normal">—</span>
                    <span className="text-[#FF6A00]">{exp.company}</span>
                  </h3>
                )}
              </div>
            </ScrollReveal>

            {/* Date & Remote Tag */}
            <ScrollReveal direction="right" delay={0.12} className="flex flex-col md:items-end text-[11px] font-mono shrink-0 gap-1.5">
              <span className="px-2.5 py-1 bg-orange-50/80 border border-[#FF6A00]/30 rounded-lg font-bold flex items-center gap-1.5 shadow-2xs text-[#FF6A00]">
                <Calendar className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>{exp.period}</span>
              </span>
              <span className="text-zinc-600 font-semibold px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200 flex items-center gap-1 self-start md:self-end">
                <MapPin className="w-3 h-3 text-zinc-500" />
                <span>{exp.location || exp.workMode}</span>
              </span>
            </ScrollReveal>
          </div>

          {exp.description && (
            <p className="w-full text-xs sm:text-sm font-sans-modern text-zinc-600 leading-relaxed">
              {exp.description}
            </p>
          )}
        </div>

        {/* Key Responsibilities */}
        <div className={`space-y-2 ${isExpanded ? 'mb-6' : 'mb-4'}`}>
          <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider font-semibold mb-2">
            Key Responsibilities ({exp.responsibilities.length} Points):
          </div>

          <div className="space-y-2">
            {(isExpanded ? exp.responsibilities : exp.responsibilities.slice(0, 3)).map((resp, idx) =>
              idx < 3 ? (
                <ScrollReveal
                  key={idx}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 0.08}
                  className="px-3.5 py-2.5 bg-zinc-50 border border-[#FF6A00]/35 sm:border-zinc-200/90 rounded-xl sm:hover:border-[#FF6A00]/50 transition-colors flex items-start gap-2.5 text-xs sm:text-sm font-sans-modern text-zinc-700 leading-snug"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{formatBullet(resp)}</span>
                </ScrollReveal>
              ) : (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -48 : 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, ease: EASE_SMOOTH, delay: (idx - 3) * 0.06 }}
                  className="px-3.5 py-2.5 bg-zinc-50 border border-[#FF6A00]/35 sm:border-zinc-200/90 rounded-xl sm:hover:border-[#FF6A00]/50 transition-colors flex items-start gap-2.5 text-xs sm:text-sm font-sans-modern text-zinc-700 leading-snug"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{formatBullet(resp)}</span>
                </motion.div>
              )
            )}
          </div>
        </div>

        {isExpanded && (
          <>
            {/* Live Projects Built & Managed */}
            {exp.projects && exp.projects.length > 0 && (
              <div className="space-y-3 mb-8 pt-6 border-t border-zinc-200">
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                  Projects ({exp.projects.length} Live Websites):
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {exp.projects.map((proj, pIdx) => (
                    <motion.a
                      key={`${proj.url}-${pIdx}`}
                      initial={{ opacity: 0, x: pIdx % 2 === 0 ? -24 : 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: pIdx * 0.08 }}
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/proj p-4 rounded-xl bg-zinc-50 hover:bg-orange-50/40 border border-[#FF6A00]/45 sm:border-zinc-200/90 sm:hover:border-[#FF6A00] transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer shadow-2xs hover:shadow-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#FF6A00]">
                            0{pIdx + 1}
                          </span>
                          <span className="font-sans-modern font-bold text-sm sm:text-base text-zinc-900 group-hover/proj:text-[#FF6A00] transition-colors truncate">
                            {proj.name}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 truncate">
                          <Globe className="w-3 h-3 text-zinc-400 shrink-0" />
                          <span className="truncate">{proj.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                        </div>
                      </div>

                      <ExternalLink className="w-4 h-4 text-zinc-400 group-hover/proj:text-[#FF6A00] group-hover/proj:translate-x-0.5 group-hover/proj:-translate-y-0.5 transition-all shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Pills Strip */}
            {exp.technologies && exp.technologies.length > 0 && (
              <div className="pt-5 pb-6 border-t border-zinc-200 flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                <span className="w-full sm:w-auto text-center sm:text-left text-[11px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold sm:mr-2 mb-1 sm:mb-0">
                  {isNavGurukul ? 'Skills & Focus Areas:' : 'Technologies Used:'}
                </span>
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-mono bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-lg hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors shadow-2xs font-medium whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {/* Show More / Show Less Toggle Button */}
        {(exp.responsibilities.length > 3 || (exp.projects && exp.projects.length > 0) || (exp.technologies && exp.technologies.length > 0)) && (
          <div className="pt-4 border-t border-zinc-200 flex justify-center">
            <button
              type="button"
              onClick={() => toggleExpand(expandKey)}
              className="px-5 py-2.5 rounded-xl bg-zinc-50 hover:bg-[#FF6A00] text-zinc-800 hover:text-black border border-zinc-200 hover:border-[#FF6A00] font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}

      </div>
    );
  };

  return (
    <section id="experience" className="w-full my-5 sm:my-6 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-8 sm:py-10 px-4 sm:px-8 xl:px-14">
        <div className="w-full">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-4 border-b border-zinc-200 gap-3">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-600 mb-1.5 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑶𝑹 <span className="text-[#FF6A00] font-bold">06</span> // 𝑪𝑨𝑹𝑬𝑬𝑹 & 𝑾𝑶𝑹𝑲 𝑬𝑿𝑷𝑬𝑹𝑰𝑬𝑵𝑪𝑬</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-2xl sm:text-4xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  PROFESSIONAL EXPERIENCE
                </h2>
                {/* Accent Line */}
                <div className="mt-2 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="text-[11px] font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑨𝑪𝑻𝑰𝑽𝑬 𝑹𝑶𝑳𝑬𝑺: <span className="text-[#FF6A00] font-bold">0{visibleExperiences.length} 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑷𝑶𝑺𝑰𝑻𝑰𝑶𝑵𝑺</span></div>
              <div>𝑺𝑫𝑬 𝑰𝑵𝑻𝑬𝑹𝑵𝑺𝑯𝑰𝑷 & 𝑪𝑨𝑴𝑷𝑼𝑺 𝑳𝑬𝑨𝑫𝑬𝑹𝑺𝑯𝑰𝑷</div>
            </ScrollReveal>
          </div>

          <div className="space-y-6">
            {/* Primary SDE / Tech Experience Cards */}
            {primaryExperiences.map((exp, expIdx) => (
              <div key={`${exp.company}-${exp.position}-${expIdx}`}>
                {renderExperienceCard(exp, `primary-${expIdx}`)}
              </div>
            ))}

            {/* Grouped NavGurukul Leadership Roles inside One Interactive Arrow Carousel */}
            {groupedExperiences.length > 0 && (
              <div ref={groupSectionRef} className="space-y-3 pt-1">
                {groupTotal > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-600 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                      <span className="uppercase tracking-wider">
                        NAVGURUKUL CAMPUS LEADERSHIP ({String(groupTotal).padStart(2, '0')} ROLES)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-600">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous role"
                        className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-[#FF6A00]">
                        {String(safeGroupIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="text-zinc-400">/</span>
                      <span>{String(groupTotal).padStart(2, '0')}</span>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next role"
                        className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <div
                  className={groupTotal > 1 ? 'relative sm:px-12' : 'relative'}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Left Arrow Button (Desktop/Tablet) */}
                  {groupTotal > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous NavGurukul role"
                      className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  {/* Right Arrow Button (Desktop/Tablet) */}
                  {groupTotal > 1 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next NavGurukul role"
                      className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-md transition-all items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}

                  {/* Sliding Viewport */}
                  <div className="overflow-hidden rounded-2xl">
                    <div
                      className="flex transition-transform duration-500 ease-out"
                      style={{ transform: `translateX(-${safeGroupIndex * 100}%)` }}
                    >
                      {groupedExperiences.map((exp, idx) => (
                        <div key={`${exp.company}-${exp.position}-${idx}`} className="w-full shrink-0">
                          {renderExperienceCard(exp, `group-${idx}`)}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Bottom Prev / Dots / Next Arrow Bar */}
                  {groupTotal > 1 && (
                    <div className="flex sm:hidden items-center justify-between gap-3 mt-4 px-1">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous role"
                        className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: groupTotal }).map((_, dotIdx) => (
                          <button
                            key={dotIdx}
                            type="button"
                            onClick={() => setCarouselIndex(dotIdx)}
                            aria-label={`Go to role ${dotIdx + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              safeGroupIndex === dotIdx ? 'w-6 bg-[#FF6A00]' : 'w-2 bg-zinc-300'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next role"
                        className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
