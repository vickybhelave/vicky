import React, { useState, useEffect } from 'react';
import { SECTION_METADATA } from '../data/portfolioData';
import { Radio, Shield, Terminal, Activity } from 'lucide-react';

interface TopSectionIndicatorProps {
  activeSection: string;
}

export const TopSectionIndicator: React.FC<TopSectionIndicatorProps> = ({ activeSection }) => {
  const [animating, setAnimating] = useState(false);
  const currentMeta = SECTION_METADATA[activeSection] || SECTION_METADATA['hero'];

  // Trigger brief scanline/transition flare when section changes
  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => {
      setAnimating(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [activeSection]);

  return (
    <div
      className="fixed top-16 left-0 right-0 z-30 pointer-events-none select-none transition-all duration-300"
      aria-label="𝑪𝒖𝒓𝒓𝒆𝒏𝒕 𝑺𝒆𝒄𝒕𝒐𝒓 𝑻𝒆𝒍𝒆𝒎𝒆𝒕𝒓𝒚"
    >
      {/* Top HUD Sleek Bar */}
      <div className="w-full bg-white/90 backdrop-blur-md border-b border-zinc-200 px-4 sm:px-8 py-2 flex items-center justify-between text-xs font-mono relative overflow-hidden shadow-xs">
        
        {/* Animated Scanning Beam across bottom border on section change */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent transition-opacity duration-300 ${
            animating ? 'opacity-100 animate-scanline' : 'opacity-25'
          }`}
        />

        {/* Left: Active Section HUD Label */}
        <div 
          key={activeSection}
          className="flex items-center gap-2.5 sm:gap-3 animate-fade-in-up"
        >
          {/* Active Sector Diode */}
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
            <span className="text-[#FF6A00] font-bold font-mono tracking-wider">
              {currentMeta.number}
            </span>
          </div>

          <span className="text-zinc-300 font-mono">//</span>

          {/* Section Main Title */}
          <div className="flex items-center gap-2">
            <span className="font-sans-modern font-bold tracking-tight text-zinc-900 text-[11px] sm:text-xs">
              {currentMeta.hudTitle}
            </span>
            <span className="hidden md:inline-block text-[10px] text-zinc-500 font-mono">
              [{currentMeta.code}]
            </span>
          </div>
        </div>

        {/* Right: Operational Telemetry micro-readout */}
        <div className="hidden sm:flex items-center gap-4 text-[10px] text-zinc-500 font-mono">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#FF6A00]" />
            <span className="text-zinc-500">𝑺𝑻𝑨𝑻𝑬:</span>
            <span className="text-zinc-900 font-semibold">𝑺𝒀𝑵𝑪𝑯𝑹𝑶𝑵𝑰𝒁𝑬𝑫</span>
          </div>
          <span className="text-zinc-300">|</span>
          <div className="flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-[#FF6A00]" />
            <span className="text-zinc-500">𝑮𝑹𝑰𝑫:</span>
            <span className="text-[#FF6A00] font-semibold">𝑶𝑵𝑳𝑰𝑵𝑬</span>
          </div>
          <span className="text-zinc-300">|</span>
          <div className="text-zinc-600 hidden md:block">
            DIRECTIVE: {currentMeta.tagline}
          </div>
        </div>

      </div>
    </div>
  );
};
