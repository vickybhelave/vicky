import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Hero, PortraitAspect, getAspectRatioValue, resolvePortraitSrc } from './Hero';
import { About } from './About';
import { Skills } from './Skills';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { Education } from './Education';
import { Certificates } from './Certificates';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import {
  PERSONAL_INFO,
  applyPortfolioSnapshot,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  CERTIFICATES_DATA
} from '../data/portfolioData';
import { parseJsonResponse } from '../utils/api';
import {
  PORTFOLIO_STORAGE_KEYS,
  fileToCompressedDataUrl,
  loadLocalAdminEnvelope,
  saveLocalDraftPortfolio,
  saveLocalPublishedPortfolio
} from '../utils/portfolioStorage';
import { ArrowLeft, Move, RotateCcw, Upload } from 'lucide-react';

type ThemeState = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  border: string;
};

type PersonalInfoState = {
  name: string;
  role: string;
  bioTagline: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  heroGreeting: string;
  heroName: string;
  heroRole: string;
  heroBio: string;
  heroStatusBadge: string;
  portraitImage: string;
  portraitZoom: number;
  portraitPosX: number;
  portraitPosY: number;
  portraitWidth: number;
  portraitAspect: PortraitAspect;
  portraitCustomHeight: number;
  portraitFit: 'cover' | 'contain';
  portraitRadius: number;
  availability?: string;
  aboutText?: string[];
};

type PortfolioState = {
  personalInfo: PersonalInfoState;
  theme: ThemeState;
  navigation: Array<{ id: string; number: string; label: string }>;
  projects: any[];
  skills: any[];
  experience: any[];
  education: any[];
  certificates: any[];
  contact: {
    email: string;
    phone: string;
    location: string;
    instagram: string;
    whatsapp: string;
    newsletter: boolean;
  };
};

type PreviewDevice = 'desktop' | 'tablet' | 'mobile';
type AdminPage = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'certificates' | 'contact';

interface AdminDashboardProps {
  onExitAdmin?: () => void;
  onPortfolioUpdated?: () => void;
}

const defaultPortfolio = (): PortfolioState => ({
  personalInfo: {
    name: 'Vicky Bhelave',
    role: 'Full Stack Developer',
    bioTagline: PERSONAL_INFO.bioTagline,
    email: PERSONAL_INFO.email || 'bhelavevicky66@gmail.com',
    github: PERSONAL_INFO.github || 'https://github.com/vickyb01',
    linkedin: PERSONAL_INFO.linkedin || 'https://linkedin.com/in/vickybhelave',
    resumeUrl: PERSONAL_INFO.resumeUrl || '/resume.pdf',
    heroGreeting: PERSONAL_INFO.heroGreeting || 'Hello !',
    heroName: PERSONAL_INFO.heroName || 'Vicky Bhelave',
    heroRole: PERSONAL_INFO.heroRole || 'Full Stack Developer',
    heroBio:
      PERSONAL_INFO.heroBio ||
      'I’m Vicky Ashok Bhelave, a passionate Full-Stack Developer with hands-on experience working on 3 live web projects. I build responsive, user-friendly applications using React.js, JavaScript, Node.js, Express.js, MongoDB, and Firebase. I enjoy solving problems, integrating APIs, and using AI tools to build efficient digital solutions',
    heroStatusBadge: PERSONAL_INFO.heroStatusBadge || 'READY TO BUILD',
    portraitImage: PERSONAL_INFO.portraitImage || '/src/assets/images/vicky_hero_portrait_2.jpg',
    portraitZoom: Number(PERSONAL_INFO.portraitZoom ?? 1.08),
    portraitPosX: Number(PERSONAL_INFO.portraitPosX ?? 54),
    portraitPosY: Number(PERSONAL_INFO.portraitPosY ?? 56),
    portraitWidth: Number(PERSONAL_INFO.portraitWidth ?? 480),
    portraitAspect: (PERSONAL_INFO.portraitAspect as PortraitAspect) || '4/3.5',
    portraitCustomHeight: Number(PERSONAL_INFO.portraitCustomHeight ?? 420),
    portraitFit: PERSONAL_INFO.portraitFit === 'contain' ? 'contain' : 'cover',
    portraitRadius: Number(PERSONAL_INFO.portraitRadius ?? 12),
    availability: PERSONAL_INFO.availability || 'AVAILABLE FOR INTERNSHIPS',
    aboutText: PERSONAL_INFO.aboutText
  },
  theme: {
    primary: '#FF6A00',
    secondary: '#4f46e5',
    accent: '#FFA726',
    background: '#ebedf2',
    text: '#18181b',
    border: '#d4d4d8'
  },
  navigation: [
    { id: 'hero', number: '01', label: 'Home' },
    { id: 'about', number: '02', label: 'About' },
    { id: 'skills', number: '03', label: 'Skills' },
    { id: 'projects', number: '04', label: 'Projects' },
    { id: 'experience', number: '05', label: 'Experience' },
    { id: 'education', number: '06', label: 'Education' },
    { id: 'certificates', number: '07', label: 'Certificates' },
    { id: 'contact', number: '08', label: 'Contact' }
  ],
  projects: [...PROJECTS_DATA],
  skills: [...SKILL_CATEGORIES],
  experience: [...EXPERIENCE_DATA],
  education: [...EDUCATION_DATA],
  certificates: [...CERTIFICATES_DATA],
  contact: {
    email: 'bhelavevicky66@gmail.com',
    phone: '+91 9272150600',
    location: 'Gondiya, Maharashtra',
    instagram: 'https://www.instagram.com/vicky_bhelave',
    whatsapp: 'https://wa.me/919272150600',
    newsletter: true
  }
});

const mergeWithDefault = (next?: Partial<PortfolioState> | null): PortfolioState => {
  const base = defaultPortfolio();
  if (!next || typeof next !== 'object') return base;
  return {
    ...base,
    ...next,
    personalInfo: { ...base.personalInfo, ...(next.personalInfo ?? {}) },
    theme: { ...base.theme, ...(next.theme ?? {}) },
    contact: { ...base.contact, ...(next.contact ?? {}) }
  };
};

const pages: Array<{ id: AdminPage; label: string }> = [
  { id: 'home', label: 'Profile & Photo' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

const ASPECT_OPTIONS: Array<{ id: PortraitAspect; label: string }> = [
  { id: '4/3.5', label: 'Default (4:3.5)' },
  { id: '1/1', label: 'Square (1:1)' },
  { id: '3/4', label: 'Portrait (3:4)' },
  { id: '4/3', label: 'Landscape (4:3)' },
  { id: '16/10', label: 'Wide (16:10)' },
  { id: 'custom', label: 'Custom Height' }
];

export function AdminDashboard({ onExitAdmin, onPortfolioUpdated }: AdminDashboardProps) {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState<'server' | 'local'>('server');
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: 'admin123' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioState>(() => mergeWithDefault(loadLocalAdminEnvelope()?.draft));
  const [page, setPage] = useState<AdminPage>('home');
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [dirty, setDirty] = useState(false);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; startPosX: number; startPosY: number } | null>(null);

  const previewSize = useMemo(() => {
    if (device === 'tablet') return 'max-w-[820px]';
    if (device === 'mobile') return 'max-w-[420px]';
    return 'max-w-[100%]';
  }, [device]);

  const loadLocalState = (message: string) => {
    const local = loadLocalAdminEnvelope();
    const merged = mergeWithDefault(local?.draft ?? local?.published);
    setPortfolio(merged);
    setStorageMode('local');
    setIsAuthenticated(true);
    setDirty(false);
    setStatus(message);
  };

  const fetchPortfolio = async () => {
    try {
      const response = await fetch('/api/admin/portfolio', { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Not authenticated');
      const data = await parseJsonResponse<{ draft?: PortfolioState; published?: PortfolioState }>(response);
      const local = loadLocalAdminEnvelope();
      const next = (data?.draft ?? data?.published ?? local?.draft ?? defaultPortfolio()) as PortfolioState;
      setPortfolio(mergeWithDefault(next));
      setStorageMode('server');
      setDirty(false);
      setStatus('Live portfolio loaded.');
      setIsAuthenticated(true);
    } catch {
      const localAuthed =
        typeof window !== 'undefined' &&
        window.sessionStorage.getItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH) === 'true';
      if (localAuthed) {
        loadLocalState('Browser CMS mode active (auto-saved locally).');
      } else {
        setIsAuthenticated(false);
        setStatus('');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('/api/admin/session', { credentials: 'same-origin' });
        const data = await parseJsonResponse<{ authenticated: boolean }>(response);
        if (data?.authenticated) {
          await fetchPortfolio();
          return;
        }
        setStorageMode('server');
        setIsAuthenticated(false);
        setLoading(false);
      } catch {
        setStorageMode('local');
        const localAuthed =
          typeof window !== 'undefined' &&
          window.sessionStorage.getItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH) === 'true';
        if (localAuthed) {
          loadLocalState('Browser CMS mode active.');
        } else {
          setIsAuthenticated(false);
        }
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      applyPortfolioSnapshot(portfolio as Record<string, any>);
    }
  }, [portfolio, isAuthenticated]);

  const saveDraft = async () => {
    saveLocalDraftPortfolio(portfolio as Record<string, any>);
    try {
      setStatus('Saving draft...');
      const response = await fetch('/api/admin/portfolio', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(portfolio)
      });
      const data = await parseJsonResponse<{ message?: string; error?: string }>(response);
      if (!response.ok) throw new Error(data?.error || 'Draft could not be saved.');
      setStorageMode('server');
      setDirty(false);
      setStatus(data?.message || 'Draft saved successfully.');
    } catch {
      setStorageMode('local');
      setDirty(false);
      setStatus('Draft saved in browser storage.');
    }
  };

  const publishPortfolio = async () => {
    saveLocalPublishedPortfolio(portfolio as Record<string, any>);
    applyPortfolioSnapshot(portfolio as Record<string, any>);
    onPortfolioUpdated?.();

    try {
      setStatus('Publishing changes...');
      const response = await fetch('/api/admin/publish', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(portfolio)
      });
      const data = await parseJsonResponse<{ message?: string; error?: string }>(response);
      if (!response.ok) throw new Error(data?.error || 'Publish failed.');
      setStorageMode('server');
      setDirty(false);
      setStatus(data?.message || 'Changes saved & published live!');
    } catch {
      setStorageMode('local');
      setDirty(false);
      setStatus('Changes published live! (Saved to browser storage)');
    }
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('Signing in...');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await parseJsonResponse<{ error?: string }>(response);
      if (!response.ok) throw new Error(data?.error || 'Invalid admin credentials.');
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH, 'true');
      }
      await fetchPortfolio();
    } catch (error) {
      const msg = error instanceof Error ? error.message : '';
      const serverUnavailable =
        msg.includes('Invalid JSON') ||
        msg.includes('Failed to fetch') ||
        msg.includes('NetworkError') ||
        msg === '';

      if (!serverUnavailable && msg !== 'Login failed.') {
        setStatus(msg);
        setIsAuthenticated(false);
        return;
      }

      if (loginForm.username.trim() === 'admin' && loginForm.password === 'admin123') {
        if (typeof window !== 'undefined') {
          window.sessionStorage.setItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH, 'true');
        }
        loadLocalState('Signed in (Browser CMS mode — edits save locally).');
      } else {
        setStatus('Invalid admin credentials. (Default: admin / admin123)');
        setIsAuthenticated(false);
      }
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    } catch {
      // Ignore if running in static browser mode.
    }
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH);
    }
    setIsAuthenticated(false);
    setPortfolio(defaultPortfolio());
    setDirty(false);
    setStatus('Signed out.');
  };

  const handleBackToPortfolio = () => {
    if (onExitAdmin) {
      onExitAdmin();
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const renderPreview = () => {
    const info = portfolio.personalInfo;
    const pageRenderers: Record<AdminPage, React.ReactNode> = {
      home: (
        <div className="space-y-0">
          <Hero
            onExploreWork={() => undefined}
            onContactMe={() => undefined}
            portraitOverride={{
              image: info.portraitImage,
              zoom: info.portraitZoom,
              posX: info.portraitPosX,
              posY: info.portraitPosY,
              width: info.portraitWidth,
              aspect: info.portraitAspect,
              customHeight: info.portraitCustomHeight,
              fit: info.portraitFit,
              radius: info.portraitRadius,
              greeting: info.heroGreeting,
              name: info.heroName,
              role: info.heroRole,
              bio: info.heroBio,
              statusBadge: info.heroStatusBadge,
              resumeUrl: info.resumeUrl
            }}
          />
          <About onNavigateToProjects={() => undefined} onNavigateToContact={() => undefined} />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certificates />
          <Contact />
          <Footer onScrollToTop={() => undefined} />
        </div>
      ),
      about: <About onNavigateToProjects={() => undefined} onNavigateToContact={() => undefined} />,
      skills: <Skills />,
      projects: <Projects />,
      experience: <Experience />,
      education: <Education />,
      certificates: <Certificates />,
      contact: <Contact />
    };

    return (
      <div className="bg-slate-100 min-h-full overflow-x-hidden">
        <Navbar activeSection="hero" onNavigate={() => undefined} embedded />
        <div>{pageRenderers[page]}</div>
      </div>
    );
  };

  const renderEditorPanel = () => {
    const updatePersonal = (field: keyof PersonalInfoState, value: string | number) => {
      setPortfolio((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, [field]: value }
      }));
      setDirty(true);
    };

    const patchPersonal = (patch: Partial<PersonalInfoState>) => {
      setPortfolio((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, ...patch }
      }));
      setDirty(true);
    };

    const handlePortraitUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        setStatus('Uploading portrait image...');
        const body = new FormData();
        body.append('image', file);
        const response = await fetch('/api/admin/upload', {
          method: 'POST',
          credentials: 'same-origin',
          body
        });
        const data = await parseJsonResponse<{ ok?: boolean; url?: string; error?: string }>(response);
        if (!response.ok || !data?.url) {
          throw new Error(data?.error || 'Server upload unavailable');
        }
        updatePersonal('portraitImage', data.url);
        setStatus('Portrait uploaded. Click Save & Publish to keep live.');
      } catch {
        try {
          const dataUrl = await fileToCompressedDataUrl(file);
          updatePersonal('portraitImage', dataUrl);
          setStatus('Portrait loaded locally! Click Save & Publish to apply.');
        } catch (err) {
          setStatus(err instanceof Error ? err.message : 'Portrait upload failed.');
        }
      } finally {
        event.target.value = '';
      }
    };

    if (page === 'home') {
      const info = portfolio.personalInfo;
      const zoom = Number(info.portraitZoom ?? 1.08);
      const posX = Number(info.portraitPosX ?? 54);
      const posY = Number(info.portraitPosY ?? 56);
      const width = Number(info.portraitWidth ?? 480);
      const aspect = (info.portraitAspect || '4/3.5') as PortraitAspect;
      const customHeight = Number(info.portraitCustomHeight ?? 420);
      const fit = info.portraitFit === 'contain' ? 'contain' : 'cover';
      const radius = Number(info.portraitRadius ?? 12);

      const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsDraggingImage(true);
        dragStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          startPosX: posX,
          startPosY: posY
        };
      };

      const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDraggingImage || !dragStartRef.current) return;
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        const nextX = Math.min(100, Math.max(0, Math.round(dragStartRef.current.startPosX - dx * 0.35)));
        const nextY = Math.min(100, Math.max(0, Math.round(dragStartRef.current.startPosY - dy * 0.35)));
        patchPersonal({ portraitPosX: nextX, portraitPosY: nextY });
      };

      const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (isDraggingImage) {
          e.currentTarget.releasePointerCapture(e.pointerId);
          setIsDraggingImage(false);
          dragStartRef.current = null;
        }
      };

      return (
        <div className="space-y-5">
          {/* Interactive Portrait Photo & Size Editor */}
          <div className="rounded-2xl border border-orange-200/80 bg-orange-50/40 p-3.5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
                  Profile Photo & Size Editor
                </span>
                <span className="text-[11px] text-slate-500">
                  Drag image below or use sliders to resize
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitZoom: 1.08,
                    portraitPosX: 54,
                    portraitPosY: 56,
                    portraitWidth: 480,
                    portraitAspect: '4/3.5',
                    portraitCustomHeight: 420,
                    portraitFit: 'cover',
                    portraitRadius: 12
                  })
                }
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600 hover:underline cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Interactive Drag-to-Position Crop Frame */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full overflow-hidden border border-slate-300 bg-zinc-900 select-none touch-none cursor-grab active:cursor-grabbing mx-auto shadow-inner"
              style={{
                maxWidth: '280px',
                borderRadius: `${Math.min(radius, 140)}px`,
                ...(aspect === 'custom'
                  ? { height: `${Math.round((customHeight / Math.max(width, 240)) * 260)}px` }
                  : { aspectRatio: getAspectRatioValue(aspect) })
              }}
              title="Drag to move photo inside frame"
            >
              <div
                className="w-full h-full transition-transform duration-75"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: `${posX}% ${posY}%`
                }}
              >
                <img
                  src={resolvePortraitSrc(info.portraitImage)}
                  alt="Hero Portrait Preview"
                  draggable={false}
                  className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} pointer-events-none`}
                  style={{ objectPosition: `${posX}% ${posY}%` }}
                />
              </div>
              <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs pointer-events-none">
                <Move className="w-3 h-3 text-orange-400" />
                Drag to adjust
              </div>
            </div>

            {/* Quick Size & Crop Presets */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 320,
                    portraitAspect: '1/1',
                    portraitZoom: 1,
                    portraitRadius: 16,
                    portraitFit: 'cover'
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Small (320px)
              </button>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 420,
                    portraitAspect: '4/3.5',
                    portraitZoom: 1.08,
                    portraitRadius: 12,
                    portraitFit: 'cover'
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Medium (420px)
              </button>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 580,
                    portraitAspect: '4/3.5',
                    portraitZoom: 1.12,
                    portraitRadius: 12,
                    portraitFit: 'cover'
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Large (580px)
              </button>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 360,
                    portraitAspect: '1/1',
                    portraitZoom: 1.15,
                    portraitRadius: 240,
                    portraitFit: 'cover'
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Circle Avatar
              </button>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 480,
                    portraitAspect: '3/4',
                    portraitZoom: 1.45,
                    portraitPosX: 55,
                    portraitPosY: 46,
                    portraitRadius: 12,
                    portraitFit: 'cover'
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Face Focus
              </button>
              <button
                type="button"
                onClick={() =>
                  patchPersonal({
                    portraitWidth: 480,
                    portraitAspect: '4/3.5',
                    portraitZoom: 1,
                    portraitPosX: 50,
                    portraitPosY: 50,
                    portraitFit: 'contain',
                    portraitRadius: 12
                  })
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Full Photo
              </button>
            </div>

            {/* Frame Width Slider (Chhoti / Badi Frame Size) */}
            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Frame Width (Chhoti / Badi)</span>
                <span className="font-mono font-bold text-orange-600">{width}px</span>
              </div>
              <input
                type="range"
                min={220}
                max={640}
                step={10}
                value={width}
                onChange={(event) => updatePersonal('portraitWidth', Number(event.target.value))}
                className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
              />
            </label>

            {/* Frame Shape / Aspect Selector */}
            <div className="space-y-1">
              <span className="block text-xs font-medium text-slate-700">Frame Shape / Height</span>
              <div className="grid grid-cols-3 gap-1.5">
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updatePersonal('portraitAspect', opt.id)}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      aspect === opt.id
                        ? 'border-orange-500 bg-orange-500 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-orange-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {aspect === 'custom' && (
              <label className="block text-xs font-medium text-slate-700">
                <div className="flex items-center justify-between">
                  <span>Custom Frame Height</span>
                  <span className="font-mono font-bold text-orange-600">{customHeight}px</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={620}
                  step={10}
                  value={customHeight}
                  onChange={(event) => updatePersonal('portraitCustomHeight', Number(event.target.value))}
                  className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
                />
              </label>
            )}

            {/* Zoom Slider (50% chhota to 250% bada) */}
            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Photo Zoom (Chhota / Bada)</span>
                <span className="font-mono font-bold text-orange-600">{Math.round(zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.02}
                value={zoom}
                onChange={(event) => updatePersonal('portraitZoom', Number(event.target.value))}
                className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
              />
            </label>

            {/* Fit Mode & Corner Radius */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updatePersonal('portraitFit', 'cover')}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold cursor-pointer ${
                  fit === 'cover'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                Fill Frame (Cover)
              </button>
              <button
                type="button"
                onClick={() => updatePersonal('portraitFit', 'contain')}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold cursor-pointer ${
                  fit === 'contain'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                Full Photo (No Crop)
              </button>
            </div>

            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Corner Roundness</span>
                <span className="font-mono font-bold text-slate-800">{radius >= 220 ? 'Circle' : `${radius}px`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={240}
                step={4}
                value={radius}
                onChange={(event) => updatePersonal('portraitRadius', Number(event.target.value))}
                className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
              />
            </label>

            {/* Horizontal & Vertical Sliders */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-slate-700">
                <div className="flex items-center justify-between">
                  <span>Left / Right</span>
                  <span className="font-mono font-bold text-slate-800">{posX}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={posX}
                  onChange={(event) => updatePersonal('portraitPosX', Number(event.target.value))}
                  className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
                />
              </label>

              <label className="block text-xs font-medium text-slate-700">
                <div className="flex items-center justify-between">
                  <span>Top / Bottom</span>
                  <span className="font-mono font-bold text-slate-800">{posY}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={posY}
                  onChange={(event) => updatePersonal('portraitPosY', Number(event.target.value))}
                  className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
                />
              </label>
            </div>

            {/* Built-in Photos + Upload + Custom URL */}
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => updatePersonal('portraitImage', '/src/assets/images/vicky_hero_portrait_2.jpg')}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 cursor-pointer"
              >
                Use Portrait 2
              </button>
              <button
                type="button"
                onClick={() => updatePersonal('portraitImage', '/src/assets/images/vicky_hero_portrait.jpg')}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 cursor-pointer"
              >
                Use Portrait 1
              </button>
            </div>

            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-orange-300 bg-white px-3 py-2.5 text-xs font-bold text-orange-600 hover:border-orange-500 hover:bg-orange-50 cursor-pointer transition">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload New Portrait Photo</span>
              <input type="file" accept="image/*" onChange={handlePortraitUpload} className="hidden" />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Or Paste Image URL
              <input
                value={info.portraitImage}
                onChange={(event) => updatePersonal('portraitImage', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
              />
            </label>
          </div>

          {/* Profile Info Details */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
              Profile Details
            </span>

            <label className="block text-xs font-medium text-slate-700">
              Greeting Line
              <input
                value={info.heroGreeting}
                onChange={(event) => updatePersonal('heroGreeting', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Profile Name
              <input
                value={info.heroName}
                onChange={(event) =>
                  patchPersonal({ heroName: event.target.value, name: event.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Role / Title
              <input
                value={info.heroRole}
                onChange={(event) =>
                  patchPersonal({ heroRole: event.target.value, role: event.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Profile Bio
              <textarea
                value={info.heroBio}
                onChange={(event) =>
                  patchPersonal({ heroBio: event.target.value, bioTagline: event.target.value })
                }
                rows={4}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Photo Badge Text
              <input
                value={info.heroStatusBadge}
                onChange={(event) => updatePersonal('heroStatusBadge', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700">
              Resume PDF Link
              <input
                value={info.resumeUrl}
                onChange={(event) => updatePersonal('resumeUrl', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </label>
          </div>
        </div>
      );
    }

    if (page === 'about') {
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            About text
            <textarea
              value={(portfolio.personalInfo.aboutText?.[0]) ?? 'Hi, I am Vicky Bhelave.'}
              onChange={(event) => {
                const nextAbout = [...(portfolio.personalInfo.aboutText || [''])];
                nextAbout[0] = event.target.value;
                setPortfolio((prev) => ({
                  ...prev,
                  personalInfo: { ...prev.personalInfo, aboutText: nextAbout }
                }));
                setDirty(true);
              }}
              rows={6}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    if (page === 'skills') {
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Category
            <input
              value={portfolio.skills?.[0]?.category ?? 'Frontend Engineering'}
              onChange={(event) => {
                const nextSkills = [...(portfolio.skills || [])];
                if (!nextSkills[0]) nextSkills[0] = { category: '', description: '', skills: [] };
                nextSkills[0] = { ...nextSkills[0], category: event.target.value };
                setPortfolio((prev) => ({ ...prev, skills: nextSkills }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea
              value={portfolio.skills?.[0]?.description ?? 'Modern web engineering with real-world product delivery.'}
              onChange={(event) => {
                const nextSkills = [...(portfolio.skills || [])];
                if (!nextSkills[0]) nextSkills[0] = { category: '', description: '', skills: [] };
                nextSkills[0] = { ...nextSkills[0], description: event.target.value };
                setPortfolio((prev) => ({ ...prev, skills: nextSkills }));
                setDirty(true);
              }}
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    if (page === 'projects') {
      const firstProject = portfolio.projects?.[0] ?? { title: 'CalcChat', description: 'A real-time private chat and vault app.' };
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Project title
            <input
              value={firstProject.title || ''}
              onChange={(event) => {
                const nextProjects = [...(portfolio.projects || [])];
                if (!nextProjects[0]) nextProjects[0] = {};
                nextProjects[0] = { ...nextProjects[0], title: event.target.value };
                setPortfolio((prev) => ({ ...prev, projects: nextProjects }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea
              value={firstProject.description || ''}
              onChange={(event) => {
                const nextProjects = [...(portfolio.projects || [])];
                if (!nextProjects[0]) nextProjects[0] = {};
                nextProjects[0] = { ...nextProjects[0], description: event.target.value };
                setPortfolio((prev) => ({ ...prev, projects: nextProjects }));
                setDirty(true);
              }}
              rows={5}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    if (page === 'experience') {
      const exp = portfolio.experience?.[0] ?? { company: 'TrivoTours', position: 'SDE Intern' };
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Company
            <input
              value={exp.company || ''}
              onChange={(event) => {
                const next = [...(portfolio.experience || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], company: event.target.value };
                setPortfolio((prev) => ({ ...prev, experience: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Position
            <input
              value={exp.position || ''}
              onChange={(event) => {
                const next = [...(portfolio.experience || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], position: event.target.value };
                setPortfolio((prev) => ({ ...prev, experience: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    if (page === 'education') {
      const edu = portfolio.education?.[0] ?? { institution: 'NavGurukul Foundation', degree: 'Software Development' };
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Institution
            <input
              value={edu.institution || ''}
              onChange={(event) => {
                const next = [...(portfolio.education || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], institution: event.target.value };
                setPortfolio((prev) => ({ ...prev, education: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Degree
            <input
              value={edu.degree || ''}
              onChange={(event) => {
                const next = [...(portfolio.education || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], degree: event.target.value };
                setPortfolio((prev) => ({ ...prev, education: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    if (page === 'certificates') {
      const cert = portfolio.certificates?.[0] ?? { title: 'Full Stack Certification', issuer: 'NavGurukul' };
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Certificate title
            <input
              value={cert.title || ''}
              onChange={(event) => {
                const next = [...(portfolio.certificates || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], title: event.target.value };
                setPortfolio((prev) => ({ ...prev, certificates: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Issuer
            <input
              value={cert.issuer || ''}
              onChange={(event) => {
                const next = [...(portfolio.certificates || [])];
                if (!next[0]) next[0] = {};
                next[0] = { ...next[0], issuer: event.target.value };
                setPortfolio((prev) => ({ ...prev, certificates: next }));
                setDirty(true);
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
            />
          </label>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            value={portfolio.contact.email}
            onChange={(event) => {
              setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, email: event.target.value } }));
              setDirty(true);
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Phone
          <input
            value={portfolio.contact.phone}
            onChange={(event) => {
              setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, phone: event.target.value } }));
              setDirty(true);
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Location
          <input
            value={portfolio.contact.location}
            onChange={(event) => {
              setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, location: event.target.value } }));
              setDirty(true);
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
          />
        </label>
      </div>
    );
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Loading CMS...</div>;

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#111827,#030712_60%)] px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-orange-500/30 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.45em] text-orange-300">Portfolio CMS</p>
            <button
              type="button"
              onClick={handleBackToPortfolio}
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Site
            </button>
          </div>
          <h1 className="mt-3 text-3xl font-bold">Admin Panel</h1>
          <p className="mt-1 text-xs text-slate-400">Default login: admin / admin123</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <label className="block text-sm text-slate-200">
              Username
              <input
                value={loginForm.username}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, username: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-white outline-none focus:border-orange-400"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Password
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-white outline-none focus:border-orange-400"
              />
            </label>
            <button type="submit" className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-400 cursor-pointer">
              Login to Admin Panel
            </button>
          </form>
          {status ? <p className="mt-4 text-sm text-orange-200">{status}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-slate-100 text-slate-800">
      <header className="relative z-30 shrink-0 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBackToPortfolio}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio
          </button>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-orange-500">
              Admin Panel ({storageMode === 'server' ? 'Server Sync' : 'Browser Sync'})
            </p>
            <h1 className="text-lg sm:text-xl font-black">Profile &amp; Website Editor</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={saveDraft} className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer">
            Save draft
          </button>
          <button onClick={publishPortfolio} className="rounded-xl bg-[#FF6A00] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-500 cursor-pointer">
            Save &amp; Publish
          </button>
          <button onClick={logout} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 flex-col lg:flex-row overflow-hidden">
        <div className="relative flex-1 min-w-0 min-h-0 flex flex-col border-r border-slate-200 bg-slate-100 overflow-hidden">
          <div className="shrink-0 flex items-center justify-between border-b border-slate-200 bg-white/90 px-3 py-2 backdrop-blur-sm">
            <div className="flex gap-2">
              {(['desktop', 'tablet', 'mobile'] as PreviewDevice[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setDevice(option)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide cursor-pointer ${
                    device === option ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div
              className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                dirty ? 'border-orange-200 bg-orange-50 text-orange-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
              }`}
            >
              {dirty ? 'Unsaved changes' : 'Published'}
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-auto p-3 sm:p-4">
            <div className={`mx-auto ${previewSize}`}>{renderPreview()}</div>
          </div>
        </div>

        <aside className="w-full lg:w-[400px] xl:w-[430px] shrink-0 max-h-[52vh] lg:max-h-none overflow-y-auto border-t lg:border-t-0 lg:border-l border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">Section</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {pages.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                    page === item.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Editing panel</h2>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">Live</span>
            </div>
            {renderEditorPanel()}
          </div>

          {status ? (
            <div className="mx-4 mb-4 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-700">
              {status}
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

export default AdminDashboard;
