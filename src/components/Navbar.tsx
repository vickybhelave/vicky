import React, { useState } from 'react';
import { BRAND_DATA, CONTACT_DATA, NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { Menu, X } from 'lucide-react';
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  embedded?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, embedded = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleNavLinks = NAV_LINKS.filter((link) => link.visible !== false);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Clean Full-Width Top Navigation Bar */}
      <header
        className={`${
          embedded ? 'sticky top-0 z-20' : 'fixed top-0 left-0 right-0 z-40'
        } bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-2xs select-none`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 xl:px-14 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => handleLinkClick('hero')} 
              className="flex items-center gap-2.5 group text-left cursor-pointer"
              aria-label="𝑮𝒐 𝒕𝒐 𝑯𝒐𝒎𝒆"
            >
              <div className="w-9 h-9 rounded-lg bg-black border border-[#FF6A00]/40 flex items-center justify-center p-1 shadow-2xs group-hover:border-[#FF6A00] group-hover:shadow-[0_0_10px_rgba(255,106,0,0.3)] transition-all overflow-hidden">
                <img src={BRAND_DATA.logoUrl || '/favicon.png?v=2'} alt="VB Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-base tracking-tight text-zinc-900 group-hover:text-[#FF6A00] transition-colors">
                {BRAND_DATA.titlePrimary}<span className="text-[#FF6A00]">{BRAND_DATA.titleAccent}</span>
              </span>
            </button>
          </div>
          {/* Right: Compact Nav Links (Home through Contact) */}
          <nav 
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 ml-auto"
            aria-label="𝑴𝒂𝒊𝒏 𝑵𝒂𝒗𝒊𝒈𝒂𝒕𝒊𝒐𝒏"
          >
            {visibleNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#FF6A00] bg-orange-50/90 font-semibold'
                      : 'text-zinc-600 hover:text-[#FF6A00] hover:bg-zinc-50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#FF6A00] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Menu Toggle (Only on smaller screens) */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 hover:text-[#FF6A00] hover:border-[#FF6A00] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF6A00]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white/98 backdrop-blur-xl flex flex-col">
          {/* Top Bar inside Mobile Drawer with Brand & Close (X) Button */}
          <div className="h-16 px-4 sm:px-8 border-b border-zinc-200/80 flex items-center justify-between shrink-0 bg-white/95">
            <button
              type="button"
              onClick={() => handleLinkClick('hero')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
              aria-label="Go to Home"
            >
              <div className="w-9 h-9 rounded-lg bg-black border border-[#FF6A00]/40 flex items-center justify-center p-1 shadow-2xs overflow-hidden">
                <img src={BRAND_DATA.logoUrl || '/favicon.png?v=2'} alt="VB Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-base tracking-tight text-zinc-900">
                {BRAND_DATA.titlePrimary}<span className="text-[#FF6A00]">{BRAND_DATA.titleAccent}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 hover:text-[#FF6A00] hover:border-[#FF6A00] hover:bg-orange-50/50 transition-colors cursor-pointer"
              aria-label="Close Navigation Menu"
              title="Close Menu"
            >
              <X className="w-5 h-5 text-[#FF6A00]" />
            </button>
          </div>

          <div className="flex-1 px-6 pt-5 pb-8 flex flex-col justify-between overflow-y-auto">
            <nav className="space-y-1.5">
              {visibleNavLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg text-left font-medium text-sm transition-all cursor-pointer ${
                      isActive
                        ? 'bg-orange-50 text-[#FF6A00] font-semibold border border-[#FF6A00]/30'
                        : 'text-zinc-700 hover:text-[#FF6A00] hover:bg-zinc-50 border border-transparent'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-zinc-200 flex items-center justify-center flex-wrap gap-3">
            <a
              href={CONTACT_DATA.linkedin || PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 transition-all"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_DATA.instagram || 'https://www.instagram.com/vicky_bhelave'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#E4405F] hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10 transition-all"
              title="Instagram Profile"
              aria-label="Instagram Profile"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_DATA.github || PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 hover:bg-zinc-100 transition-all"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_DATA.personalEmail || PERSONAL_INFO.email}`}
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#EA4335] hover:border-[#EA4335]/50 hover:bg-[#EA4335]/10 transition-all"
              title="Send Email"
              aria-label="Send Email"
            >
              <SiGmail className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_DATA.whatsapp || 'https://wa.me/919272150600'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#25D366] hover:border-[#25D366]/50 hover:bg-[#25D366]/10 transition-all"
              title="WhatsApp Chat"
              aria-label="WhatsApp Chat"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
          </div>
          </div>
        </div>
      )}
    </>
  );
};
