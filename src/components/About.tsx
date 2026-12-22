import React from 'react';
import { Download, Eye, ArrowRight } from 'lucide-react';
import { FaLinkedinIn, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface AboutProps {
  onNavigateToProjects?: () => void;
  onNavigateToContact?: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateToProjects, onNavigateToContact }) => {
  return (
    <section id="about" className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
        
        {/* Section Header - Only ABOUT ME */}
        <ScrollReveal direction="fade-up-soft" className="mb-10">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
              ABOUT ME
            </h2>
            <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
          </div>
        </ScrollReveal>

        {/* Profile Content Shell */}
        <ScrollReveal direction="fade-up-soft" delay={0.05} className="border border-zinc-200 bg-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">

            {/* Left Column: About Me Bio and Details */}
            <StaggerContainer staggerDelay={0.09} delayChildren={0.06} className="lg:col-span-7 xl:col-span-7 space-y-6">

              <div className="space-y-4 text-base sm:text-lg font-sans-modern text-zinc-700 leading-relaxed">
                <StaggerItem direction="fade-up-soft">
                <p>
                  Hi, I&apos;m <strong className="font-semibold text-zinc-900">𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆</strong>, a Full-Stack Developer from Gondia, Maharashtra, India. I&apos;m currently pursuing a Software Development course at{' '}
                  <span className="text-zinc-900 font-semibold">
                    NavGurukul Foundation, Dharamshala
                  </span>
                  , where I&apos;ve spent over a year learning programming and building real-world applications.
                </p>
                </StaggerItem>
                <StaggerItem direction="fade-up-soft">
                <p>
                  I have worked on <strong className="font-semibold text-zinc-900">4 𝒍𝒊𝒗𝒆 𝒘𝒆𝒃 𝒑𝒓𝒐𝒋𝒆𝒄𝒕𝒔</strong> 𝒂𝒏𝒅 𝒈𝒂𝒊𝒏𝒆𝒅 𝒑𝒓𝒂𝒄𝒕𝒊𝒄𝒂𝒍 𝒆𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆 𝒕𝒉𝒓𝒐𝒖𝒈𝒉 𝒎𝒚 𝒊𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑 𝒂𝒕 <strong className="font-semibold text-zinc-900">𝑻𝒓𝒊𝒗𝒐𝑻𝒐𝒖𝒓𝒔</strong>. 𝑴𝒚 𝒕𝒆𝒄𝒉𝒏𝒊𝒄𝒂𝒍 𝒔𝒌𝒊𝒍𝒍𝒔 𝒊𝒏𝒄𝒍𝒖𝒅𝒆 <strong className="font-semibold text-zinc-900">𝑹𝒆𝒂𝒄𝒕.𝒋𝒔, 𝑵𝒆𝒙𝒕.𝒋𝒔, 𝑱𝒂𝒗𝒂𝑺𝒄𝒓𝒊𝒑𝒕, 𝑵𝒐𝒅𝒆.𝒋𝒔, 𝑬𝒙𝒑𝒓𝒆𝒔𝒔.𝒋𝒔, 𝑴𝒐𝒏𝒈𝒐𝑫𝑩, 𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆, 𝒂𝒏𝒅 𝑷𝒚𝒕𝒉𝒐𝒏</strong>.
                </p>
                </StaggerItem>
                <StaggerItem direction="fade-up-soft">
                <p>
                  I&apos;m passionate about full-stack development, AI-assisted coding, and problem-solving. My goal is to become a skilled Software Engineer and build impactful digital products.
                </p>
                </StaggerItem>
              </div>

              {/* Action Buttons */}
              {(onNavigateToProjects || onNavigateToContact) && (
                <StaggerItem direction="fade-up-soft" className="pt-2 flex flex-wrap items-center gap-3">
                  {onNavigateToProjects && (
                    <button
                      onClick={onNavigateToProjects}
                      className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all duration-200 shadow-sm hover:shadow-[0_4px_16px_rgba(255,106,0,0.3)] flex items-center gap-2 cursor-pointer"
                    >
                      <span>𝑬𝒙𝒑𝒍𝒐𝒓𝒆 4 𝑳𝒊𝒗𝒆 𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  {onNavigateToContact && (
                    <button
                      onClick={onNavigateToContact}
                      className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
                    >
                      <span>𝑮𝒆𝒕 𝑰𝒏 𝑻𝒐𝒖𝒄𝒉</span>
                    </button>
                  )}
                </StaggerItem>
              )}
            </StaggerContainer>

            {/* Right Column: Stats & Resume Buttons (Centered horizontally & vertically) */}
            <ScrollReveal direction="fade-up-soft" delay={0.14} className="lg:col-span-5 xl:col-span-5 flex flex-col items-center justify-center text-center self-center space-y-7 pt-4 lg:pt-0 lg:pl-4 xl:pl-8">
              
              {/* 3 Metric Counters in a row - Centered */}
              <StaggerContainer staggerDelay={0.09} className="grid grid-cols-3 gap-4 sm:gap-8 items-start justify-center text-center w-full max-w-md mx-auto">
                
                {/* Metric 1: 4+ Months experience */}
                <StaggerItem direction="fade-up-soft" className="flex flex-col items-center text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight font-sans-modern leading-none">
                    4+
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-500 mt-2.5 leading-snug">
                    Months<br />experience
                  </div>
                </StaggerItem>

                {/* Metric 2: 20+ Projects completed */}
                <StaggerItem direction="fade-up-soft" className="flex flex-col items-center text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight font-sans-modern leading-none">
                    20+
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-500 mt-2.5 leading-snug">
                    Projects<br />completed
                  </div>
                </StaggerItem>

                {/* Metric 3: 15+ Skills mastered */}
                <StaggerItem direction="fade-up-soft" className="flex flex-col items-center text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight font-sans-modern leading-none">
                    15+
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-500 mt-2.5 leading-snug">
                    Skills<br />mastered
                  </div>
                </StaggerItem>

              </StaggerContainer>

              {/* Resume Action Buttons - Centered in ONE line */}
              <ScrollReveal direction="fade-up-soft" delay={0.2} className="pt-2 flex flex-row items-center justify-center gap-2.5 sm:gap-3 w-full">
                
                {/* Download CV Button */}
                <a
                  href={PERSONAL_INFO.resumeUrl || '/resume.pdf'}
                  download="Vicky_Bhelave_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-[#5e54f3] hover:bg-[#4d42e6] active:scale-[0.98] text-white font-medium text-xs sm:text-sm rounded-xl shadow-[0_6px_20px_rgba(94,84,243,0.32)] hover:shadow-[0_8px_25px_rgba(94,84,243,0.45)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 group"
                >
                  <span>𝑫𝒐𝒘𝒏𝒍𝒐𝒂𝒅 𝑪𝑽</span>
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>

                {/* View Resume Button */}
                <a
                  href={PERSONAL_INFO.resumeUrl || '/resume.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 hover:text-zinc-950 font-medium text-xs sm:text-sm rounded-xl border border-zinc-200 hover:border-zinc-300 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-600" />
                  <span>𝑽𝒊𝒆𝒘 𝑹𝒆𝒔𝒖𝒎𝒆</span>
                </a>

              </ScrollReveal>

              {/* Social & Contact Icons: LinkedIn, GitHub, Instagram, WhatsApp, Gmail */}
              <ScrollReveal direction="fade-up-soft" delay={0.26} className="pt-1 flex items-center justify-center gap-2.5 sm:gap-3 w-full">
                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin || 'https://linkedin.com/in/vickybhelave'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="𝑳𝒊𝒏𝒌𝒆𝒅𝑰𝒏"
                  title="𝑳𝒊𝒏𝒌𝒆𝒅𝑰𝒏"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#0A66C2]/10 text-zinc-700 hover:text-[#0A66C2] border border-zinc-200 hover:border-[#0A66C2]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaLinkedinIn className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github || 'https://github.com/vickybhelave'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="𝑮𝒊𝒕𝑯𝒖𝒃"
                  title="𝑮𝒊𝒕𝑯𝒖𝒃"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-zinc-900/10 text-zinc-700 hover:text-black border border-zinc-200 hover:border-zinc-900/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaGithub className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/vicky_bhelave"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="𝑰𝒏𝒔𝒕𝒂𝒈𝒓𝒂𝒎"
                  title="𝑰𝒏𝒔𝒕𝒂𝒈𝒓𝒂𝒎"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#E4405F]/10 text-zinc-700 hover:text-[#E4405F] border border-zinc-200 hover:border-[#E4405F]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919272150600"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑"
                  title="𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#25D366]/10 text-zinc-700 hover:text-[#25D366] border border-zinc-200 hover:border-[#25D366]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>

                {/* Gmail */}
                <a
                  href={`mailto:${PERSONAL_INFO.email || 'bhelavevicky66@gmail.com'}`}
                  aria-label="𝑮𝒎𝒂𝒊𝒍"
                  title="𝑮𝒎𝒂𝒊𝒍"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white hover:bg-[#EA4335]/10 text-zinc-700 hover:text-[#EA4335] border border-zinc-200 hover:border-[#EA4335]/40 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  <SiGmail className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </ScrollReveal>

            </ScrollReveal>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
