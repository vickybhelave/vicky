import React from 'react';
import { Download, Eye, ArrowRight } from 'lucide-react';
import { FaLinkedinIn, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import { ABOUT_DATA, CONTACT_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface AboutProps {
  onNavigateToProjects?: () => void;
  onNavigateToContact?: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateToProjects, onNavigateToContact }) => {
  const paragraphs = ABOUT_DATA.paragraphs.length > 0 ? ABOUT_DATA.paragraphs : PERSONAL_INFO.aboutText;
  const metrics = ABOUT_DATA.metrics;

  return (
    <section id="about" className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-8 sm:py-14 lg:py-18 px-4 sm:px-8 xl:px-14">
        
        {/* Section Header */}
        <ScrollReveal direction="fade-up-soft" className="mb-6 sm:mb-10">
          <div className="relative inline-block">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
              {ABOUT_DATA.heading || 'ABOUT ME'}
            </h2>
            <div className="mt-2 h-[3px] w-20 sm:w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
          </div>
        </ScrollReveal>

        {/* Profile Content Shell */}
        <ScrollReveal direction="up" className="border border-zinc-200 bg-white rounded-2xl p-4 sm:p-8 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 xl:gap-12 items-start">

            {/* Left Column: About Me Bio and Details */}
            <StaggerContainer staggerDelay={0.09} delayChildren={0.12} className="lg:col-span-7 xl:col-span-7 space-y-5 min-w-0">

              <div className="space-y-4 text-sm sm:text-base lg:text-lg font-sans-modern text-zinc-700 leading-relaxed">
                {paragraphs.map((text, idx) => (
                  <StaggerItem key={idx} direction="fade-up-soft">
                    <p>{text}</p>
                  </StaggerItem>
                ))}
              </div>

              {/* Action Buttons */}
              {(onNavigateToProjects || onNavigateToContact) && (
                <StaggerItem direction="fade-up-soft" className="pt-2 flex flex-wrap items-center gap-3">
                  {onNavigateToProjects && (
                    <button
                      onClick={onNavigateToProjects}
                      className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all duration-200 shadow-sm hover:shadow-[0_4px_16px_rgba(255,106,0,0.3)] flex items-center gap-2 cursor-pointer"
                    >
                      <span>{ABOUT_DATA.primaryCtaText || 'Explore 4 Live Projects'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  {onNavigateToContact && (
                    <button
                      onClick={onNavigateToContact}
                      className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
                    >
                      <span>{ABOUT_DATA.secondaryCtaText || 'Get In Touch'}</span>
                    </button>
                  )}
                </StaggerItem>
              )}
            </StaggerContainer>

            {/* Right Column: Stats & Resume Buttons */}
            <div className="lg:col-span-5 xl:col-span-5 min-w-0 flex flex-col items-center justify-center text-center self-center space-y-6 sm:space-y-7 pt-2 lg:pt-0 lg:pl-4 xl:pl-8">
              
              {/* Metric Counters */}
              <StaggerContainer staggerDelay={0.1} delayChildren={0.15} className="grid grid-cols-3 gap-2 sm:gap-6 items-start justify-center text-center w-full max-w-md mx-auto">
                {metrics.map((metric, mIdx) => (
                  <StaggerItem key={mIdx} direction="fade-up-soft" className="flex flex-col items-center text-center min-w-0">
                    <div className="text-2xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight font-sans-modern leading-none">
                      {metric.value}
                    </div>
                    <div className="text-[11px] sm:text-sm font-medium text-zinc-500 mt-2 leading-snug">
                      {metric.labelLine1}<br />{metric.labelLine2}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Resume Action Buttons */}
              <ScrollReveal direction="fade-up-soft" delay={0.2} className="pt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full">
                <a
                  href={PERSONAL_INFO.resumeUrl || '/resume.pdf'}
                  download="Vicky_Bhelave_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-[#5e54f3] hover:bg-[#4d42e6] active:scale-[0.98] text-white font-medium text-xs sm:text-sm rounded-xl shadow-[0_6px_20px_rgba(94,84,243,0.32)] hover:shadow-[0_8px_25px_rgba(94,84,243,0.45)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>{ABOUT_DATA.downloadCvText || 'Download CV'}</span>
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl || '/resume.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 hover:text-zinc-950 font-medium text-xs sm:text-sm rounded-xl border border-zinc-200 hover:border-zinc-300 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-600" />
                  <span>{ABOUT_DATA.viewResumeText || 'View Resume'}</span>
                </a>
              </ScrollReveal>

              {/* Social & Contact Icons */}
              <ScrollReveal direction="fade-up-soft" delay={0.26} className="pt-1 flex items-center justify-center gap-2.5 sm:gap-3 w-full">
                <a
                  href={CONTACT_DATA.linkedin || PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#0A66C2]/10 text-zinc-700 hover:text-[#0A66C2] border border-zinc-200 hover:border-[#0A66C2]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaLinkedinIn className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                <a
                  href={CONTACT_DATA.github || PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-zinc-900/10 text-zinc-700 hover:text-black border border-zinc-200 hover:border-zinc-900/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaGithub className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                <a
                  href={CONTACT_DATA.instagram || 'https://www.instagram.com/vicky_bhelave'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#E4405F]/10 text-zinc-700 hover:text-[#E4405F] border border-zinc-200 hover:border-[#E4405F]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                <a
                  href={CONTACT_DATA.whatsapp || 'https://wa.me/919272150600'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#25D366]/10 text-zinc-700 hover:text-[#25D366] border border-zinc-200 hover:border-[#25D366]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                <a
                  href={`mailto:${CONTACT_DATA.personalEmail || PERSONAL_INFO.email}`}
                  aria-label="Gmail"
                  title="Gmail"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#EA4335]/10 text-zinc-700 hover:text-[#EA4335] border border-zinc-200 hover:border-[#EA4335]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <SiGmail className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </ScrollReveal>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
