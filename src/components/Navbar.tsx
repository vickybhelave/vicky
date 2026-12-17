import React, { useState } from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  Github, 
  Linkedin, 
  Menu, 
  SlidersHorizontal,
  X
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenAdmin?: () => void;
  embedded?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenAdmin, embedded = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
                <img src="/favicon.png?v=2" alt="VB Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-base tracking-tight text-zinc-900 group-hover:text-[#FF6A00] transition-colors">
                Port<span className="text-[#FF6A00]">folio</span>
              </span>
            </button>
          </div>

          {/* Center: Clean Nav Links (Home, About, Skills, Projects, Experience, etc.) */}
          <nav 
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="𝑴𝒂𝒊𝒏 𝑵𝒂𝒗𝒊𝒈𝒂𝒕𝒊𝒐𝒏"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#FF6A00] bg-orange-50/90 font-semibold'
                      : 'text-zinc-600 hover:text-[#FF6A00] hover:bg-zinc-50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#FF6A00] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Admin Panel & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                data-no-unicode="true"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#FF6A00] hover:border-[#FF6A00] hover:bg-orange-50/60 text-xs font-semibold transition-all cursor-pointer"
                title="Open Admin Panel"
                aria-label="Open Admin Panel"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>Admin</span>
              </button>
            )}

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
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white/98 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col justify-between overflow-y-auto">
          <nav className="space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left font-medium text-sm transition-all ${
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

          <div className="pt-6 border-t border-zinc-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#FF6A00] hover:border-[#FF6A00] transition-colors"
                aria-label="𝑮𝒊𝒕𝑯𝒖𝒃 𝑷𝒓𝒐𝒇𝒊𝒍𝒆"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-[#FF6A00] hover:border-[#FF6A00] transition-colors"
                aria-label="𝑳𝒊𝒏𝒌𝒆𝒅𝑰𝒏 𝑷𝒓𝒐𝒇𝒊𝒍𝒆"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            {onOpenAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                data-no-unicode="true"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6A00] text-white text-xs font-semibold cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
