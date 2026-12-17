import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import portraitDefaultOne from '../assets/images/vicky_hero_portrait.jpg';
import portraitDefaultTwo from '../assets/images/vicky_hero_portrait_2.jpg';
import { 
  ChevronRight, 
  GraduationCap,
  Code2,
  Rocket,
  Cpu,
  FileText
} from 'lucide-react';

const PORTRAIT_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/vicky_hero_portrait.jpg': portraitDefaultOne,
  '/src/assets/images/vicky_hero_portrait_2.jpg': portraitDefaultTwo
};

export function resolvePortraitSrc(src?: string): string {
  if (!src) return portraitDefaultTwo;
  return PORTRAIT_ASSET_MAP[src] ?? src;
}

export type PortraitAspect = '4/3.5' | '1/1' | '3/4' | '4/3' | '16/10' | 'custom';

export function getAspectRatioValue(aspect?: string): string {
  switch (aspect) {
    case '1/1':
      return '1 / 1';
    case '3/4':
      return '3 / 4';
    case '4/3':
      return '4 / 3';
    case '16/10':
      return '16 / 10';
    case '4/3.5':
    default:
      return '4 / 3.5';
  }
}

interface HeroProps {
  onExploreWork: () => void;
  onContactMe: () => void;
  portraitOverride?: {
    image?: string;
    zoom?: number;
    posX?: number;
    posY?: number;
    width?: number;
    aspect?: PortraitAspect;
    customHeight?: number;
    fit?: 'cover' | 'contain';
    radius?: number;
    greeting?: string;
    name?: string;
    role?: string;
    bio?: string;
    statusBadge?: string;
    resumeUrl?: string;
  };
}

export const Hero: React.FC<HeroProps> = ({ 
  onExploreWork, 
  onContactMe,
  portraitOverride
}) => {
  const portraitSrc = resolvePortraitSrc(portraitOverride?.image ?? PERSONAL_INFO.portraitImage);
  const portraitZoom = Number(portraitOverride?.zoom ?? PERSONAL_INFO.portraitZoom ?? 1.08);
  const portraitPosX = Number(portraitOverride?.posX ?? PERSONAL_INFO.portraitPosX ?? 54);
  const portraitPosY = Number(portraitOverride?.posY ?? PERSONAL_INFO.portraitPosY ?? 56);
  const portraitWidth = Number(portraitOverride?.width ?? PERSONAL_INFO.portraitWidth ?? 440);
  const portraitAspect = (portraitOverride?.aspect ?? PERSONAL_INFO.portraitAspect ?? '4/3.5') as PortraitAspect;
  const portraitCustomHeight = Number(portraitOverride?.customHeight ?? PERSONAL_INFO.portraitCustomHeight ?? 420);
  const portraitFit = portraitOverride?.fit ?? PERSONAL_INFO.portraitFit ?? 'cover';
  const portraitRadius = Number(portraitOverride?.radius ?? PERSONAL_INFO.portraitRadius ?? 12);

  const heroGreeting = portraitOverride?.greeting ?? PERSONAL_INFO.heroGreeting ?? 'Hello !';
  const heroName = portraitOverride?.name ?? PERSONAL_INFO.heroName ?? 'Vicky Bhelave';
  const heroRole = portraitOverride?.role ?? PERSONAL_INFO.heroRole ?? 'Full Stack Developer';
  const heroBio =
    portraitOverride?.bio ??
    PERSONAL_INFO.heroBio ??
    "I’m Vicky Ashok Bhelave, a passionate Full-Stack Developer with hands-on experience working on 3 live web projects. I build responsive, user-friendly applications using React.js, JavaScript, Node.js, Express.js, MongoDB, and Firebase. I enjoy solving problems, integrating APIs, and using AI tools to build efficient digital solutions";
  const heroStatusBadge = portraitOverride?.statusBadge ?? PERSONAL_INFO.heroStatusBadge ?? 'READY TO BUILD';
  const resumeUrl = portraitOverride?.resumeUrl ?? PERSONAL_INFO.resumeUrl ?? '/resume.pdf';

  const frameStyle: React.CSSProperties = {
    maxWidth: `${Math.min(680, Math.max(200, portraitWidth))}px`,
    ...(portraitAspect === 'custom'
      ? { height: `${Math.min(680, Math.max(180, portraitCustomHeight))}px` }
      : { aspectRatio: getAspectRatioValue(portraitAspect) })
  };
  return (
    <section 
      id="hero" 
      className="w-full mt-0 mb-4 sm:mb-6 bg-white border-b border-zinc-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.05)] rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[42px] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto min-h-[calc(100vh-4.25rem)] flex flex-col justify-between pt-2 sm:pt-3 pb-4 sm:pb-6 px-4 sm:px-8 xl:px-14 cyber-grid relative">

      {/* Main Asymmetrical Split Hero Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center flex-1 z-10 pt-0">
        
        {/* CENTER / LEFT CONTENT (7 Columns on large screens) */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-4 sm:space-y-5 lg:pr-6">

          {/* Main Hero Heading */}
          <div className="space-y-1.5 sm:space-y-2.5">
            <ScrollReveal direction="left">
              <div className="text-2xl sm:text-3xl md:text-3xl xl:text-4xl font-bold font-sans-modern text-[#3b82f6] tracking-tight">
                {heroGreeting}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="center" delay={0.05}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-[3.5rem] 2xl:text-6xl font-black font-sans-modern tracking-tight leading-tight whitespace-nowrap">
                <span className="text-zinc-900 mr-2 sm:mr-3">𝑰'𝑴</span>
                <span className="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent whitespace-nowrap">
                  {heroName}
                </span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={0.1}>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-bold font-sans-modern text-zinc-700 tracking-tight pt-0.5">
                {heroRole}
              </p>
              <p className="text-sm sm:text-base md:text-[17px] text-zinc-600 font-sans-modern leading-relaxed max-w-2xl pt-1.5">
                {heroBio}
              </p>
            </ScrollReveal>
          </div>

          {/* Modern Technical CTA Buttons */}
          <ScrollReveal direction="up" delay={0.16} className="flex flex-wrap items-stretch sm:items-center gap-3 pt-2 sm:pt-3">
            <button
              onClick={() => onExploreWork()}
              className="group relative px-6 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(255,106,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,106,0,0.45)] cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <span>𝑬𝑿𝑷𝑳𝑶𝑹𝑬 𝑴𝒀 𝑾𝑶𝑹𝑲</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-5 py-3.5 rounded-xl bg-white border border-zinc-300 hover:border-[#FF6A00] text-zinc-900 hover:text-[#FF6A00] font-sans-modern font-semibold text-xs tracking-wider uppercase transition-all hover:bg-orange-50/20 cursor-pointer flex items-center justify-center gap-2 shadow-2xs hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF6A00]" />
              <span>𝑽𝑰𝑬𝑾 𝑹𝑬𝑺𝑼𝑴𝑬</span>
            </a>

            <button
              onClick={() => onContactMe()}
              className="group relative px-5 py-3.5 rounded-xl bg-zinc-100 border border-zinc-200 hover:border-[#FF6A00] text-zinc-800 hover:text-[#FF6A00] font-sans-modern font-semibold text-xs tracking-wider uppercase transition-all hover:bg-zinc-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="text-[#FF6A00] font-bold">//</span>
              <span>𝑪𝑶𝑵𝑻𝑨𝑪𝑻 𝑴𝑬</span>
            </button>
          </ScrollReveal>



        </div>

        {/* RIGHT SIDE: Portrait */}
        <ScrollReveal direction="right" delay={0.08} className="lg:col-span-5 xl:col-span-5 relative flex items-center justify-center">
          
          {/* Subtle Ambient soft highlight behind Portrait */}
          <div 
            className="absolute -inset-4 rounded-full pointer-events-none opacity-30 blur-3xl bg-[#FF6A00]/20"
            aria-hidden="true"
          />

          {/* Outer Technical Frame */}
          <div className="relative w-full mx-auto group" style={{ maxWidth: frameStyle.maxWidth }}>
            <div
              className="relative w-full"
              style={
                portraitAspect === 'custom'
                  ? { height: frameStyle.height }
                  : { aspectRatio: frameStyle.aspectRatio }
              }
            >
              {/* Corner Reticles */}
              <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-[#FF6A00] z-20" />
              <div className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-[#FF6A00] z-20" />
              <div className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-[#FF6A00] z-20" />
              <div className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-[#FF6A00] z-20" />

              {/* Micro-labels floating on image */}
              <div className="absolute top-3 left-4 z-20 text-[10px] font-mono text-zinc-900 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded border border-zinc-200 shadow-2xs font-semibold">
                DEVELOPER // <span className="text-[#FF6A00]">𝑺𝒀𝑺: 𝑨𝑪𝑻𝑰𝑽𝑬</span>
              </div>
              <div className="absolute bottom-3 right-4 z-20 text-[10px] font-mono text-zinc-900 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded border border-zinc-200 shadow-2xs flex items-center gap-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-ping" />
                <span>{heroStatusBadge}</span>
              </div>

              {/* Portrait Image Container */}
              <div
                className="relative w-full h-full overflow-hidden bg-zinc-100 border border-zinc-200 group-hover:border-[#FF6A00] transition-colors shadow-sm"
                style={{ borderRadius: `${portraitRadius}px` }}
              >
                <div
                  className="w-full h-full transition-transform duration-300 ease-out"
                  style={{
                    transform: `scale(${portraitZoom})`,
                    transformOrigin: `${portraitPosX}% ${portraitPosY}%`
                  }}
                >
                  <img
                    src={portraitSrc}
                    alt="Developer Portrait"
                    className={`w-full h-full ${portraitFit === 'contain' ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-700 ease-out`}
                    style={{ objectPosition: `${portraitPosX}% ${portraitPosY}%` }}
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </div>

                {/* Gentle bottom shadow blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Diagnostic readout below portrait */}
            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 px-1 gap-2">
              <span className="truncate">DEV: {heroName.toUpperCase()}</span>
              <span className="truncate">SPECIALTY: {heroRole.toUpperCase()}</span>
              <span className="text-[#FF6A00] font-semibold shrink-0">VERIFIED</span>
            </div>
          </div>

        </ScrollReveal>
      </div>

      {/* Bottom Metric Highlight Cards (Below Image and Buttons) */}
      <StaggerContainer staggerDelay={0.08} className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 pt-4 pb-1 z-10">
        
        {/* Card 1: Year of Learning (Previously 3) */}
        <StaggerItem direction="up">
        <div className="h-full p-3.5 sm:p-4 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#eef2ff] border border-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f46e5]" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-sans-modern text-zinc-900 group-hover:text-[#4f46e5] transition-colors leading-none">
              1+
            </div>
            <div className="text-xs sm:text-sm font-medium font-sans-modern text-zinc-500 mt-1 sm:whitespace-nowrap">
              Year of Learning
            </div>
          </div>
        </div>
        </StaggerItem>

        {/* Card 2: Hours of Code (Previously 1) */}
        <StaggerItem direction="up">
        <div className="h-full p-3.5 sm:p-4 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#eef2ff] border border-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f46e5]" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-sans-modern text-zinc-900 group-hover:text-[#4f46e5] transition-colors leading-none">
              1,200+
            </div>
            <div className="text-xs sm:text-sm font-medium font-sans-modern text-zinc-500 mt-1 sm:whitespace-nowrap">
              Hours of Code
            </div>
          </div>
        </div>
        </StaggerItem>

        {/* Card 3: Technologies Learned (Previously 4) */}
        <StaggerItem direction="up">
        <div className="h-full p-3.5 sm:p-4 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#eef2ff] border border-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
            <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f46e5]" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-sans-modern text-zinc-900 group-hover:text-[#4f46e5] transition-colors leading-none">
              5+
            </div>
            <div className="text-xs sm:text-sm font-medium font-sans-modern text-zinc-500 mt-1 sm:whitespace-nowrap">
              Technologies Learned
            </div>
          </div>
        </div>
        </StaggerItem>

        {/* Card 4: Projects Built (Previously 2) */}
        <StaggerItem direction="up">
        <div className="h-full p-3.5 sm:p-4 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#eef2ff] border border-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
            <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f46e5]" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-sans-modern text-zinc-900 group-hover:text-[#4f46e5] transition-colors leading-none">
              10+
            </div>
            <div className="text-xs sm:text-sm font-medium font-sans-modern text-zinc-500 mt-1 sm:whitespace-nowrap">
              Projects Built
            </div>
          </div>
        </div>
        </StaggerItem>

      </StaggerContainer>
      </div>
    </section>
  );
};
