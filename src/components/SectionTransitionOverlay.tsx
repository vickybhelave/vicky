import React, { useState, useEffect, useRef } from 'react';
import { SECTION_METADATA } from '../data/portfolioData';

interface SectionTransitionOverlayProps {
  activeSection: string;
}

export const SectionTransitionOverlay: React.FC<SectionTransitionOverlayProps> = ({ activeSection }) => {
  const [visible, setVisible] = useState(false);
  const [currentDisplaySection, setCurrentDisplaySection] = useState(activeSection);
  const isFirstMount = useRef(true);
  const prevSection = useRef(activeSection);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Avoid triggering on initial page mount
    if (isFirstMount.current) {
      isFirstMount.current = false;
      prevSection.current = activeSection;
      return;
    }

    // Trigger whenever active section genuinely changes
    if (activeSection !== prevSection.current) {
      prevSection.current = activeSection;

      // Clear any prior timer
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Do NOT show transition overlay for HOME or CONTACT page as requested
      if (activeSection === 'hero' || activeSection === 'contact') {
        setVisible(false);
        return;
      }

      setCurrentDisplaySection(activeSection);
      setVisible(true);

      // Keep active for 2 seconds (2000ms) as requested
      timeoutRef.current = setTimeout(() => {
        setVisible(false);
      }, 2000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [activeSection]);

  if (!visible || currentDisplaySection === 'hero' || currentDisplaySection === 'contact') return null;

  const meta = SECTION_METADATA[currentDisplaySection] || SECTION_METADATA['hero'];

  return (
    <aside
      key={`${currentDisplaySection}-${Date.now()}`}
      className="fixed inset-0 pointer-events-none z-40 flex flex-col items-center justify-center overflow-hidden select-none"
      aria-live="polite"
      aria-atomic="true"
    >
      {/* Fully transparent backdrop with very subtle soft ambient glow */}
      <div className="absolute inset-0 bg-transparent" />

      {/* Pure Transparent Full-Screen Name Reveal - Floating up from bottom towards the user */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto animate-cinematic-title">
        
        {/* Sector Indicator */}
        <div className="font-mono text-xl sm:text-2xl md:text-3xl font-extrabold tracking-[0.35em] text-[#FF6A00] drop-shadow-[0_0_12px_rgba(255,106,0,0.5)] mb-2">
          {meta.number}
        </div>

        {/* Full Big Section Name in clean bold black */}
        <h2 className="font-sans-modern font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-zinc-900 drop-shadow-[0_4px_20px_rgba(0,0,0,0.08)] uppercase leading-none">
          {meta.hudTitle}
        </h2>

        {/* Minimal Ambient Line & System Tagline */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent" />
          <span className="font-mono text-[10px] sm:text-xs text-zinc-600 tracking-[0.35em] uppercase font-semibold">
            {meta.tagline}
          </span>
          <span className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-l from-transparent via-[#FF6A00] to-transparent" />
        </div>
      </div>
    </aside>
  );
};








