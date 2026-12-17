import React from 'react';
import { motion } from 'motion/react';
import { WHAT_I_DO_DATA, HOMEPAGE_HIGHLIGHTS } from '../data/portfolioData';
import {
  EASE_SMOOTH,
  ScrollReveal,
  VIEWPORT_CONFIG,
  slideUpVariants
} from './MotionPrimitives';
import { 
  ArrowRight, 
  Code2, 
  Server, 
  Database, 
  Sparkles, 
  Layers, 
  ChevronRight, 
  CheckCircle2,
  TrendingUp,
  Cpu,
  Laptop
} from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiFirebase,
  SiCloudinary,
  SiGoogle,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman
} from 'react-icons/si';

interface WhatIDoProps {
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
}

export const WhatIDo: React.FC<WhatIDoProps> = ({
  onNavigateToProjects,
  onNavigateToContact
}) => {
  // Vibrant modern icons per domain
  const renderCardIcon = (iconType: string) => {
    switch (iconType) {
      case 'layout':
        return <Laptop className="w-6 h-6 text-cyan-400" />;
      case 'server':
        return <Server className="w-6 h-6 text-emerald-400" />;
      case 'database':
        return <Database className="w-6 h-6 text-purple-400" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-amber-400" />;
      default:
        return <Code2 className="w-6 h-6 text-blue-400" />;
    }
  };

  // Color config for each card's ambient glow & pill
  const getCardTheme = (id: string) => {
    switch (id) {
      case 'frontend':
        return {
          gradient: 'from-cyan-500/10 via-blue-500/5 to-transparent',
          border: 'hover:border-cyan-500/50',
          glow: 'hover:shadow-[0_12px_40px_rgba(6,182,212,0.15)]',
          iconBg: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
          btnHover: 'hover:bg-cyan-500/10 hover:text-cyan-300'
        };
      case 'backend':
        return {
          gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
          border: 'hover:border-emerald-500/50',
          glow: 'hover:shadow-[0_12px_40px_rgba(16,185,129,0.15)]',
          iconBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          btnHover: 'hover:bg-emerald-500/10 hover:text-emerald-300'
        };
      case 'database':
        return {
          gradient: 'from-purple-500/10 via-indigo-500/5 to-transparent',
          border: 'hover:border-purple-500/50',
          glow: 'hover:shadow-[0_12px_40px_rgba(168,85,247,0.15)]',
          iconBg: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
          badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
          btnHover: 'hover:bg-purple-500/10 hover:text-purple-300'
        };
      default:
        return {
          gradient: 'from-amber-500/10 via-orange-500/5 to-transparent',
          border: 'hover:border-amber-500/50',
          glow: 'hover:shadow-[0_12px_40px_rgba(245,158,11,0.15)]',
          iconBg: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          btnHover: 'hover:bg-amber-500/10 hover:text-amber-300'
        };
    }
  };

  // Tech badge icon helper
  const renderTechIcon = (tech: string) => {
    switch (tech.toLowerCase()) {
      case 'react 19':
      case 'react':
        return <SiReact className="w-3.5 h-3.5 text-[#61DAFB]" />;
      case 'next.js':
        return <SiNextdotjs className="w-3.5 h-3.5 text-white" />;
      case 'typescript':
        return <SiTypescript className="w-3.5 h-3.5 text-[#3178C6]" />;
      case 'tailwind css':
        return <SiTailwindcss className="w-3.5 h-3.5 text-[#06B6D4]" />;
      case 'node.js':
        return <SiNodedotjs className="w-3.5 h-3.5 text-[#5FA04E]" />;
      case 'express.js':
      case 'express':
        return <SiExpress className="w-3.5 h-3.5 text-zinc-300" />;
      case 'socket.io':
        return <SiSocketdotio className="w-3.5 h-3.5 text-white" />;
      case 'mongodb':
        return <SiMongodb className="w-3.5 h-3.5 text-[#47A248]" />;
      case 'firebase':
        return <SiFirebase className="w-3.5 h-3.5 text-[#FFCA28]" />;
      case 'cloudinary':
        return <SiCloudinary className="w-3.5 h-3.5 text-[#3448C5]" />;
      case 'google gemini ai':
      case 'gemini ai':
        return <SiGoogle className="w-3.5 h-3.5 text-[#4285F4]" />;
      case 'git':
        return <SiGit className="w-3.5 h-3.5 text-[#F05032]" />;
      case 'github':
        return <SiGithub className="w-3.5 h-3.5 text-white" />;
      case 'postman':
        return <SiPostman className="w-3.5 h-3.5 text-[#FF6C37]" />;
      case 'vercel':
        return <SiVercel className="w-3.5 h-3.5 text-white" />;
      default:
        return <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />;
    }
  };

  return (
    <section 
      id="what-i-do" 
      className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
    >
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14 relative space-y-16">
        
        {/* Section Heading */}
        <ScrollReveal direction="center" className="text-center space-y-4 max-w-3xl mx-auto">
          
          {/* Soft Pill Badge: "WHAT I DO" */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-50 border border-zinc-200 text-zinc-900 text-xs font-sans-modern font-semibold tracking-wide shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#FF6A00] shadow-[0_0_6px_#FF6A00]" />
            <span>𝑾𝑯𝑨𝑻 𝑰 𝑫𝑶</span>
          </div>

          {/* Clean, High-Contrast Modern Heading */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-sans-modern tracking-tight text-zinc-900 leading-tight">
            I Build Modern <br className="hidden sm:inline" />
            <span className="text-[#FF6A00]">𝑾𝒆𝒃 𝑬𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆𝒔</span>
          </h2>

          {/* Accent Line */}
          <div className="mt-3 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00] mx-auto" />

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-zinc-600 font-sans-modern font-normal leading-relaxed max-w-2xl mx-auto pt-2">
            From intuitive responsive user interfaces to scalable cloud backends, real-time messaging systems, and AI-accelerated workflows.
          </p>
        </ScrollReveal>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHAT_I_DO_DATA.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                variants={slideUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between p-7 rounded-2xl bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-900 transition-all duration-300 shadow-2xs hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-2 cursor-pointer"
              >
                {/* Card Header: Icon + Number Pill */}
                <div className="flex items-center justify-between mb-6 relative z-10">
                  {/* Clean rounded icon badge */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center border border-zinc-200 bg-zinc-50 text-black group-hover:bg-zinc-900 group-hover:text-white group-hover:border-zinc-900 shadow-2xs transition-all group-hover:scale-105">
                    {renderCardIcon(item.icon)}
                  </div>

                  {/* Micro Index Pill */}
                  <span className="px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-xs font-mono font-bold text-zinc-700 group-hover:text-[#FF6A00] group-hover:border-[#FF6A00]/40 transition-colors">
                    {item.number}
                  </span>
                </div>

                {/* Content: Title, Badge, Description */}
                <div className="space-y-3 flex-1 mb-6 relative z-10">
                  <div className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-sans-modern font-bold uppercase tracking-wider bg-orange-50 text-[#FF6A00] border border-[#FF6A00]/30">
                    {item.badge}
                  </div>

                  <h3 className="text-xl font-bold font-sans-modern text-zinc-900 group-hover:text-black tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm text-zinc-600 font-sans-modern font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tech Tags and Action Link */}
                <div className="pt-5 border-t border-zinc-200 space-y-4 relative z-10">
                  {/* Tech stack rounded pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200 text-[11px] font-sans-modern font-medium text-zinc-800 group-hover:border-zinc-300 transition-colors"
                      >
                        {renderTechIcon(tech)}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Arrow Action Link */}
                  <button
                    onClick={onNavigateToProjects}
                    className="w-full py-2.5 px-3 rounded-xl flex items-center justify-between text-xs font-sans-modern font-semibold text-zinc-800 hover:text-black hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-all cursor-pointer bg-zinc-50 border border-zinc-200 shadow-2xs"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4 Pillars Highlight Bar (Clean Floating Stats Card) */}
        <ScrollReveal direction="up" className="rounded-2xl p-7 sm:p-9 bg-white border border-zinc-200 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {HOMEPAGE_HIGHLIGHTS.map((high, idx) => (
              <div 
                key={high.number} 
                className={`${idx > 0 ? 'sm:pl-8 pt-6 sm:pt-0' : ''} space-y-2`}
              >
                <div className="flex items-center justify-between text-xs font-sans-modern text-zinc-900">
                  <span className="font-bold tracking-wide uppercase">{high.label}</span>
                  <span className="font-mono text-[#FF6A00] font-bold">{high.number}</span>
                </div>
                <div className="text-lg font-bold font-sans-modern text-zinc-900">
                  {high.title}
                </div>
                <div className="text-xs text-zinc-600 font-sans-modern leading-relaxed">
                  {high.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Quick Connection Banner */}
        <ScrollReveal
          direction="up"
          delay={0.08}
          className="rounded-2xl p-8 sm:p-10 bg-zinc-900 text-white border border-zinc-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-sans-modern font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
              <span>𝑷𝑹𝑶𝑫𝑼𝑪𝑻𝑰𝑶𝑵-𝑹𝑬𝑨𝑫𝒀 𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑬𝑵𝑮𝑰𝑵𝑬𝑬𝑹</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-sans-modern text-white tracking-tight">
              Ready to collaborate on high-impact products?
            </div>
            <p className="text-sm text-zinc-300 font-sans-modern max-w-xl">
              Specialized in MERN Stack, React 19, Next.js, and real-time architectures. Available for internships and full-stack software developer opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onNavigateToProjects}
              className="px-6 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(255,106,0,0.35)] cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
            >
              <span>𝑬𝑿𝑷𝑳𝑶𝑹𝑬 𝑷𝑹𝑶𝑱𝑬𝑪𝑻𝑺</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onNavigateToContact}
              className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 hover:border-[#FF6A00] border border-zinc-700 text-white font-sans-modern font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer"
            >
              <span>𝑮𝑬𝑻 𝑰𝑵 𝑻𝑶𝑼𝑪𝑯</span>
            </button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
