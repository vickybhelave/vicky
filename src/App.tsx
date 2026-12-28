import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { EASE_SMOOTH } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ServicesPage } from './components/ServicesPage';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CursorGlow } from './components/CursorGlow';
import { SmokeCursorCanvas } from './components/SmokeCursorCanvas';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { IntroLoader } from './components/IntroLoader';
import { AdminDashboard } from './components/AdminDashboard';
import { sound } from './utils/audio';
import { useUnicodeBoldItalicText, toBoldItalicSerif } from './utils/unicodeFont';
import { applyPortfolioSnapshot, UI_SETTINGS } from './data/portfolioData';
import { applyUiSettings } from './utils/themeEngine';
import { apiUrl } from './utils/api';
import { loadLocalPublishedPortfolio, saveLocalPublishedPortfolio } from './utils/portfolioStorage';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export default function App() {
  const [portfolioVersion, setPortfolioVersion] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname.startsWith('/admin');
  });

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(window.location.pathname.startsWith('/admin'));
    };

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    applyUiSettings(UI_SETTINGS);
  }, [portfolioVersion]);

  const fetchPublishedFromServer = useCallback(async () => {
    try {
      const res = await fetch(apiUrl(`/api/portfolio?v=${Date.now()}`), {
        cache: 'no-store',
        credentials: 'include',
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && typeof data === 'object') {
        applyPortfolioSnapshot(data);
        saveLocalPublishedPortfolio(data);
        setPortfolioVersion((value) => value + 1);
      }
    } catch {
      // Keep localStorage/static portfolio as fallback when the API is unavailable.
    }
  }, []);

  useEffect(() => {
    const localSnapshot = loadLocalPublishedPortfolio();
    if (localSnapshot) {
      applyPortfolioSnapshot(localSnapshot);
      setPortfolioVersion((value) => value + 1);
    }

    fetchPublishedFromServer();

    const handleFocus = () => {
      fetchPublishedFromServer();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchPublishedFromServer();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('vicky_portfolio_cms');
      channel.onmessage = (event) => {
        if (event.data?.type === 'PUBLISHED') {
          fetchPublishedFromServer();
        }
      };
    }

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      channel?.close();
    };
  }, [fetchPublishedFromServer]);

  const openAdmin = () => {
    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin')) {
      window.history.pushState({}, '', '/admin');
    }
    setShowIntro(false);
    setIsAdminRoute(true);
  };

  const exitAdmin = () => {
    const localSnapshot = loadLocalPublishedPortfolio();
    if (localSnapshot) {
      applyPortfolioSnapshot(localSnapshot);
      setPortfolioVersion((value) => value + 1);
    }
    fetchPublishedFromServer();
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
      window.history.pushState({}, '', '/');
    }
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return (
      <AdminDashboard
        onExitAdmin={exitAdmin}
        onPortfolioUpdated={() => setPortfolioVersion((value) => value + 1)}
      />
    );
  }

  return (
    <PortfolioSite
      portfolioVersion={portfolioVersion}
      showIntro={showIntro}
      onCompleteIntro={() => setShowIntro(false)}
      onOpenAdmin={openAdmin}
    />
  );
}

interface PortfolioSiteProps {
  portfolioVersion: number;
  showIntro: boolean;
  onCompleteIntro: () => void;
  onOpenAdmin: () => void;
}

function PortfolioSite({ portfolioVersion, showIntro, onCompleteIntro, onOpenAdmin }: PortfolioSiteProps) {
  const prefersReducedMotion = useReducedMotion();
  // Activate automatic global Unicode Bold Italic Serif text styling across entire DOM
  useUnicodeBoldItalicText();

  const isPageReload = (): boolean => {
    if (typeof window === 'undefined' || typeof performance === 'undefined') return false;
    const navEntries = performance.getEntriesByType?.('navigation') as PerformanceNavigationTiming[] | undefined;
    if (navEntries && navEntries.length > 0) {
      return navEntries[0].type === 'reload';
    }
    const legacyNav = (performance as unknown as { navigation?: { type?: number } }).navigation;
    return legacyNav?.type === 1;
  };

  // Check initial route from pathname or hash (reloads always return straight to Home top)
  const getInitialRoute = (): 'home' | 'services' => {
    if (typeof window === 'undefined') return 'home';
    if (isPageReload()) return 'home';
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path === '/services' || hash === '#services' || hash.startsWith('#services/')) {
      return 'services';
    }
    return 'home';
  };

  const [currentView, setCurrentView] = useState<'home' | 'services'>(getInitialRoute);
  const [activeSection, setActiveSection] = useState(() => (getInitialRoute() === 'services' ? 'services' : 'hero'));
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  // Ensure every page reload opens cleanly at the top of the Home page
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (isPageReload()) {
      setCurrentView('home');
      setActiveSection('hero');
      if (window.location.pathname !== '/' || window.location.hash) {
        window.history.replaceState(null, '', '/');
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
    } else if (getInitialRoute() === 'home' && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  // Dynamic SEO Title and Meta Description update
  useEffect(() => {
    if (currentView === 'services') {
      document.title = toBoldItalicSerif("Services | Vicky Bhelave — Full-Stack Developer");
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute(
        'content',
        toBoldItalicSerif('Explore full-stack web development, responsive websites, backend APIs, CMS integration, authentication, and web application services by Vicky Bhelave.')
      );
    } else {
      document.title = toBoldItalicSerif("Vicky Bhelave — Futuristic Full-Stack Portfolio");
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          toBoldItalicSerif('Futuristic cyber-robotic portfolio of Vicky Bhelave, Full-Stack Developer specializing in React, Node.js, Next.js, and modern digital interfaces.')
        );
      }
    }
  }, [currentView]);

  // Universal click listener: plays cybernetic sound and displays click ripple wherever the user clicks
  useEffect(() => {
    let rippleCount = 0;

    const handlePointerDown = (e: MouseEvent | PointerEvent) => {
      // Determine if interactive element
      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest(
        'button, a, input, textarea, select, [role="button"], summary, label'
      );

      // Play cyber sound
      sound.playGlobalClick(isInteractive);

      // Spawn visual cyber radar pulse at click position
      const rippleId = ++rippleCount;
      const newRipple: ClickRipple = {
        id: rippleId,
        x: e.clientX,
        y: e.clientY
      };

      setRipples((prev) => [...prev.slice(-6), newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== rippleId));
      }, 500);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  // Listen for browser Back/Forward (popstate) and hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (path === '/services' || hash === '#services' || hash.startsWith('#services/')) {
        setCurrentView('services');
        setActiveSection('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentView('home');
        const targetId = hash.replace('#', '') || 'hero';
        setActiveSection(targetId);
        setTimeout(() => {
          scrollToSection(targetId);
        }, 50);
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Smooth scroll handler within home view
  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = id === 'hero' ? 0 : element.offsetTop - 70;
      window.scrollTo({
        top: Math.max(0, topOffset),
        behavior: 'smooth'
      });
    }
  };

  // Central Navigation Dispatcher
  const handleNavigate = (id: string) => {
    if (id === 'services') {
      setCurrentView('services');
      setActiveSection('services');
      if (window.location.pathname !== '/services') {
        window.history.pushState(null, '', '/services');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentView === 'services') {
      setCurrentView('home');
      const newUrl = id === 'hero' ? '/' : `/#${id}`;
      window.history.pushState(null, '', newUrl);
      setTimeout(() => {
        scrollToSection(id);
      }, 60);
    } else {
      const newUrl = id === 'hero' ? '/' : `/#${id}`;
      window.history.pushState(null, '', newUrl);
      scrollToSection(id);
    }
  };

  // Section observer & scroll synchronizer when on home page
  useEffect(() => {
    if (currentView !== 'home') return;

    const sectionIds = [
      'hero',
      'about',
      'skills',
      'projects',
      'experience',
      'education',
      'certificates',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentView]);

  const isIntroActive = showIntro && UI_SETTINGS.introLoaderEnabled !== false;
  const visibleSections = UI_SETTINGS.sectionOrder.filter(
    (key) => UI_SETTINGS.sectionVisibility[key] !== false
  );

  const renderSection = (key: string) => {
    switch (key) {
      case 'hero':
        return (
          <Hero
            key="hero"
            onExploreWork={() => handleNavigate('projects')}
            onContactMe={() => handleNavigate('contact')}
          />
        );
      case 'about':
        return (
          <About
            key="about"
            onNavigateToProjects={() => handleNavigate('projects')}
            onNavigateToContact={() => handleNavigate('contact')}
          />
        );
      case 'skills':
        return <Skills key="skills" />;
      case 'projects':
        return <Projects key="projects" />;
      case 'experience':
        return <Experience key="experience" />;
      case 'education':
        return <Education key="education" />;
      case 'certificates':
        return <Certificates key="certificates" />;
      case 'contact':
        return <Contact key="contact" />;
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion={UI_SETTINGS.animationsEnabled === false ? 'always' : 'user'}>
    <div data-portfolio-version={portfolioVersion} className="cms-portfolio-shell min-h-screen bg-[#ebedf2] text-zinc-900 relative selection:bg-[#FF6A00] selection:text-white overflow-x-clip">
      {/* Intro Splash Animation */}
      <IntroLoader isVisible={isIntroActive} onComplete={onCompleteIntro} />

      {/* Scroll Progress Bar at very top */}
      <ScrollProgressBar />

      {/* Background Canvas */}
      <BackgroundCanvas />

      {/* Subtle Desktop Mouse Glow */}
      <CursorGlow />

      {/* Colorful Magical Fluid Smoke Cursor Effect */}
      {UI_SETTINGS.smokeCursorEnabled !== false && <SmokeCursorCanvas />}

      {/* Universal Click Ripple Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          >
            {/* Outer expanding ring */}
            <span className="block w-8 h-8 rounded-full border border-[#FF6A00]/50 animate-ping" />
            {/* Center point */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FF6A00] shadow-[0_0_8px_#FF6A00]" />
          </div>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{
          opacity: isIntroActive ? 0 : 1
        }}
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.62,
          ease: EASE_SMOOTH
        }}
        className="w-full min-h-screen"
      >
      {/* Navigation Panel (Desktop topbar / Mobile drawer) */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area (100% full width, edge-to-edge) */}
      <div className="w-full min-h-screen flex flex-col justify-between relative z-10 pt-16">
        <main className="w-full">
          {currentView === 'services' ? (
            <ServicesPage
              onNavigateToContact={() => handleNavigate('contact')}
              onNavigateToProjects={() => handleNavigate('projects')}
              onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
          ) : (
            <>{visibleSections.map((sectionKey) => renderSection(sectionKey))}</>
          )}
        </main>

        <Footer 
          onScrollToTop={() => {
            if (currentView === 'services') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              handleNavigate('hero');
            }
          }} 
          onNavigateToContact={() => handleNavigate('contact')}
          onOpenAdmin={onOpenAdmin}
        />
      </div>
      </motion.div>
    </div>
    </MotionConfig>
  );
}
