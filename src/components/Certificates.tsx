import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { CERTIFICATES_DATA } from '../data/portfolioData';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';
import { CertificateItem } from '../types';
import { ImageLightboxModal } from './ImageLightboxModal';
import { resolveAssetUrl, handleDocumentLinkClick } from '../utils/assetResolver';
import { EASE_SMOOTH, ImageReveal, ScrollReveal, VIEWPORT_CONFIG } from './MotionPrimitives';
import { Award, ShieldCheck, ExternalLink, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';

export const Certificates: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isMobile = useIsMobileViewport();

  const visibleCertificates = CERTIFICATES_DATA.filter((c) => c.visible !== false);
  const total = visibleCertificates.length;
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
    if (isMobile || !isInView || total <= 1 || isHovered || lightboxCert) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [isMobile, isInView, total, isHovered, lightboxCert]);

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

  const handleOpenLightbox = (cert: CertificateItem) => {
    setLightboxCert(cert);
  };

  const handleCloseLightbox = () => {
    setLightboxCert(null);
  };

  return (
    <section ref={sectionRef} id="certificates" className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
        <div className="w-full">
        
        {/* Section Header - Only CERTIFICATES + Slide Counter */}
        <div className="mb-10 flex items-end justify-between gap-4 flex-wrap">
          <ScrollReveal direction="left" className="relative inline-block">
            <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
              CERTIFICATES
            </h2>
            <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
          </ScrollReveal>

          {total > 1 && (
            <ScrollReveal direction="right" className="flex items-center gap-2 text-xs font-mono text-zinc-600">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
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
                aria-label="Next certificate"
                className="sm:hidden w-8 h-8 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white shadow-xs transition-all flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          )}
        </div>

        {/* Single-View Certificate Carousel */}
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
              aria-label="Previous certificate"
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
              aria-label="Next certificate"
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
              {visibleCertificates.map((cert, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                <div key={cert.id} className="w-full shrink-0">
                  <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    {...(idx === 0
                      ? { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_CONFIG }
                      : { animate: safeIndex === idx ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 16 } })}
                    transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                    className="group relative bg-white border border-[#FF6A00]/75 sm:border-zinc-200/90 sm:hover:border-[#FF6A00] transition-colors duration-300 rounded-2xl overflow-hidden shadow-xs"
                  >
                    {/* Top Full-Width Strip */}
                    <div className="w-full bg-zinc-50 border-b border-zinc-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 overflow-hidden">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#FF6A00]" />
                        <span className="text-[11px] font-mono text-zinc-900 font-bold tracking-wider">
                          [{cert.badgeCode}]
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-zinc-600">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-emerald-700 font-semibold">𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑨𝑪𝑪𝑹𝑬𝑫𝑰𝑻𝑨𝑻𝑰𝑶𝑵</span>
                        <span className="text-zinc-300">//</span>
                        <span className="text-zinc-500">{cert.issueDate}</span>
                      </div>
                    </div>

                    {/* 2-Column Split: Image Preview (5 Cols) + Details (7 Cols) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center p-4 sm:p-8">
                      
                      {/* Visual Certificate Preview */}
                      <div className={`lg:col-span-5 xl:col-span-5 relative min-w-0 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                        {/* Title with Index & Issuer (Shown above image on mobile/tablet) */}
                        <div className="lg:hidden space-y-1.5 mb-3.5">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="text-2xl font-black font-sans-modern text-[#FF6A00]">
                              0{idx + 1}
                            </span>
                            <h3 className="text-xl font-sans-modern font-bold text-zinc-900 group-hover:text-[#FF6A00] transition-colors">
                              {cert.title}
                            </h3>
                          </div>

                          <div className="text-xs font-sans-modern font-semibold text-zinc-700 flex items-center gap-1.5 flex-wrap">
                            <span className="text-zinc-500 font-mono text-xs uppercase">𝑰𝑺𝑺𝑼𝑬𝑫 𝑩𝒀:</span>
                            <span className="text-zinc-900 font-bold">{cert.issuer}</span>
                          </div>
                        </div>

                        <ImageReveal delay={0.1}>
                        <div 
                          onClick={() => handleOpenLightbox(cert)}
                          className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#FF6A00]/40 sm:border-zinc-200/80 bg-white sm:group-hover:border-[#FF6A00]/50 transition-all cursor-pointer shadow-sm group-hover:shadow-lg"
                        >
                          <img
                            src={resolveAssetUrl(cert.image)}
                            alt={cert.title}
                            className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="eager"
                          />

                          {/* Official Verified Corner Ribbon */}
                          <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-md border border-zinc-200 rounded-lg text-[10px] font-mono font-bold text-zinc-900 flex items-center gap-1.5 shadow-sm">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 𝑪𝑹𝑬𝑫𝑬𝑵𝑻𝑰𝑨𝑳</span>
                          </div>
                        </div>
                        </ImageReveal>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-500 mt-2 px-1">
                          <span>𝑪𝑹𝑬𝑫𝑬𝑵𝑻𝑰𝑨𝑳_𝑰𝑫: <span className="text-[#FF6A00] font-bold">{cert.credentialId || 'VERIFIED'}</span></span>
                          <span className="text-zinc-600 font-medium">𝑪𝑳𝑰𝑪𝑲 𝑰𝑴𝑨𝑮𝑬 𝑻𝑶 𝑬𝑵𝑳𝑨𝑹𝑮𝑬</span>
                        </div>
                      </div>

                      {/* Certificate Information & Details */}
                      <div className={`lg:col-span-7 xl:col-span-7 space-y-4 min-w-0 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                        {/* Title with Index & Issuer (Desktop 2-column view) */}
                        <div className="hidden lg:block space-y-1.5">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="text-2xl sm:text-3xl font-black font-sans-modern text-[#FF6A00]">
                              0{idx + 1}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-sans-modern font-bold text-zinc-900 group-hover:text-[#FF6A00] transition-colors">
                              {cert.title}
                            </h3>
                          </div>

                          <div className="text-xs sm:text-sm font-sans-modern font-semibold text-zinc-700 flex items-center gap-1.5">
                            <span className="text-zinc-500 font-mono text-xs uppercase">𝑰𝑺𝑺𝑼𝑬𝑫 𝑩𝒀:</span>
                            <span className="text-zinc-900 font-bold">{cert.issuer}</span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm font-sans-modern text-zinc-600 leading-relaxed">
                          {cert.description}
                        </p>

                        {/* Validated Competencies Tags */}
                        <div className="space-y-2 pt-1">
                          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold text-center lg:text-left">
                            VALIDATED COMPETENCIES:
                          </div>
                          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                            {cert.skills.map((skill: string) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-mono bg-zinc-50 border border-zinc-200 text-zinc-800 rounded-md hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors shadow-2xs whitespace-nowrap"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
                            {cert.verifyUrl ? (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 sm:px-4 py-2.5 bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-[10px] sm:text-xs tracking-normal sm:tracking-wider uppercase transition-all inline-flex items-center justify-center gap-1 sm:gap-2 rounded-xl shadow-[0_2px_10px_rgba(255,106,0,0.3)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                              >
                                <span>VIEW CERTIFICATE</span>
                                <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                              </a>
                            ) : (
                              <button
                                onClick={() => handleOpenLightbox(cert)}
                                className="px-2 sm:px-4 py-2.5 bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-[10px] sm:text-xs tracking-normal sm:tracking-wider uppercase transition-all inline-flex items-center justify-center gap-1 sm:gap-2 rounded-xl shadow-[0_2px_10px_rgba(255,106,0,0.3)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                              >
                                <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                                <span>VIEW CERTIFICATE</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleOpenLightbox(cert)}
                              className="px-2 sm:px-4 py-2.5 border border-zinc-200 bg-white hover:border-[#FF6A00] hover:text-[#FF6A00] text-zinc-900 text-[10px] sm:text-xs font-mono font-bold tracking-normal sm:tracking-wider transition-all inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-xl cursor-pointer whitespace-nowrap"
                            >
                              <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                              <span>ENLARGE IMAGE</span>
                            </button>
                          </div>

                          {cert.pdfUrl && (
                            <a
                              href={resolveAssetUrl(cert.pdfUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => handleDocumentLinkClick(e, cert.pdfUrl)}
                              className="w-full sm:w-auto px-3.5 sm:px-4 py-2.5 border border-zinc-200 bg-zinc-50 hover:border-[#FF6A00] hover:text-[#FF6A00] text-zinc-900 text-[11px] sm:text-xs font-mono font-bold transition-all inline-flex items-center justify-center gap-1.5 rounded-xl cursor-pointer whitespace-nowrap"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span>VIEW PDF</span>
                            </a>
                          )}
                        </div>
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
                aria-label="Previous certificate"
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
                    aria-label={`Go to certificate ${dotIdx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      safeIndex === dotIdx ? 'w-6 bg-[#FF6A00]' : 'w-2 bg-zinc-300'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-white active:scale-95 shadow-xs transition-all flex items-center gap-1 text-xs font-mono font-bold cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

        </div>
      </div>

      {/* Lightbox Modal for Full View */}
      {lightboxCert && (
        <ImageLightboxModal
          isOpen={!!lightboxCert}
          onClose={handleCloseLightbox}
          images={[resolveAssetUrl(lightboxCert.image)]}
          currentIndex={0}
          onSelectIndex={() => {}}
          title={lightboxCert.title}
        />
      )}
    </section>
  );
};
