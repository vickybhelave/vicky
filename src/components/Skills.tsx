import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CMS_SKILLS } from '../data/portfolioData';
import {
  EASE_SMOOTH,
  ScrollReveal
} from './MotionPrimitives';
import {
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiMongodb,
  SiExpress,
  SiPython,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiHtml5,
  SiCss,
  SiRender,
  SiWindsurf,
  SiWordpress,
  SiNumpy,
  SiStreamlit,
  SiNextdotjs,
  SiTypescript,
  SiFirebase,
  SiDocker,
  SiLinux,
  SiPostman
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Search,
  X,
  Code2,
  Layers,
  Terminal,
  ChevronDown,
  ChevronUp,
  Database,
  Cpu
} from 'lucide-react';

export type SkillCategoryType = 'fullstack' | 'tools';

export interface SkillCardItem {
  id: string;
  name: string;
  renderTitle?: React.ReactNode;
  category: SkillCategoryType;
  categoryLabel: string;
  renderIcon: () => React.ReactNode;
}

function renderDynamicSkillIcon(iconName: string, color?: string): React.ReactNode {
  switch (iconName) {
    case 'SiHtml5':
      return <SiHtml5 className="w-10 h-10 sm:w-11 sm:h-11 text-[#E34F26] shrink-0" />;
    case 'SiCss':
      return <SiCss className="w-10 h-10 sm:w-11 sm:h-11 text-[#1572B6] shrink-0" />;
    case 'SiTailwindcss':
      return <SiTailwindcss className="w-10 h-10 sm:w-11 sm:h-11 text-[#06B6D4] shrink-0" />;
    case 'SiJavascript':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#F7DF1E] flex items-center justify-center text-black font-sans font-black text-base sm:text-lg tracking-tight shrink-0 shadow-2xs">
          JS
        </div>
      );
    case 'SiReact':
      return <SiReact className="w-10 h-10 sm:w-11 sm:h-11 text-[#00D8FF] shrink-0" />;
    case 'SiNodedotjs':
      return <SiNodedotjs className="w-10 h-10 sm:w-11 sm:h-11 text-[#539E43] shrink-0" />;
    case 'SiExpress':
      return <SiExpress className="w-10 h-10 sm:w-11 sm:h-11 text-zinc-900 shrink-0" />;
    case 'SiMongodb':
      return <SiMongodb className="w-10 h-10 sm:w-11 sm:h-11 text-[#47A248] shrink-0" />;
    case 'SiWordpress':
      return <SiWordpress className="w-10 h-10 sm:w-11 sm:h-11 text-[#21759B] shrink-0" />;
    case 'SiPython':
      return <SiPython className="w-10 h-10 sm:w-11 sm:h-11 text-[#3776AB] shrink-0" />;
    case 'SiNumpy':
      return <SiNumpy className="w-10 h-10 sm:w-11 sm:h-11 text-[#013243] shrink-0" />;
    case 'SiStreamlit':
      return <SiStreamlit className="w-10 h-10 sm:w-11 sm:h-11 text-[#FF4B4B] shrink-0" />;
    case 'SiNextdotjs':
      return <SiNextdotjs className="w-10 h-10 sm:w-11 sm:h-11 text-zinc-900 shrink-0" />;
    case 'SiTypescript':
      return <SiTypescript className="w-10 h-10 sm:w-11 sm:h-11 text-[#3178C6] shrink-0" />;
    case 'SiFirebase':
      return <SiFirebase className="w-10 h-10 sm:w-11 sm:h-11 text-[#FFCA28] shrink-0" />;
    case 'SiDocker':
      return <SiDocker className="w-10 h-10 sm:w-11 sm:h-11 text-[#2496ED] shrink-0" />;
    case 'SiLinux':
      return <SiLinux className="w-10 h-10 sm:w-11 sm:h-11 text-zinc-900 shrink-0" />;
    case 'SiPostman':
      return <SiPostman className="w-10 h-10 sm:w-11 sm:h-11 text-[#FF6C37] shrink-0" />;
    case 'SiGit':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black flex items-center justify-center rotate-45 shrink-0 shadow-2xs my-1 mx-1">
          <SiGit className="w-5 h-5 text-white -rotate-45" />
        </div>
      );
    case 'SiGithub':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black flex items-center justify-center p-2 shrink-0 shadow-2xs">
          <SiGithub className="w-full h-full text-white" />
        </div>
      );
    case 'VscVscode':
      return <VscVscode className="w-10 h-10 sm:w-11 sm:h-11 text-[#007ACC] shrink-0" />;
    case 'SiVercel':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black flex items-center justify-center p-2.5 shrink-0 shadow-2xs">
          <SiVercel className="w-full h-full text-white" />
        </div>
      );
    case 'SiNetlify':
      return <SiNetlify className="w-10 h-10 sm:w-11 sm:h-11 text-[#00C7B7] shrink-0" />;
    case 'SiRender':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-black flex items-center justify-center p-2.5 shrink-0 shadow-2xs">
          <SiRender className="w-full h-full text-white" />
        </div>
      );
    case 'SiWindsurf':
      return <SiWindsurf className="w-10 h-10 sm:w-11 sm:h-11 text-[#00C7B7] shrink-0" />;
    case 'Antigravity':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#FF6A00] to-amber-600 flex items-center justify-center text-white font-mono font-bold text-xs tracking-wider shrink-0 shadow-2xs">
          AGY
        </div>
      );
    case 'Database':
      return <Database className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" style={{ color: color || '#47A248' }} />;
    case 'Terminal':
      return <Terminal className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" style={{ color: color || '#18181b' }} />;
    case 'Cpu':
      return <Cpu className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" style={{ color: color || '#FF6A00' }} />;
    default:
      return <Code2 className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" style={{ color: color || '#FF6A00' }} />;
  }
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const skillCards: SkillCardItem[] = CMS_SKILLS.filter((s) => s.visible !== false).map((skill) => ({
    id: skill.id,
    name: skill.name,
    renderTitle:
      skill.name === 'Tailwind CSS' ? (
        <div className="text-center leading-tight">
          <div className="font-sans-modern font-semibold sm:font-bold text-zinc-800 text-sm sm:text-base tracking-tight">𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅</div>
          <div className="font-sans-modern font-semibold sm:font-bold text-zinc-800 text-sm sm:text-base tracking-tight">𝑪𝑺𝑺</div>
        </div>
      ) : undefined,
    category: skill.category === 'TOOLS_DEPLOYMENT' ? 'tools' : 'fullstack',
    categoryLabel: skill.category === 'TOOLS_DEPLOYMENT' ? 'Tools & Deployment' : 'Full Stack',
    renderIcon: () => renderDynamicSkillIcon(skill.iconName, skill.color)
  }));

  // Category Configuration (All, Full Stack, Tools & Deployment)
  const categoriesList = [
    { id: 'ALL', label: 'All', icon: Layers, count: skillCards.length },
    { id: 'fullstack', label: 'Full Stack', icon: Code2, count: skillCards.filter(c => c.category === 'fullstack').length },
    { id: 'tools', label: 'Tools & Deployment', icon: Terminal, count: skillCards.filter(c => c.category === 'tools').length }
  ];

  // Filter skills based on chosen category tab and search query
  const displayedSkills = skillCards.filter((item) => {
    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (activeTab === 'ALL') {
      return true;
    }
    return item.category === activeTab;
  });

  const INITIAL_VISIBLE_COUNT = isMobile ? 8 : 12;
  const hasMoreSkills = searchQuery.trim() === '' && displayedSkills.length > INITIAL_VISIBLE_COUNT;
  const visibleSkills = hasMoreSkills && !showAll
    ? displayedSkills.slice(0, INITIAL_VISIBLE_COUNT)
    : displayedSkills;

  return (
    <section id="skills" className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-[#f0f2f6] text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
        
        {/* Section Header */}
        <div className="w-full mb-10">
          {/* Section Header - Only SKILLS */}
          <ScrollReveal direction="fade-up-soft" className="pb-6 border-b border-zinc-200/80">
            <div className="relative inline-block">
              <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                SKILLS
              </h2>
              <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
            </div>
          </ScrollReveal>

          {/* Interactive Filter Tabs & Search Controls */}
          <ScrollReveal direction="up" delay={0.08} className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-zinc-200/80 shadow-2xs">
            
            {/* Category Filter Tabs: All, Full Stack, Tools & Deployment */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categoriesList.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = activeTab === cat.id && !searchQuery;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveTab(cat.id);
                      setSearchQuery('');
                      setShowAll(false);
                    }}
                    className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-[11px] sm:text-sm font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                      isActive
                        ? 'bg-zinc-900 text-white font-bold shadow-xs'
                        : 'bg-zinc-100 text-zinc-700 hover:text-black hover:bg-zinc-200 border border-transparent'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{cat.label}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-sans font-bold ${
                      isActive ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-200 text-zinc-700'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="𝑺𝒆𝒂𝒓𝒄𝒉 𝒔𝒌𝒊𝒍𝒍 (𝑹𝒆𝒂𝒄𝒕, 𝑵𝒐𝒅𝒆, 𝑮𝒊𝒕...)"
                className="w-full bg-white border border-zinc-200 rounded-xl pl-8 pr-8 py-2.5 text-xs font-mono text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#FF6A00] transition-colors shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </ScrollReveal>
        </div>

        {/* =========================================================================
            SKILLS GRID: 4-COLUMN CARDS WITH BRAND ICONS & LABELS
            ========================================================================= */}
        <div className="w-full">
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {visibleSkills.map((item, index) => {
              const isExpandedExtra = showAll && index >= INITIAL_VISIBLE_COUNT;
              return (
                <motion.div
                  key={`${activeTab}-${item.id}`}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.88 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.52,
                        ease: EASE_SMOOTH,
                        delay: isExpandedExtra
                          ? Math.min((index - INITIAL_VISIBLE_COUNT) * 0.045, 0.45)
                          : Math.min((index % 12) * 0.055, 0.6)
                      }
                    }
                  }}
                  initial="hidden"
                  {...(isExpandedExtra
                    ? { animate: 'visible' }
                    : {
                        whileInView: 'visible',
                        viewport: { once: true, amount: 0.1, margin: '0px 0px -40px 0px' }
                      })}
                  className="group relative bg-white rounded-2xl px-3.5 sm:px-6 py-4 sm:py-5 min-h-[72px] sm:min-h-[92px] shadow-[0_10px_25px_-4px_rgba(0,0,0,0.06),0_4px_10px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_36px_-6px_rgba(0,0,0,0.12),0_6px_14px_rgba(0,0,0,0.06)] border border-zinc-100/80 hover:border-zinc-200/90 transition-all duration-300 hover:-translate-y-1.5 flex items-center gap-2 sm:gap-0 cursor-pointer select-none min-w-0"
                >
                {/* Left Side: Brand Icon */}
                <div className="w-9 sm:w-12 flex items-center justify-start group-hover:scale-105 transition-transform duration-300 shrink-0">
                  {item.renderIcon()}
                </div>

                {/* Center: Skill Title in exact optical center */}
                <div className="flex-1 min-w-0 text-left sm:text-center px-1">
                  {item.renderTitle ? (
                    item.renderTitle
                  ) : (
                    <span className="font-sans-modern font-semibold sm:font-bold text-zinc-800 group-hover:text-black text-xs sm:text-base tracking-tight transition-colors truncate block sm:inline">
                      {item.name}
                    </span>
                  )}
                </div>

                {/* Right Side: Symmetry balance spacer */}
                <div className="hidden sm:block sm:w-12 shrink-0 pointer-events-none" aria-hidden="true" />
              </motion.div>
              );
            })}
          </div>

          {/* Show More / Show Less Button */}
          {hasMoreSkills && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="px-6 py-2.5 rounded-xl bg-white hover:bg-[#FF6A00] text-zinc-800 hover:text-black border border-zinc-200 hover:border-[#FF6A00] font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{showAll ? 'Show Less' : 'Show More'}</span>
                {showAll ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          )}

          {/* Empty Search State */}
          {displayedSkills.length === 0 && (
            <div className="p-12 border border-dashed border-zinc-300 rounded-2xl text-center bg-white shadow-2xs mt-4">
              <Code2 className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
              <h4 className="text-base font-sans-modern font-bold text-zinc-900 mb-1">
                No matching technologies found
              </h4>
              <p className="text-xs font-mono text-zinc-500 mb-4">
                No skills found matching "{searchQuery}".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('ALL');
                }}
                className="px-4 py-2 bg-black text-white font-bold font-mono text-xs rounded-lg hover:bg-[#FF6A00] hover:text-black transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
