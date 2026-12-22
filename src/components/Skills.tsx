import React, { useState } from 'react';
import { motion } from 'motion/react';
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
  SiStreamlit
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Search,
  X,
  Code2,
  Layers,
  Terminal,
  ChevronDown,
  ChevronUp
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

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  // 1:1 Matching Skills (Full Stack + Tools & Deployment)
  const skillCards: SkillCardItem[] = [
    // ==========================================
    // 1. FULL STACK (12)
    // Sequence: HTML -> CSS -> Tailwind CSS -> JS -> React -> Node.js -> Express.js -> MongoDB -> WordPress -> Python -> NumPy -> Streamlit
    // ==========================================
    {
      id: 'html5',
      name: 'HTML5',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiHtml5 className="w-10 h-10 sm:w-11 sm:h-11 text-[#E34F26] shrink-0" />
      )
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiCss className="w-10 h-10 sm:w-11 sm:h-11 text-[#1572B6] shrink-0" />
      )
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      renderTitle: (
        <div className="text-center leading-tight">
          <div className="font-sans-modern font-semibold sm:font-bold text-zinc-800 text-sm sm:text-base tracking-tight">𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅</div>
          <div className="font-sans-modern font-semibold sm:font-bold text-zinc-800 text-sm sm:text-base tracking-tight">𝑪𝑺𝑺</div>
        </div>
      ),
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiTailwindcss className="w-10 h-10 sm:w-11 sm:h-11 text-[#06B6D4] shrink-0" />
      )
    },
    {
      id: 'javascript',
      name: 'JavaScript (ES6+)',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#F7DF1E] flex items-center justify-center text-black font-sans font-black text-base sm:text-lg tracking-tight shrink-0 shadow-2xs">
          JS
        </div>
      )
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiReact className="w-10 h-10 sm:w-11 sm:h-11 text-[#00D8FF] shrink-0" />
      )
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiNodedotjs className="w-10 h-10 sm:w-11 sm:h-11 text-[#539E43] shrink-0" />
      )
    },
    {
      id: 'express',
      name: 'Express.js',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiExpress className="w-10 h-10 sm:w-11 sm:h-11 text-zinc-900 shrink-0" />
      )
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiMongodb className="w-10 h-10 sm:w-11 sm:h-11 text-[#47A248] shrink-0" />
      )
    },
    {
      id: 'wordpress',
      name: 'WordPress',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiWordpress className="w-10 h-10 sm:w-11 sm:h-11 text-[#21759B] shrink-0" />
      )
    },
    {
      id: 'python',
      name: 'Python',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiPython className="w-10 h-10 sm:w-11 sm:h-11 text-[#3776AB] shrink-0" />
      )
    },
    {
      id: 'numpy',
      name: 'NumPy',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiNumpy className="w-10 h-10 sm:w-11 sm:h-11 text-[#013243] shrink-0" />
      )
    },
    {
      id: 'streamlit',
      name: 'Streamlit',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      renderIcon: () => (
        <SiStreamlit className="w-10 h-10 sm:w-11 sm:h-11 text-[#FF4B4B] shrink-0" />
      )
    },

    // ==========================================
    // 2. TOOLS & DEPLOYMENT (8)
    // ==========================================
    {
      id: 'git',
      name: 'Git',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black flex items-center justify-center rotate-45 shrink-0 shadow-2xs my-1 mx-1">
          <SiGit className="w-5 h-5 text-white -rotate-45" />
        </div>
      )
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black flex items-center justify-center p-2 shrink-0 shadow-2xs">
          <SiGithub className="w-full h-full text-white" />
        </div>
      )
    },
    {
      id: 'vscode',
      name: 'VS Code',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <VscVscode className="w-10 h-10 sm:w-11 sm:h-11 text-[#007ACC] shrink-0" />
      )
    },
    {
      id: 'vercel',
      name: 'Vercel',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black flex items-center justify-center p-2.5 shrink-0 shadow-2xs">
          <SiVercel className="w-full h-full text-white" />
        </div>
      )
    },
    {
      id: 'netlify',
      name: 'Netlify',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <SiNetlify className="w-10 h-10 sm:w-11 sm:h-11 text-[#00C7B7] shrink-0" />
      )
    },
    {
      id: 'render',
      name: 'Render',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-black flex items-center justify-center p-2.5 shrink-0 shadow-2xs">
          <SiRender className="w-full h-full text-white" />
        </div>
      )
    },
    {
      id: 'windsurf',
      name: 'Windsurf',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <SiWindsurf className="w-10 h-10 sm:w-11 sm:h-11 text-[#00C7B7] shrink-0" />
      )
    },
    {
      id: 'antigravity',
      name: 'Antigravity',
      category: 'tools',
      categoryLabel: 'Tools & Deployment',
      renderIcon: () => (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#FF6A00] to-amber-600 flex items-center justify-center text-white font-mono font-bold text-xs tracking-wider shrink-0 shadow-2xs">
          AGY
        </div>
      )
    }
  ];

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

  const INITIAL_VISIBLE_COUNT = 12;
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
            <div className="flex flex-wrap items-center gap-2">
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
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 whitespace-nowrap ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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
                  className="group relative bg-white rounded-2xl px-5 sm:px-6 py-5 min-h-[84px] sm:min-h-[92px] shadow-[0_10px_25px_-4px_rgba(0,0,0,0.06),0_4px_10px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_36px_-6px_rgba(0,0,0,0.12),0_6px_14px_rgba(0,0,0,0.06)] border border-zinc-100/80 hover:border-zinc-200/90 transition-all duration-300 hover:-translate-y-1.5 flex items-center cursor-pointer select-none"
                >
                {/* Left Side: Brand Icon */}
                <div className="w-11 sm:w-12 flex items-center justify-start group-hover:scale-105 transition-transform duration-300 shrink-0">
                  {item.renderIcon()}
                </div>

                {/* Center: Skill Title in exact optical center */}
                <div className="flex-1 text-center px-1">
                  {item.renderTitle ? (
                    item.renderTitle
                  ) : (
                    <span className="font-sans-modern font-semibold sm:font-bold text-zinc-800 group-hover:text-black text-sm sm:text-base tracking-tight transition-colors">
                      {item.name}
                    </span>
                  )}
                </div>

                {/* Right Side: Symmetry balance spacer */}
                <div className="w-11 sm:w-12 shrink-0 pointer-events-none" aria-hidden="true" />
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
