import React, { useEffect, useMemo, useState } from 'react';
import { Hero } from './Hero';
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
  applyPortfolioSnapshot,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  CERTIFICATES_DATA
} from '../data/portfolioData';
import { parseJsonResponse } from '../utils/api';

type ThemeState = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  border: string;
};

type PortfolioState = {
  personalInfo: {
    name: string;
    role: string;
    bioTagline: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    portraitImage: string;
    portraitZoom?: number;
    portraitPosX?: number;
    portraitPosY?: number;
    availability?: string;
  };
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

const defaultPortfolio = (): PortfolioState => ({
  personalInfo: {
    name: 'Vicky Bhelave',
    role: 'Full-Stack Developer',
    bioTagline: 'Builds robust products and polished experiences.',
    email: 'bhelavevicky66@gmail.com',
    github: 'https://github.com/vickyb01',
    linkedin: 'https://linkedin.com/in/vickybhelave',
    resumeUrl: '/resume.pdf',
    portraitImage: '/src/assets/images/vicky_hero_portrait_2.jpg',
    portraitZoom: 1.08,
    portraitPosX: 54,
    portraitPosY: 56,
    availability: 'AVAILABLE FOR INTERNSHIPS'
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

const pages: Array<{ id: AdminPage; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

export function AdminDashboard() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: 'admin123' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioState>(defaultPortfolio());
  const [page, setPage] = useState<AdminPage>('home');
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [dirty, setDirty] = useState(false);

  const previewSize = useMemo(() => {
    if (device === 'tablet') return 'max-w-[820px]';
    if (device === 'mobile') return 'max-w-[420px]';
    return 'max-w-[100%]';
  }, [device]);

  const fetchPortfolio = async () => {
    try {
      const response = await fetch('/api/admin/portfolio', { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Not authenticated');
      const data = await parseJsonResponse<{ draft?: PortfolioState; published?: PortfolioState }>(response);
      const next = (data?.draft ?? data?.published ?? defaultPortfolio()) as PortfolioState;
      const merged = {
        ...defaultPortfolio(),
        ...next,
        personalInfo: { ...defaultPortfolio().personalInfo, ...(next.personalInfo ?? {}) },
        theme: { ...defaultPortfolio().theme, ...(next.theme ?? {}) },
        contact: { ...defaultPortfolio().contact, ...(next.contact ?? {}) }
      };
      setPortfolio(merged);
      setDirty(false);
      setStatus('Live portfolio loaded.');
      setIsAuthenticated(true);
    } catch {
      setIsAuthenticated(false);
      setStatus('');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('/api/admin/session', { credentials: 'same-origin' });
        const data = await parseJsonResponse<{ authenticated: boolean }>(response);
        if (data?.authenticated) await fetchPortfolio();
        else {
          setIsAuthenticated(false);
          setLoading(false);
        }
      } catch {
        setIsAuthenticated(false);
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated) applyPortfolioSnapshot(portfolio as Record<string, any>);
  }, [portfolio, isAuthenticated]);

  const saveDraft = async () => {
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
      setDirty(false);
      setStatus(data?.message || 'Draft saved successfully.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Draft save failed.');
    }
  };

  const publishPortfolio = async () => {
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
      setDirty(false);
      setStatus(data?.message || 'Portfolio published successfully.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Publishing failed.');
    }
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setStatus('Signing in...');
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await parseJsonResponse<{ error?: string }>(response);
      if (!response.ok) throw new Error(data?.error || 'Invalid admin credentials.');
      await fetchPortfolio();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Login failed.');
      setIsAuthenticated(false);
    }
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    setIsAuthenticated(false);
    setPortfolio(defaultPortfolio());
    setDirty(false);
    setStatus('Signed out.');
  };

  const renderPreview = () => {
    const pageRenderers: Record<AdminPage, React.ReactNode> = {
      home: (
        <div className="space-y-0">
          <Hero
            onExploreWork={() => undefined}
            onContactMe={() => undefined}
            portraitOverride={{
              image: portfolio.personalInfo.portraitImage,
              zoom: portfolio.personalInfo.portraitZoom ?? 1.08,
              posX: portfolio.personalInfo.portraitPosX ?? 54,
              posY: portfolio.personalInfo.portraitPosY ?? 56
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
      <div className="bg-slate-100 min-h-full">
        <Navbar activeSection="hero" onNavigate={() => undefined} />
        <div className="pt-16">{pageRenderers[page]}</div>
      </div>
    );
  };

  const renderEditorPanel = () => {
    const updatePersonal = (field: keyof PortfolioState['personalInfo'], value: string | number) => {
      setPortfolio((prev) => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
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
          throw new Error(data?.error || 'Portrait upload failed.');
        }
        updatePersonal('portraitImage', data.url);
        setStatus('Portrait uploaded. Click Save draft or Publish to keep.');
      } catch (error) {
        setStatus(error instanceof Error ? error.message : 'Portrait upload failed.');
      } finally {
        event.target.value = '';
      }
    };

    if (page === 'home') {
      const zoom = Number(portfolio.personalInfo.portraitZoom ?? 1.08);
      const posX = Number(portfolio.personalInfo.portraitPosX ?? 54);
      const posY = Number(portfolio.personalInfo.portraitPosY ?? 56);

      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Name
            <input value={portfolio.personalInfo.name} onChange={(event) => updatePersonal('name', event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Role
            <input value={portfolio.personalInfo.role} onChange={(event) => updatePersonal('role', event.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Hero bio
            <textarea value={portfolio.personalInfo.bioTagline} onChange={(event) => updatePersonal('bioTagline', event.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>

          {/* Hero Portrait Image & Framing Controls */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Hero Portrait Framing
              </span>
              <button
                type="button"
                onClick={() => {
                  setPortfolio((prev) => ({
                    ...prev,
                    personalInfo: {
                      ...prev.personalInfo,
                      portraitZoom: 1.08,
                      portraitPosX: 54,
                      portraitPosY: 56
                    }
                  }));
                  setDirty(true);
                }}
                className="text-[11px] font-semibold text-orange-600 hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Live Crop Frame Preview */}
            <div className="relative w-full aspect-[4/3.5] overflow-hidden rounded-xl border border-slate-300 bg-zinc-900">
              <div
                className="w-full h-full transition-transform duration-150"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: `${posX}% ${posY}%`
                }}
              >
                <img
                  src={portfolio.personalInfo.portraitImage}
                  alt="Hero Portrait Preview"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: `${posX}% ${posY}%` }}
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setPortfolio((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, portraitZoom: 1.08, portraitPosX: 54, portraitPosY: 56 }
                  }));
                  setDirty(true);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Balanced
              </button>
              <button
                type="button"
                onClick={() => {
                  setPortfolio((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, portraitZoom: 1.45, portraitPosX: 55, portraitPosY: 50 }
                  }));
                  setDirty(true);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Face Focus
              </button>
              <button
                type="button"
                onClick={() => {
                  setPortfolio((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, portraitZoom: 1.05, portraitPosX: 54, portraitPosY: 68 }
                  }));
                  setDirty(true);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer"
              >
                Upper Body
              </button>
            </div>

            {/* Zoom Slider */}
            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Zoom (Kitna dikhna hai)</span>
                <span className="font-mono font-bold text-orange-600">{Math.round(zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={2.5}
                step={0.02}
                value={zoom}
                onChange={(event) => updatePersonal('portraitZoom', Number(event.target.value))}
                className="mt-1 w-full accent-[#FF6A00] cursor-pointer"
              />
            </label>

            {/* Horizontal Position Slider */}
            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Left / Right Position</span>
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

            {/* Vertical Position Slider */}
            <label className="block text-xs font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Top / Bottom Position</span>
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

            {/* Image URL + Upload */}
            <label className="block text-xs font-medium text-slate-700">
              Portrait image URL
              <input
                value={portfolio.personalInfo.portraitImage}
                onChange={(event) => updatePersonal('portraitImage', event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
              />
            </label>
            <label className="block text-center rounded-xl border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-orange-400 hover:text-orange-600 cursor-pointer">
              Upload New Portrait Photo
              <input type="file" accept="image/*" onChange={handlePortraitUpload} className="hidden" />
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
            <textarea value={(portfolio.personalInfo as any).aboutText?.[0] ?? 'Hi, I am Vicky Bhelave.'} onChange={(event) => {
              const nextAbout = [(portfolio.personalInfo as any).aboutText || ['']];
              nextAbout[0] = event.target.value;
              setPortfolio((prev) => ({ ...prev, personalInfo: { ...prev.personalInfo, aboutText: nextAbout } }));
              setDirty(true);
            }} rows={6} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
        </div>
      );
    }

    if (page === 'skills') {
      return (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Category
            <input value={portfolio.skills?.[0]?.category ?? 'Frontend Engineering'} onChange={(event) => {
              const nextSkills = [...(portfolio.skills || [])];
              if (!nextSkills[0]) nextSkills[0] = { category: '', description: '', skills: [] };
              nextSkills[0] = { ...nextSkills[0], category: event.target.value };
              setPortfolio((prev) => ({ ...prev, skills: nextSkills }));
              setDirty(true);
            }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea value={portfolio.skills?.[0]?.description ?? 'Modern web engineering with real-world product delivery.'} onChange={(event) => {
              const nextSkills = [...(portfolio.skills || [])];
              if (!nextSkills[0]) nextSkills[0] = { category: '', description: '', skills: [] };
              nextSkills[0] = { ...nextSkills[0], description: event.target.value };
              setPortfolio((prev) => ({ ...prev, skills: nextSkills }));
              setDirty(true);
            }} rows={4} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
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
            <input value={firstProject.title || ''} onChange={(event) => {
              const nextProjects = [...(portfolio.projects || [])];
              if (!nextProjects[0]) nextProjects[0] = {};
              nextProjects[0] = { ...nextProjects[0], title: event.target.value };
              setPortfolio((prev) => ({ ...prev, projects: nextProjects }));
              setDirty(true);
            }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea value={firstProject.description || ''} onChange={(event) => {
              const nextProjects = [...(portfolio.projects || [])];
              if (!nextProjects[0]) nextProjects[0] = {};
              nextProjects[0] = { ...nextProjects[0], description: event.target.value };
              setPortfolio((prev) => ({ ...prev, projects: nextProjects }));
              setDirty(true);
            }} rows={5} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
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
            <input value={exp.company || ''} onChange={(event) => { const next = [...(portfolio.experience || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], company: event.target.value }; setPortfolio((prev) => ({ ...prev, experience: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Position
            <input value={exp.position || ''} onChange={(event) => { const next = [...(portfolio.experience || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], position: event.target.value }; setPortfolio((prev) => ({ ...prev, experience: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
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
            <input value={edu.institution || ''} onChange={(event) => { const next = [...(portfolio.education || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], institution: event.target.value }; setPortfolio((prev) => ({ ...prev, education: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Degree
            <input value={edu.degree || ''} onChange={(event) => { const next = [...(portfolio.education || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], degree: event.target.value }; setPortfolio((prev) => ({ ...prev, education: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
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
            <input value={cert.title || ''} onChange={(event) => { const next = [...(portfolio.certificates || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], title: event.target.value }; setPortfolio((prev) => ({ ...prev, certificates: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Issuer
            <input value={cert.issuer || ''} onChange={(event) => { const next = [...(portfolio.certificates || [])]; if (!next[0]) next[0] = {}; next[0] = { ...next[0], issuer: event.target.value }; setPortfolio((prev) => ({ ...prev, certificates: next })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
          </label>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input value={portfolio.contact.email} onChange={(event) => { setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, email: event.target.value } })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Phone
          <input value={portfolio.contact.phone} onChange={(event) => { setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, phone: event.target.value } })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Location
          <input value={portfolio.contact.location} onChange={(event) => { setPortfolio((prev) => ({ ...prev, contact: { ...prev.contact, location: event.target.value } })); setDirty(true); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2" />
        </label>
      </div>
    );
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Loading CMS...</div>;

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#111827,#030712_60%)] px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-orange-500/30 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.45em] text-orange-300">Portfolio CMS</p>
          <h1 className="mt-3 text-3xl font-bold">Secure access</h1>
          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <label className="block text-sm text-slate-200">
              Username
              <input value={loginForm.username} onChange={(event) => setLoginForm((prev) => ({ ...prev, username: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-white outline-none focus:border-orange-400" />
            </label>
            <label className="block text-sm text-slate-200">
              Password
              <input type="password" value={loginForm.password} onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-white outline-none focus:border-orange-400" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-400">Login</button>
          </form>
          {status ? <p className="mt-4 text-sm text-orange-200">{status}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-100 text-slate-800">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-orange-500">Portfolio editor</p>
          <h1 className="text-xl font-black">Live website builder</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={saveDraft} className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">Save draft</button>
          <button onClick={publishPortfolio} className="rounded-xl bg-[#FF6A00] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-500">Publish</button>
          <button onClick={logout} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Logout</button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-72px)]">
        <div className="relative flex-1 border-r border-slate-200 bg-slate-100">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white/90 px-3 py-2 backdrop-blur-sm">
            <div className="flex gap-2">
              {(['desktop', 'tablet', 'mobile'] as PreviewDevice[]).map((option) => (
                <button key={option} onClick={() => setDevice(option)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${device === option ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {option}
                </button>
              ))}
            </div>
            <div className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${dirty ? 'border-orange-200 bg-orange-50 text-orange-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}>
              {dirty ? 'Unsaved changes' : 'Published'}
            </div>
          </div>

          <div className="h-[calc(100%-52px)] overflow-auto p-4">
            <div className={`mx-auto ${previewSize}`}>
              {renderPreview()}
            </div>
          </div>
        </div>

        <aside className="w-[26rem] max-w-[40vw] overflow-y-auto border-l border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">Page</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {pages.map((item) => (
                <button key={item.id} onClick={() => setPage(item.id)} className={`rounded-xl px-3 py-2 text-sm font-semibold ${page === item.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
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

          {status ? <div className="mx-4 mb-4 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-700">{status}</div> : null}
        </aside>
      </div>
    </div>
  );
}

export default AdminDashboard;
