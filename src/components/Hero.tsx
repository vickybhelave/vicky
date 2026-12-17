import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { 
  ChevronRight, 
  GraduationCap,
  Code2,
  Rocket,
  Cpu,
  FileText
} from 'lucide-react';

interface HeroProps {
  onExploreWork: () => void;
  onContactMe: () => void;
  portraitOverride?: {
    image?: string;
    zoom?: number;
    posX?: number;
    posY?: number;
  };
}

export const Hero: React.FC<HeroProps> = ({ 
  onExploreWork, 
  onContactMe,
  portraitOverride
}) => {
  const portraitSrc = portraitOverride?.image ?? PERSONAL_INFO.portraitImage;
  const portraitZoom = portraitOverride?.zoom ?? PERSONAL_INFO.portraitZoom ?? 1.08;
  const portraitPosX = portraitOverride?.posX ?? PERSONAL_INFO.portraitPosX ?? 54;
  const portraitPosY = portraitOverride?.posY ?? PERSONAL_INFO.portraitPosY ?? 56;
  return (
    <section 
      id="hero" 
      className="w-full mt-0 mb-6 sm:mb-8 bg-white border-b border-zinc-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.05)] rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[42px] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto min-h-[calc(100vh-4rem)] flex flex-col justify-start pt-1 sm:pt-2 md:pt-3 pb-8 sm:pb-12 px-4 sm:px-8 xl:px-14 cyber-grid relative">

      {/* Main Asymmetrical Split Hero Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center flex-1 z-10 pt-0">
        
        {/* CENTER / LEFT CONTENT (7 Columns on large screens) */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-6 lg:pr-6">

          {/* Main Hero Heading */}
          <div className="space-y-2 sm:space-y-3">
            <ScrollReveal direction="left">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans-modern text-[#3b82f6] tracking-tight">
                Hello !
              </div>
            </ScrollReveal>
            <ScrollReveal direction="center" delay={0.05}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black font-sans-modern tracking-tight leading-tight whitespace-nowrap">
                <span className="text-zinc-900 mr-2 sm:mr-3.5">𝑰'𝑴</span>
                <span className="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent whitespace-nowrap">
                  Vicky Bhelave
                </span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={0.1}>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-sans-modern text-zinc-700 tracking-tight pt-1">
                Full Stack Developer
              </p>
              <p className="text-sm sm:text-base md:text-lg text-zinc-600 font-sans-modern leading-relaxed max-w-2xl pt-2">
𝑰’𝒎 𝑽𝒊𝒄𝒌𝒚 𝑨𝒔𝒉𝒐𝒌 𝑩𝒉𝒆𝒍𝒂𝒗𝒆, 𝒂 𝒑𝒂𝒔𝒔𝒊𝒐𝒏𝒂𝒕𝒆 𝑭𝒖𝒍𝒍-𝑺𝒕𝒂𝒄𝒌 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 𝒘𝒊𝒕𝒉 𝒉𝒂𝒏𝒅𝒔-𝒐𝒏 𝒆𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆 𝒘𝒐𝒓𝒌𝒊𝒏𝒈 𝒐𝒏 𝟑 𝒍𝒊𝒗𝒆 𝒘𝒆𝒃 𝒑𝒓𝒐𝒋𝒆𝒄𝒕𝒔. 𝑰 𝒃𝒖𝒊𝒍𝒅 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒗𝒆, 𝒖𝒔𝒆𝒓-𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒂𝒑𝒑𝒍𝒊𝒄𝒂𝒕𝒊𝒐𝒏𝒔 𝒖𝒔𝒊𝒏𝒈 𝑹𝒆𝒂𝒄𝒕.𝒋𝒔, 𝑱𝒂𝒗𝒂𝑺𝒄𝒓𝒊𝒑𝒕, 𝑵𝒐𝒅𝒆.𝒋𝒔, 𝑬𝒙𝒑𝒓𝒆𝒔𝒔.𝒋𝒔, 𝑴𝒐𝒏𝒈𝒐𝑫𝑩, 𝒂𝒏𝒅 𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆. 𝑰 𝒆𝒏𝒋𝒐𝒚 𝒔𝒐𝒍𝒗𝒊𝒏𝒈 𝒑𝒓𝒐𝒃𝒍𝒆𝒎𝒔, 𝒊𝒏𝒕𝒆𝒈𝒓𝒂𝒕𝒊𝒏𝒈 𝑨𝑷𝑰𝒔, 𝒂𝒏𝒅 𝒖𝒔𝒊𝒏𝒈 𝑨𝑰 𝒕𝒐𝒐𝒍𝒔 𝒕𝒐 𝒃𝒖𝒊𝒍𝒅 𝒆𝒇𝒇𝒊𝒄𝒊𝒆𝒏𝒕 𝒅𝒊𝒈𝒊𝒕𝒂𝒍 𝒔𝒐𝒍𝒖𝒕𝒊𝒐𝒏𝒔              </p>
            </ScrollReveal>
          </div>

          {/* Modern Technical CTA Buttons */}
          <ScrollReveal direction="up" delay={0.16} className="flex flex-wrap items-stretch sm:items-center gap-3.5 pt-4">
            <button
              onClick={() => onExploreWork()}
              className="group relative px-6 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(255,106,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,106,0,0.45)] cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <span>𝑬𝑿𝑷𝑳𝑶𝑹𝑬 𝑴𝒀 𝑾𝑶𝑹𝑲</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl || '/resume.pdf'}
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
          <div className="relative w-full max-w-[480px] aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/3.5] mx-auto group">
            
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
              <span>𝑹𝑬𝑨𝑫𝒀 𝑻𝑶 𝑩𝑼𝑰𝑳𝑫</span>
            </div>

            {/* Portrait Image Container */}
            <div className="relative w-full h-full overflow-hidden bg-zinc-100 rounded-xl border border-zinc-200 group-hover:border-[#FF6A00] transition-colors shadow-sm">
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
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ objectPosition: `${portraitPosX}% ${portraitPosY}%` }}
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
              </div>

              {/* Gentle bottom shadow blend */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Diagnostic readout below portrait */}
            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 px-1">
              <span>𝑫𝑬𝑽: 𝑽𝑰𝑪𝑲𝒀 𝑩𝑯𝑬𝑳𝑨𝑽𝑬</span>
              <span>𝑺𝑷𝑬𝑪𝑰𝑨𝑳𝑻𝒀: 𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲</span>
              <span className="text-[#FF6A00] font-semibold">𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫</span>
            </div>
          </div>

        </ScrollReveal>
      </div>

      {/* Bottom Metric Highlight Cards (Below Image and Buttons) */}
      <StaggerContainer staggerDelay={0.08} className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 pt-6 pb-2 z-10">
        
        {/* Card 1: Year of Learning (Previously 3) */}
        <StaggerItem direction="up">
        <div className="h-full p-4 sm:p-5 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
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
        <div className="h-full p-4 sm:p-5 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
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
        <div className="h-full p-4 sm:p-5 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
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
        <div className="h-full p-4 sm:p-5 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-3 sm:gap-3.5">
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
