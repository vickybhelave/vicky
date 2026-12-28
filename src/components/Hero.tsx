import React, { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { HERO_METRICS, PERSONAL_INFO } from '../data/portfolioData';
import { resolveAssetUrl, handleDocumentLinkClick } from '../utils/assetResolver';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import portraitDefaultOne from '../assets/images/vicky_hero_portrait.jpg';
import portraitDefaultProfile from '../assets/images/vicky_profile_portrait.jpg';
import { 
  ChevronRight, 
  GraduationCap,
  Code2,
  Rocket,
  Cpu,
  FileText
} from 'lucide-react';

const METRIC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Code2,
  Cpu,
  Rocket
};

const PORTRAIT_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/vicky_hero_portrait.jpg': portraitDefaultOne,
  '/src/assets/images/vicky_profile_portrait.jpg': portraitDefaultProfile,
  '/src/assets/images/vicky_hero_portrait_2.jpg': portraitDefaultProfile,
};

export function resolvePortraitSrc(src?: string): string {
  if (!src) return portraitDefaultProfile;
  return PORTRAIT_ASSET_MAP[src] ?? resolveAssetUrl(src);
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
  const portraitZoom = Number(portraitOverride?.zoom ?? PERSONAL_INFO.portraitZoom ?? 1);
  const portraitPosX = Number(portraitOverride?.posX ?? PERSONAL_INFO.portraitPosX ?? 50);
  const portraitPosY = Number(portraitOverride?.posY ?? PERSONAL_INFO.portraitPosY ?? 50);
  const portraitWidth = Number(portraitOverride?.width ?? PERSONAL_INFO.portraitWidth ?? 440);
  const portraitAspect = (portraitOverride?.aspect ?? PERSONAL_INFO.portraitAspect ?? '4/3.5') as PortraitAspect;
  const portraitCustomHeight = Number(portraitOverride?.customHeight ?? PERSONAL_INFO.portraitCustomHeight ?? 420);
  const portraitFit = portraitOverride?.fit ?? PERSONAL_INFO.portraitFit ?? 'cover';
  const portraitRadius = Number(portraitOverride?.radius ?? PERSONAL_INFO.portraitRadius ?? 9999);
  const portraitShape = ((PERSONAL_INFO as Record<string, any>).portraitShape ?? (portraitRadius >= 999 ? 'circle' : 'rounded')) as 'circle' | 'rounded' | 'square';
  const isCircle = portraitShape === 'circle' || portraitRadius >= 999;
  const effectiveAspect = isCircle ? '1/1' : portraitAspect;
  const effectiveRadius = isCircle ? '9999px' : portraitShape === 'square' ? '0px' : `${portraitRadius}px`;

  const heroGreeting = portraitOverride?.greeting ?? PERSONAL_INFO.heroGreeting ?? 'Hello !';
  const heroName = portraitOverride?.name ?? PERSONAL_INFO.heroName ?? 'Vicky Bhelave';
  const heroRole = portraitOverride?.role ?? PERSONAL_INFO.heroRole ?? 'Full Stack Developer';
  const prefersReducedMotion = useReducedMotion();

  const rolesList = useMemo(() => {
    const raw = (heroRole || '').trim();
    if (!raw || /^full[\s-]*stack developer$/i.test(raw)) {
      return [
        'AI-Assisted Developer',
        'Frontend Developer',
        'Full-Stack Developer',
      ];
    }
    const parts = raw
      .split(/[,|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length > 0 ? parts : ['AI-Assisted Developer', 'Frontend Developer', 'Full-Stack Developer'];
  }, [heroRole]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRoleTarget = rolesList[roleIndex % rolesList.length] || heroRole;

  useEffect(() => {
    setRoleIndex(0);
    setTypedLength(0);
    setIsDeleting(false);
  }, [rolesList]);

  useEffect(() => {
    if (rolesList.length === 0) return undefined;

    if (prefersReducedMotion) {
      setTypedLength(currentRoleTarget.length);
      if (rolesList.length <= 1) return undefined;
      const timer = window.setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % rolesList.length);
      }, 2600);
      return () => window.clearInterval(timer);
    }

    if (!isDeleting && typedLength < currentRoleTarget.length) {
      const timer = window.setTimeout(() => {
        setTypedLength((prev) => prev + 1);
      }, 65);
      return () => window.clearTimeout(timer);
    }

    if (!isDeleting && typedLength >= currentRoleTarget.length) {
      if (rolesList.length <= 1) return undefined;
      const timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1600);
      return () => window.clearTimeout(timer);
    }

    if (isDeleting && typedLength > 0) {
      const timer = window.setTimeout(() => {
        setTypedLength((prev) => prev - 1);
      }, 36);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % rolesList.length);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [currentRoleTarget, isDeleting, prefersReducedMotion, rolesList.length, typedLength]);

  const activeRoleText = currentRoleTarget.slice(0, typedLength);
  const heroBio =
    portraitOverride?.bio ??
    PERSONAL_INFO.heroBio ??
    "𝐈’𝐦 𝐕𝐢𝐜𝐤𝐲 𝐀𝐬𝐡𝐨𝐤 𝐁𝐡𝐞𝐥𝐚𝐯𝐞, 𝐚 𝐩𝐚𝐬𝐬𝐢𝐨𝐧𝐚𝐭𝐞 𝐅𝐮𝐥𝐥-𝐒𝐭𝐚𝐜𝐤 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐞𝐫 𝐰𝐢𝐭𝐡 𝐡𝐚𝐧𝐝𝐬-𝐨𝐧 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐰𝐨𝐫𝐤𝐢𝐧𝐠 𝐨𝐧 𝟑 𝐥𝐢𝐯𝐞 𝐰𝐞𝐛 𝐩𝐫𝐨𝐣𝐞𝐜𝐭𝐬. 𝐈 𝐛𝐮𝐢𝐥𝐝 𝐫𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐯𝐞, 𝐮𝐬𝐞𝐫-𝐟𝐫𝐢𝐞𝐧𝐝𝐥𝐲 𝐚𝐩𝐩𝐥𝐢𝐜𝐚𝐭𝐢𝐨𝐧𝐬 𝐮𝐬𝐢𝐧𝐠 𝐑𝐞𝐚𝐜𝐭.𝐣𝐬, 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭, 𝐍𝐨𝐝𝐞.𝐣𝐬, 𝐄𝐱𝐩𝐫𝐞𝐬𝐬.𝐣𝐬, 𝐌𝐨𝐧𝐠𝐨𝐃𝐁, 𝐚𝐧𝐝 𝐅𝐢𝐫𝐞𝐛𝐚𝐬𝐞. 𝐈 𝐞𝐧𝐣𝐨𝐲 𝐬𝐨𝐥𝐯𝐢𝐧𝐠 𝐩𝐫𝐨𝐛𝐥𝐞𝐦𝐬, 𝐢𝐧𝐭𝐞𝐠𝐫𝐚𝐭𝐢𝐧𝐠 𝐀𝐏𝐈𝐬, 𝐚𝐧𝐝 𝐮𝐬𝐢𝐧𝐠 𝐀𝐈 𝐭𝐨𝐨𝐥𝐬 𝐭𝐨 𝐛𝐮𝐢𝐥𝐝 𝐞𝐟𝐟𝐢𝐜𝐢𝐞𝐧𝐭 𝐝𝐢𝐠𝐢𝐭𝐚𝐥 𝐬𝐨𝐥𝐮𝐭𝐢𝐨𝐧𝐬.";
  const resumeUrl = portraitOverride?.resumeUrl ?? PERSONAL_INFO.resumeUrl ?? '/resume.pdf';
  const resolvedResumeUrl = resolveAssetUrl(resumeUrl);
  const primaryCtaText = PERSONAL_INFO.heroCtaPrimaryText || 'EXPLORE MY WORK';
  const primaryCtaLink = (PERSONAL_INFO as Record<string, any>).heroCtaPrimaryLink || '#projects';
  const secondaryCtaText = PERSONAL_INFO.heroCtaSecondaryText || 'VIEW RESUME';
  const customSecondaryLink = (PERSONAL_INFO as Record<string, any>).heroCtaSecondaryLink;
  const isStaleResumeLink =
    !customSecondaryLink ||
    customSecondaryLink === '/resume.pdf' ||
    customSecondaryLink.startsWith('/uploads/') ||
    customSecondaryLink.startsWith('/api/media/file/') ||
    customSecondaryLink.startsWith('data:application/pdf');
  const rawSecondaryLink =
    customSecondaryLink && !isStaleResumeLink ? customSecondaryLink : resumeUrl;
  const secondaryCtaLink = rawSecondaryLink?.startsWith('#') ? rawSecondaryLink : resolveAssetUrl(rawSecondaryLink);
  const tertiaryCtaText = PERSONAL_INFO.heroCtaTertiaryText || 'CONTACT ME';
  const tertiaryCtaLink = (PERSONAL_INFO as Record<string, any>).heroCtaTertiaryLink || '#contact';

  const handleCtaNavigation = (link: string, fallbackHandler: () => void) => {
    if (!link || link.startsWith('#')) {
      const targetId = link.replace(/^#/, '');
      if (!targetId || targetId === 'projects') {
        if (link === '#projects') {
          onExploreWork();
          return;
        }
        if (link === '#contact') {
          onContactMe();
          return;
        }
      }
      const el = targetId ? document.getElementById(targetId) : null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      fallbackHandler();
      return;
    }
    if (link.startsWith('http://') || link.startsWith('https://')) {
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }
    window.location.href = link;
  };
  const heroBgImage = PERSONAL_INFO.heroBackgroundImage ? resolveAssetUrl(PERSONAL_INFO.heroBackgroundImage) : '';
  const heroLayout = PERSONAL_INFO.heroLayout === 'centered' ? 'centered' : 'split';
  const metrics = HERO_METRICS.length > 0 ? HERO_METRICS : [];

  const frameStyle: React.CSSProperties = {
    maxWidth: `min(84vw, ${Math.min(680, Math.max(200, portraitWidth))}px)`,
    ...(effectiveAspect === 'custom'
      ? { height: `min(84vw, ${Math.min(680, Math.max(180, portraitCustomHeight))}px)` }
      : { aspectRatio: getAspectRatioValue(effectiveAspect) })
  };
  return (
    <section 
      id="hero" 
      className="w-full mt-0 mb-4 sm:mb-6 bg-white border-b border-zinc-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.05)] rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[42px] overflow-hidden relative"
    >
      {heroBgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${heroBgImage})` }}
          aria-hidden="true"
        />
      )}
      <div className="w-full max-w-[1600px] mx-auto lg:min-h-[calc(100vh-4.25rem)] flex flex-col justify-between pt-4 sm:pt-5 lg:pt-3 pb-5 sm:pb-6 px-4 sm:px-8 xl:px-14 cyber-grid relative">

      {/* Main Asymmetrical Split Hero Body */}
      <div className={heroLayout === 'centered' ? 'flex flex-col items-center text-center gap-6 sm:gap-8 flex-1 z-10 pt-2' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center flex-1 z-10 pt-0'}>
        
        {/* CENTER / LEFT CONTENT (7 Columns on large screens) */}
        <div className={heroLayout === 'centered' ? 'max-w-3xl w-full space-y-4 sm:space-y-5 min-w-0' : 'lg:col-span-7 xl:col-span-7 space-y-3.5 sm:space-y-5 lg:pr-6 min-w-0 text-center lg:text-left'}>

          {/* Main Hero Heading */}
          <div className="space-y-1.5 sm:space-y-2.5">
            <ScrollReveal direction="left">
              <div className="text-xl sm:text-3xl md:text-3xl xl:text-4xl font-bold font-sans-modern text-[#3b82f6] tracking-tight">
                {heroGreeting}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="center" delay={0.05}>
              <h1 className="text-[1.85rem] sm:text-4xl md:text-5xl lg:text-5xl xl:text-[3.5rem] 2xl:text-6xl font-black font-sans-modern tracking-tight leading-tight flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 sm:gap-x-3 sm:whitespace-nowrap">
                <span className="text-zinc-900">𝑰'𝑴</span>
                <span className="bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] bg-clip-text text-transparent">
                  {heroName}
                </span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={0.1}>
              <div className="min-h-[2rem] sm:min-h-[2.35rem] md:min-h-[2.6rem] xl:min-h-[2.9rem] pt-0.5 flex items-center justify-center lg:justify-start">
                <p
                  aria-label={currentRoleTarget}
                  className="text-lg sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-bold font-sans-modern text-zinc-700 tracking-tight inline-flex items-center"
                >
                  <span>{activeRoleText}</span>
                  <span
                    className="inline-block w-[2.5px] sm:w-[3px] h-[0.95em] bg-[#FF6A00] ml-1 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                </p>
              </div>
              <p className="text-sm sm:text-base md:text-[17px] text-zinc-600 font-sans-modern leading-relaxed max-w-2xl mx-auto lg:mx-0 pt-1.5">
                {heroBio}
              </p>
            </ScrollReveal>
          </div>

          {/* Modern Technical CTA Buttons */}
          <ScrollReveal direction="up" delay={0.16} className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-2 sm:pt-3 w-full">
            <button
              onClick={() => handleCtaNavigation(primaryCtaLink, onExploreWork)}
              className="group relative col-span-2 sm:col-span-1 w-full sm:w-auto px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(255,106,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,106,0,0.45)] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap hover:-translate-y-0.5"
            >
              <span>{primaryCtaText}</span>
              <ChevronRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={secondaryCtaLink || resolvedResumeUrl}
              target={secondaryCtaLink?.startsWith('#') ? undefined : '_blank'}
              rel={secondaryCtaLink?.startsWith('#') ? undefined : 'noopener noreferrer'}
              onClick={(e) => {
                if (secondaryCtaLink?.startsWith('#')) return;
                handleDocumentLinkClick(e, rawSecondaryLink || resumeUrl);
              }}
              className="group relative w-full sm:w-auto px-3 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-white border border-zinc-300 hover:border-[#FF6A00] text-zinc-900 hover:text-[#FF6A00] font-sans-modern font-semibold text-[11px] sm:text-xs tracking-wider uppercase transition-all hover:bg-orange-50/20 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shadow-2xs hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
              <span>{secondaryCtaText}</span>
            </a>

            <button
              onClick={() => handleCtaNavigation(tertiaryCtaLink, onContactMe)}
              className="group relative w-full sm:w-auto px-3 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-zinc-100 border border-zinc-200 hover:border-[#FF6A00] text-zinc-800 hover:text-[#FF6A00] font-sans-modern font-semibold text-[11px] sm:text-xs tracking-wider uppercase transition-all hover:bg-zinc-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <span className="text-[#FF6A00] font-bold shrink-0">//</span>
              <span>{tertiaryCtaText}</span>
            </button>
          </ScrollReveal>



        </div>

        {/* RIGHT SIDE: Portrait */}
        <ScrollReveal direction="right" delay={0.08} className="lg:col-span-5 xl:col-span-5 w-full relative flex items-center justify-center">
          
          {/* Subtle Ambient soft highlight behind Portrait */}
          <div 
            className="absolute -inset-4 rounded-full pointer-events-none opacity-30 blur-3xl bg-[#FF6A00]/20"
            aria-hidden="true"
          />

          {/* Outer Technical Frame */}
          <div className="relative w-full mx-auto group" style={{ maxWidth: frameStyle.maxWidth }}>
            <div
              className={`relative w-full ${
                isCircle
                  ? 'rounded-full border-2 border-[#FF6A00]/75 overflow-hidden shadow-[0_0_32px_rgba(255,106,0,0.22)] group-hover:border-[#FF6A00] transition-colors'
                  : ''
              }`}
              style={
                effectiveAspect === 'custom'
                  ? { height: frameStyle.height }
                  : { aspectRatio: frameStyle.aspectRatio }
              }
            >
              {/* Corner Reticles (Rectangular frames only) */}
              {!isCircle && (
                <>
                  <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-[#FF6A00] z-20" />
                  <div className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-[#FF6A00] z-20" />
                  <div className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-[#FF6A00] z-20" />
                  <div className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-[#FF6A00] z-20" />
                </>
              )}

              {/* Portrait Image Container */}
              <div
                className={`relative w-full h-full overflow-hidden ${
                  isCircle
                    ? 'bg-transparent'
                    : 'bg-zinc-100 border border-zinc-200 group-hover:border-[#FF6A00] transition-colors shadow-sm'
                }`}
                style={{ borderRadius: effectiveRadius }}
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
                    className={`w-full h-full ${portraitFit === 'contain' ? 'object-contain' : 'object-cover'} lg:grayscale-[72%] brightness-100 contrast-100 lg:group-hover:grayscale-0 lg:group-active:grayscale-0 lg:group-hover:scale-105 transition-all duration-500 ease-out`}
                    style={{ objectPosition: `${portraitPosX}% ${portraitPosY}%` }}
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </div>

                {/* Light subtle vignette (desktop hover only; always clear color on mobile/tablet) */}
                <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent group-hover:opacity-0 group-active:opacity-0 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          </div>

        </ScrollReveal>
      </div>

      {/* Bottom Metric Highlight Cards (Below Image and Buttons) */}
      <StaggerContainer staggerDelay={0.08} className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 pt-6 sm:pt-4 pb-1 z-10">
        {metrics.map((metric) => {
          const IconComponent = METRIC_ICONS[metric.iconName || 'GraduationCap'] || GraduationCap;
          return (
            <StaggerItem key={metric.id} direction="up" className="min-w-0">
              <div className="h-full p-3 sm:p-4 bg-white border border-zinc-200/90 hover:border-[#4f46e5]/60 rounded-2xl shadow-xs hover:shadow-[0_12px_28px_-6px_rgba(79,70,229,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-2.5 sm:gap-3.5">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#eef2ff] border border-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                  <IconComponent className="w-4 h-4 sm:w-6 sm:h-6 text-[#4f46e5]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-3xl font-black font-sans-modern text-zinc-900 group-hover:text-[#4f46e5] transition-colors leading-none">
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-sm font-medium font-sans-modern text-zinc-500 mt-1 sm:whitespace-nowrap leading-tight">
                    {metric.label}
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
      </div>
    </section>
  );
};
