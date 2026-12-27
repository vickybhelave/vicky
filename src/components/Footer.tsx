import React, { useState } from 'react';
import { BRAND_DATA, CONTACT_DATA, FOOTER_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { ScrollReveal } from './MotionPrimitives';
import { ArrowUp, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { 
  FaGithub, 
  FaLinkedinIn, 
  FaInstagram, 
  FaWhatsapp 
} from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';

interface FooterProps {
  onScrollToTop: () => void;
  onNavigateToContact?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop, onOpenAdmin }) => {
  const [isMuted, setIsMuted] = useState(sound.getMuted());

  const handleSoundToggle = () => {
    const updated = sound.toggleMute();
    setIsMuted(updated);
  };

  return (
    <footer className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6">
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-zinc-950 text-white border border-zinc-800 shadow-[0_12px_40px_rgba(0,0,0,0.15)] overflow-hidden py-10 sm:py-12 px-4 sm:px-8 xl:px-14">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Identity */}
          <ScrollReveal direction="left" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-black border border-[#FF6A00]/40 flex items-center justify-center p-1 shadow-[0_0_8px_rgba(255,106,0,0.25)] overflow-hidden">
              <img src={BRAND_DATA.logoUrl || '/favicon.png?v=2'} alt="VB Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-sans-modern font-bold text-base tracking-wide text-white text-center md:text-left">
                {(PERSONAL_INFO.heroName || PERSONAL_INFO.name).toUpperCase()}
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 text-center md:text-left break-words">
                {FOOTER_DATA.roleSubtitle}
              </div>
            </div>
          </ScrollReveal>

          {/* Central System Status */}
          <ScrollReveal direction="center" delay={0.08} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-mono text-zinc-300">
            <span className="flex items-center gap-1.5 text-white font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#10B981]" />
              {FOOTER_DATA.statusText}
            </span>
            <span className="text-zinc-700">/</span>
            <span>{FOOTER_DATA.locationText}</span>
            <span className="text-zinc-700">/</span>
            <span className="text-[#FF6A00] font-semibold">{FOOTER_DATA.availabilityText || PERSONAL_INFO.availability}</span>
          </ScrollReveal>

          {/* Quick Actions, Socials & Back to Top */}
          <ScrollReveal direction="right" delay={0.12} className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {/* Instagram */}
            <a
              href={CONTACT_DATA.instagram || 'https://www.instagram.com/vicky_bhelave'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-[#E4405F] hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10 rounded-xl transition-all hover:scale-105 shadow-2xs cursor-pointer"
              title="Instagram Profile"
              aria-label="Instagram Profile"
            >
              <FaInstagram className="w-4 h-4" />
            </a>

            {/* WhatsApp */}
            <a
              href={CONTACT_DATA.whatsapp || 'https://wa.me/919272150600'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-[#25D366] hover:border-[#25D366]/50 hover:bg-[#25D366]/10 rounded-xl transition-all hover:scale-105 shadow-2xs cursor-pointer"
              title="WhatsApp Chat"
              aria-label="WhatsApp Chat"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>

            {/* LinkedIn */}
            <a
              href={CONTACT_DATA.linkedin || PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 rounded-xl transition-all hover:scale-105 shadow-2xs cursor-pointer"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn className="w-4 h-4" />
            </a>

            {/* GitHub */}
            <a
              href={CONTACT_DATA.github || PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-500 hover:bg-zinc-800 rounded-xl transition-all hover:scale-105 shadow-2xs cursor-pointer"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-4 h-4" />
            </a>

            {/* Email / Gmail */}
            <a
              href={`mailto:${CONTACT_DATA.personalEmail || PERSONAL_INFO.email}`}
              className="p-2.5 border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-[#EA4335] hover:border-[#EA4335]/50 hover:bg-[#EA4335]/10 rounded-xl transition-all hover:scale-105 shadow-2xs cursor-pointer"
              title="Send Email"
              aria-label="Send Email"
            >
              <SiGmail className="w-4 h-4" />
            </a>

            {/* Sound Toggle */}
            {FOOTER_DATA.showSoundToggle !== false && (
              <button
                onClick={handleSoundToggle}
                className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer shadow-2xs hover:scale-105 ${
                  isMuted
                    ? 'border-zinc-800 text-zinc-400 hover:text-[#FF6A00] hover:border-zinc-700 bg-zinc-900'
                    : 'border-[#FF6A00]/50 text-[#FF6A00] bg-orange-950/40 shadow-[0_0_12px_rgba(255,106,0,0.25)]'
                }`}
                title={isMuted ? 'Enable sound' : 'Mute sound'}
                aria-label="Toggle audio"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#FF6A00]" />}
              </button>
            )}

            {/* Admin Panel */}
            {onOpenAdmin && FOOTER_DATA.showAdminLink !== false && (
              <button
                onClick={() => onOpenAdmin()}
                data-no-unicode="true"
                className="px-3 py-2.5 bg-zinc-900 hover:bg-[#FF6A00] text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#FF6A00] text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer rounded-xl shadow-xs hover:scale-105"
                title="Open Admin Panel"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>ADMIN</span>
              </button>
            )}

            {/* Back to Top */}
            <button
              onClick={() => onScrollToTop()}
              className="px-4 py-2.5 bg-zinc-900 hover:bg-white text-zinc-300 hover:text-black border border-zinc-800 hover:border-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer rounded-xl shadow-xs hover:scale-105"
              title="Back to Top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </ScrollReveal>

        </div>

        <ScrollReveal direction="up" delay={0.14} className="w-full mt-8 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-[11px] font-mono text-zinc-400 gap-2">
          <div>
            {FOOTER_DATA.architectureText}
          </div>
          <div>
            © {new Date().getFullYear()} {FOOTER_DATA.copyrightName || PERSONAL_INFO.heroName}. ALL RIGHTS RESERVED.
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
