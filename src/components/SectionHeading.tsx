import React from 'react';
import { ScrollReveal } from './MotionPrimitives';

interface SectionHeadingProps {
  sectorNumber: string;
  sectorLabel: string;
  title: string;
  rightInfoTop?: string;
  rightInfoBottom?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  sectorNumber,
  sectorLabel,
  title,
  rightInfoTop,
  rightInfoBottom,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
      {/* Left Heading Block */}
      <ScrollReveal direction="left">
        {/* Kicker with Indicator */}
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
          <span>𝑺𝑬𝑪𝑻𝑶𝑹 <span className="text-[#FF6A00] font-bold">{sectorNumber}</span> // {sectorLabel}</span>
        </div>

        {/* Main Section Heading */}
        <div className="relative inline-block">
          <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
            <span className="text-[#FF6A00] mr-2 font-mono">//</span>
            <span>{title}</span>
          </h2>
          {/* Accent Line */}
          <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
        </div>
      </ScrollReveal>

      {/* Right Telemetry Block */}
      {(rightInfoTop || rightInfoBottom) && (
        <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
          {rightInfoTop && <div>{rightInfoTop}</div>}
          {rightInfoBottom && <div>{rightInfoBottom}</div>}
        </ScrollReveal>
      )}
    </div>
  );
};
