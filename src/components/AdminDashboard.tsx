import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Monitor,
  Palette,
  RefreshCw,
  RotateCcw,
  Save,
  Shield,
  Smartphone,
  Sparkles,
  Tablet,
  Upload,
  UploadCloud,
  User,
  Wrench,
  X,
} from 'lucide-react';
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
import { ServicesPage } from './ServicesPage';
import { applyPortfolioSnapshot, getPortfolioSnapshot } from '../data/portfolioData';
import { apiUrl, parseJsonResponse } from '../utils/api';
import {
  PORTFOLIO_STORAGE_KEYS,
  createLocalMediaAsset,
  loadLocalAdminEnvelope,
  loadLocalMediaLibrary,
  saveLocalDraftPortfolio,
  saveLocalMediaLibrary,
  saveLocalPublishedPortfolio,
} from '../utils/portfolioStorage';
import { DEFAULT_UI_SETTINGS, applyUiSettings } from '../utils/themeEngine';
import { MediaAsset, MediaCategory, PortfolioSnapshot } from '../types';
import { AdminTabId } from './admin/adminShared';
import { AdminOverview } from './admin/AdminOverview';
import { AdminMediaLibrary } from './admin/AdminMediaLibrary';
import { AdminProjectsManager } from './admin/AdminProjectsManager';
import { AdminCertificatesManager } from './admin/AdminCertificatesManager';
import { AdminSkillsServicesManager } from './admin/AdminSkillsServicesManager';
import { AdminExperienceEducationManager } from './admin/AdminExperienceEducationManager';
import { AdminContentManager } from './admin/AdminContentManager';
import { AdminThemeCustomizer } from './admin/AdminThemeCustomizer';

// Capture immutable seed snapshot once at module initialization before any CMS mutations.
const FACTORY_SNAPSHOT: PortfolioSnapshot = getPortfolioSnapshot();

type PreviewDevice = 'desktop' | 'tablet' | 'mobile';

interface AdminDashboardProps {
  onExitAdmin?: () => void;
  onPortfolioUpdated?: () => void;
}

const cloneSeed = (): PortfolioSnapshot =>
  JSON.parse(JSON.stringify(FACTORY_SNAPSHOT)) as PortfolioSnapshot;

const normalizeSnapshot = (incoming?: Partial<PortfolioSnapshot> | null): PortfolioSnapshot => {
  const base = cloneSeed();
  if (!incoming || typeof incoming !== 'object') {
    return {
      ...base,
      mediaLibrary: loadLocalMediaLibrary(),
    };
  }

  return {
    ...base,
    ...incoming,
    personalInfo: { ...base.personalInfo, ...(incoming.personalInfo ?? {}) },
    heroMetrics: Array.isArray(incoming.heroMetrics) ? incoming.heroMetrics : base.heroMetrics,
    about: { ...base.about, ...(incoming.about ?? {}) },
    cmsSkills: Array.isArray(incoming.cmsSkills) ? incoming.cmsSkills : base.cmsSkills,
    projects: Array.isArray(incoming.projects) ? incoming.projects : base.projects,
    skills: Array.isArray(incoming.skills) ? incoming.skills : base.skills,
    experience: Array.isArray(incoming.experience) ? incoming.experience : base.experience,
    education: Array.isArray(incoming.education) ? incoming.education : base.education,
    certificates: Array.isArray(incoming.certificates) ? incoming.certificates : base.certificates,
    services: Array.isArray(incoming.services) ? incoming.services : base.services,
    contact: {
      ...base.contact,
      ...(incoming.contact ?? {}),
      phones: Array.isArray(incoming.contact?.phones) ? incoming.contact.phones : base.contact.phones,
    },
    footer: { ...base.footer, ...(incoming.footer ?? {}) },
    navigation: Array.isArray(incoming.navigation) ? incoming.navigation : base.navigation,
    brand: { ...base.brand, ...(incoming.brand ?? {}) },
    uiSettings: {
      ...DEFAULT_UI_SETTINGS,
      ...(incoming.uiSettings ?? {}),
      sectionOrder: Array.isArray(incoming.uiSettings?.sectionOrder)
        ? incoming.uiSettings.sectionOrder
        : DEFAULT_UI_SETTINGS.sectionOrder,
      sectionVisibility: {
        ...DEFAULT_UI_SETTINGS.sectionVisibility,
        ...(incoming.uiSettings?.sectionVisibility ?? {}),
      },
    },
    mediaLibrary: Array.isArray(incoming.mediaLibrary)
      ? incoming.mediaLibrary
      : loadLocalMediaLibrary(),
  };
};

const SIDEBAR_TABS: Array<{
  id: AdminTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hero', label: 'Hero & Portrait', icon: Sparkles },
  { id: 'about', label: 'About Me', icon: User },
  { id: 'skills-services', label: 'Skills & Services', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience-education', label: 'Experience & Edu', icon: Briefcase },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'contact-nav', label: 'Contact, Nav & Footer', icon: Globe },
  { id: 'theme', label: 'UI Theme & Layout', icon: Palette },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'security', label: 'Security & Password', icon: Shield },
];

export function AdminDashboard({ onExitAdmin, onPortfolioUpdated }: AdminDashboardProps) {
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'info' | 'success' | 'error'>('info');
  const [loading, setLoading] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [dbMode, setDbMode] = useState<'mongodb' | 'file-fallback'>('mongodb');
  const [mongoError, setMongoError] = useState<string | null>(null);
  const [cloudinaryReady, setCloudinaryReady] = useState(false);
  const [storageMode, setStorageMode] = useState<'server' | 'local'>('server');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const setNotice = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setStatus(message);
    setStatusType(type);
  };

  const [snapshot, setSnapshot] = useState<PortfolioSnapshot>(() =>
    normalizeSnapshot(loadLocalAdminEnvelope()?.draft)
  );
  const [publishedAt, setPublishedAt] = useState<string | undefined>(() =>
    loadLocalAdminEnvelope()?.published?.publishedAt
  );
  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [previewMode, setPreviewMode] = useState<'home' | 'services'>('home');
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [dirty, setDirty] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const previewWidthClass = useMemo(() => {
    if (device === 'mobile') return 'max-w-[420px]';
    if (device === 'tablet') return 'max-w-[820px]';
    return 'max-w-full';
  }, [device]);

  const updateSnapshot = (updater: (prev: PortfolioSnapshot) => PortfolioSnapshot) => {
    setSnapshot((prev) => {
      const next = updater(prev);
      return {
        ...next,
        updatedAt: new Date().toISOString(),
      };
    });
    setDirty(true);
  };

  const loadLocalState = (message: string) => {
    const local = loadLocalAdminEnvelope();
    const merged = normalizeSnapshot(local?.draft ?? local?.published);
    setSnapshot(merged);
    setPublishedAt(local?.published?.publishedAt);
    setStorageMode('local');
    setIsAuthenticated(true);
    setDirty(false);
    setStatus(message);
  };

  const fetchPortfolio = async () => {
    try {
      const response = await fetch(apiUrl('/api/admin/portfolio'), { credentials: 'include' });
      if (!response.ok) throw new Error('Not authenticated');
      const data = await parseJsonResponse<{
        draft?: Partial<PortfolioSnapshot>;
        published?: Partial<PortfolioSnapshot>;
        database?: 'mongodb' | 'file-fallback';
        mongoError?: string | null;
        cloudinaryConfigured?: boolean;
      }>(response);
      if (data?.database) setDbMode(data.database);
      setMongoError(data?.mongoError ?? null);
      setCloudinaryReady(Boolean(data?.cloudinaryConfigured));
      const local = loadLocalAdminEnvelope();
      const next = normalizeSnapshot(data?.draft ?? data?.published ?? local?.draft);

      // Sync media library from server when available.
      try {
        const mediaRes = await fetch(apiUrl('/api/admin/media'), { credentials: 'include' });
        if (mediaRes.ok) {
          const mediaData = await parseJsonResponse<{ items?: MediaAsset[] }>(mediaRes);
          if (Array.isArray(mediaData?.items)) {
            next.mediaLibrary = mediaData.items;
            saveLocalMediaLibrary(mediaData.items);
          }
        }
      } catch {
        // Keep existing media list.
      }

      setSnapshot(next);
      setPublishedAt(data?.published?.publishedAt || local?.published?.publishedAt);
      setStorageMode('server');
      setDirty(false);
      setNotice(
        data?.database === 'mongodb'
          ? 'CMS synced with MongoDB.'
          : 'CMS synced with backend API.',
        'success'
      );
      setIsAuthenticated(true);
    } catch {
      const localAuthed =
        typeof window !== 'undefined' &&
        window.sessionStorage.getItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH) === 'true';
      if (localAuthed) {
        loadLocalState('Offline browser CMS mode active (auto-saved locally).');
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
        const response = await fetch(apiUrl('/api/admin/session'), { credentials: 'include' });
        const data = await parseJsonResponse<{
          authenticated: boolean;
          database?: 'mongodb' | 'file-fallback';
          mongoError?: string | null;
        }>(response);
        if (data?.database) setDbMode(data.database);
        setMongoError(data?.mongoError ?? null);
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
          loadLocalState('Offline browser CMS mode active.');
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
      applyPortfolioSnapshot(snapshot as Record<string, any>);
      applyUiSettings(snapshot.uiSettings);
    }
  }, [snapshot, isAuthenticated]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setNotice('Verifying credentials...', 'info');
    try {
      const response = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginForm.username.trim(),
          password: loginForm.password,
        }),
      });
      const data = await parseJsonResponse<{ error?: string }>(response);
      if (!response.ok) {
        setNotice(data?.error || 'Invalid username or password.', 'error');
        setIsAuthenticated(false);
        return;
      }
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH, 'true');
      }
      setLoginForm({ username: '', password: '' });
      await fetchPortfolio();
    } catch (err) {
      const isLocal =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      if (isLocal) {
        setNotice('CMS backend server is unreachable. Run "npm run dev" or "npm start" to start the backend.', 'error');
      } else if (err instanceof Error && err.message.includes('invalid JSON')) {
        setNotice('CMS API route (/api) returned HTML instead of JSON. Ensure serverless API (/api/index.js) or backend server is deployed.', 'error');
      } else {
        setNotice('Unable to reach CMS backend API. Check deployment /api/health and MongoDB environment variables.', 'error');
      }
      setIsAuthenticated(false);
    }
  };

  const logout = async () => {
    try {
      await fetch(apiUrl('/api/admin/logout'), { method: 'POST', credentials: 'include' });
    } catch {
      // Ignore offline logout error.
    }
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH);
    }
    setIsAuthenticated(false);
    setDirty(false);
    setNotice('Signed out cleanly.', 'info');
  };

  const handleSessionExpired = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(PORTFOLIO_STORAGE_KEYS.ADMIN_AUTH);
    }
    setIsAuthenticated(false);
    setNotice('Admin session expired. Please sign in again so changes persist to MongoDB.', 'error');
  };

  const saveDraft = async () => {
    setIsBusy(true);
    const stamped = { ...snapshot, updatedAt: new Date().toISOString() };
    saveLocalDraftPortfolio(stamped as Record<string, any>);
    const { mediaLibrary: _omitMedia, ...serverPayload } = stamped;
    try {
      setNotice('Saving draft...', 'info');
      const response = await fetch(apiUrl('/api/admin/portfolio'), {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPayload),
      });
      if (response.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = await parseJsonResponse<{ message?: string; error?: string }>(response);
      if (!response.ok) throw new Error(data?.error || 'Draft save failed.');
      setStorageMode('server');
      setDirty(false);
      setNotice(data?.message || 'Draft saved to database.', 'success');
    } catch (err) {
      setStorageMode('local');
      setNotice(
        err instanceof Error
          ? `Server save failed (${err.message}). Draft kept in this browser only.`
          : 'Server unreachable. Draft kept in this browser only.',
        'error'
      );
    } finally {
      setIsBusy(false);
    }
  };

  const publishLive = async () => {
    setIsBusy(true);
    const now = new Date().toISOString();
    const stamped: PortfolioSnapshot = { ...snapshot, updatedAt: now, publishedAt: now };
    setSnapshot(stamped);
    saveLocalPublishedPortfolio(stamped as Record<string, any>);
    applyPortfolioSnapshot(stamped as Record<string, any>);
    onPortfolioUpdated?.();

    const { mediaLibrary: _omitMedia, ...serverPayload } = stamped;

    try {
      setNotice('Publishing changes live...', 'info');
      const response = await fetch(apiUrl('/api/admin/publish'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPayload),
      });
      if (response.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = await parseJsonResponse<{
        message?: string;
        error?: string;
        publishedVersion?: number;
        publishedAt?: string;
      }>(response);
      if (!response.ok) throw new Error(data?.error || 'Publish failed.');

      const publishedPayload: PortfolioSnapshot = {
        ...stamped,
        publishedVersion: data?.publishedVersion,
        publishedAt: data?.publishedAt || now,
      };
      setSnapshot(publishedPayload);
      saveLocalPublishedPortfolio(publishedPayload as Record<string, any>);
      setStorageMode('server');
      setPublishedAt(publishedPayload.publishedAt);
      setDirty(false);
      setNotice(
        dbMode === 'mongodb'
          ? data?.message || 'Published live to MongoDB!'
          : `${data?.message || 'Published to temporary server fallback.'} Connect MongoDB for permanent persistence.`,
        dbMode === 'mongodb' ? 'success' : 'error'
      );

      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('vicky_portfolio_cms');
        ch.postMessage({ type: 'PUBLISHED', publishedVersion: data?.publishedVersion });
        ch.close();
      }
    } catch (err) {
      setStorageMode('local');
      setPublishedAt(now);
      setNotice(
        err instanceof Error
          ? `Server publish failed (${err.message}). Only saved in this browser.`
          : 'Server unreachable. Published in this browser only.',
        'error'
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleUploadFile = async (file: File, category: MediaCategory): Promise<MediaAsset> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', category);

      const response = await fetch(apiUrl('/api/admin/upload'), {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      if (response.status === 401) {
        handleSessionExpired();
        throw new Error('Admin session expired. Sign in again to upload files.');
      }

      if (!response.ok) {
        const errData = await parseJsonResponse<{ error?: string }>(response);
        throw new Error(errData?.error || 'Upload rejected by server.');
      }

      const data = await parseJsonResponse<{
        asset?: MediaAsset;
        media?: MediaAsset;
        url?: string;
        cloudinaryWarning?: string;
      }>(response);
      const uploadedAsset = data?.asset ?? data?.media;
      if (uploadedAsset) {
        const nextMedia = [uploadedAsset, ...(snapshot.mediaLibrary || [])];
        saveLocalMediaLibrary(nextMedia);
        updateSnapshot((prev) => ({
          ...prev,
          mediaLibrary: [uploadedAsset, ...(prev.mediaLibrary || [])],
        }));
        if (data?.cloudinaryWarning) {
          setNotice(
            `Uploaded ${uploadedAsset.name} via ${uploadedAsset.storageProvider === 'mongodb' ? 'MongoDB' : 'server'} (Cloudinary note: ${data.cloudinaryWarning}). Click Publish Live to save.`,
            'info'
          );
        } else {
          setNotice(
            `Uploaded ${uploadedAsset.name} (${uploadedAsset.storageProvider === 'mongodb' ? 'MongoDB' : uploadedAsset.storageProvider || 'server'}). Remember to click Publish Live!`,
            'success'
          );
        }
        return uploadedAsset;
      }
      throw new Error('Malformed upload response');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed.';
      const localAsset = await createLocalMediaAsset(file, category);
      const nextMedia = [localAsset, ...(snapshot.mediaLibrary || [])];
      saveLocalMediaLibrary(nextMedia);
      updateSnapshot((prev) => ({
        ...prev,
        mediaLibrary: [localAsset, ...(prev.mediaLibrary || [])],
      }));
      setNotice(
        `${message} Stored temporarily in this browser only — verify backend/MongoDB connection.`,
        'error'
      );
      return localAsset;
    }
  };

  const handleDeleteAsset = async (assetId: string) => {
    setConfirmDialog({
      title: 'Delete Media Asset?',
      message: 'This will remove the file from your Media Library and Cloudinary/disk storage.',
      confirmLabel: 'Delete Asset',
      onConfirm: async () => {
        setConfirmDialog(null);
        try {
          await fetch(apiUrl(`/api/admin/media/${encodeURIComponent(assetId)}`), {
            method: 'DELETE',
            credentials: 'include',
          });
        } catch {
          // Ignore offline error; proceed with state removal.
        }
        const nextMedia = (snapshot.mediaLibrary || []).filter((a) => a.id !== assetId);
        saveLocalMediaLibrary(nextMedia);
        updateSnapshot((prev) => ({
          ...prev,
          mediaLibrary: (prev.mediaLibrary || []).filter((a) => a.id !== assetId),
        }));
        setNotice('Media asset removed.', 'info');
      },
    });
  };

  const handleResetSection = (section: 'hero' | 'about' | 'contact-nav') => {
    setConfirmDialog({
      title: `Reset ${section} defaults?`,
      message: 'Unsaved changes in this section will be reverted to factory defaults in your draft.',
      confirmLabel: 'Reset Section',
      onConfirm: () => {
        setConfirmDialog(null);
        const seed = cloneSeed();
        updateSnapshot((prev) => {
          if (section === 'hero') {
            return {
              ...prev,
              personalInfo: seed.personalInfo,
              heroMetrics: seed.heroMetrics,
            };
          }
          if (section === 'about') {
            return { ...prev, about: seed.about };
          }
          return {
            ...prev,
            contact: seed.contact,
            navigation: seed.navigation,
            footer: seed.footer,
            brand: seed.brand,
          };
        });
        setNotice(`Reset ${section} defaults. Click Publish Live to apply publicly.`, 'info');
      },
    });
  };

  const handleResetAll = () => {
    setConfirmDialog({
      title: 'Reset ALL CMS Content & Theme?',
      message: 'This reverts all sections, styling, and layout back to defaults in your database draft.',
      confirmLabel: 'Reset Everything',
      onConfirm: async () => {
        setConfirmDialog(null);
        setIsBusy(true);
        const seed = cloneSeed();
        setSnapshot(seed);
        saveLocalDraftPortfolio(seed as Record<string, any>);
        saveLocalPublishedPortfolio(seed as Record<string, any>);
        applyPortfolioSnapshot(seed as Record<string, any>);
        onPortfolioUpdated?.();
        try {
          await fetch(apiUrl('/api/admin/reset'), {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(seed),
          });
        } catch {
          // Keep local reset.
        } finally {
          setIsBusy(false);
        }
        setDirty(false);
        setNotice('Entire CMS reset to default seed.', 'info');
      },
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus('Exported CMS JSON backup.');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<PortfolioSnapshot>;
      const merged = normalizeSnapshot(parsed);
      setSnapshot(merged);
      setDirty(true);
      setStatus('Imported JSON backup into draft. Review and click Publish Live.');
    } catch {
      setStatus('Invalid JSON file.');
    }
  };

  const handleBackToPortfolio = () => {
    const published = loadLocalAdminEnvelope()?.published;
    applyPortfolioSnapshot((published ?? FACTORY_SNAPSHOT) as Record<string, any>);
    applyUiSettings(published?.uiSettings ?? DEFAULT_UI_SETTINGS);
    if (onExitAdmin) {
      onExitAdmin();
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#ebedf2] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl border border-zinc-200 px-8 py-6 shadow-sm flex items-center gap-3 text-sm font-mono text-zinc-700">
          <RefreshCw className="w-4 h-4 animate-spin text-[#FF6A00]" />
          <span>Initializing Portfolio CMS...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#ebedf2] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-zinc-200 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleBackToPortfolio}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-600 hover:text-[#FF6A00] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portfolio
            </button>
            <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-orange-50 text-[#FF6A00] font-bold border border-[#FF6A00]/20">
              CMS Admin
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="w-11 h-11 rounded-2xl bg-zinc-900 text-white flex items-center justify-center mb-3 shadow-xs">
              <Lock className="w-5 h-5 text-[#FF6A00]" />
            </div>
            <h1 className="text-2xl font-black text-zinc-900 font-sans-modern">Portfolio CMS Sign In</h1>
            <p className="text-xs text-zinc-500">
              Authenticate with your configured administrator account to manage content, media, and visual appearance.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Admin Email
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={loginForm.username}
                onChange={(e) => setLoginForm((f) => ({ ...f, username: e.target.value }))}
                placeholder="Enter admin email"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={loginForm.password}
                onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            {status && (
              <div className="text-xs font-mono text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                {status}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const visibleSections = snapshot.uiSettings.sectionOrder.filter(
    (key) => snapshot.uiSettings.sectionVisibility[key] !== false
  );

  const renderPreviewSection = (key: string) => {
    switch (key) {
      case 'hero':
        return (
          <Hero
            key="hero"
            onExploreWork={() => undefined}
            onContactMe={() => undefined}
          />
        );
      case 'about':
        return (
          <About
            key="about"
            onNavigateToProjects={() => undefined}
            onNavigateToContact={() => undefined}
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
    <div className="min-h-screen bg-[#f4f5f8] text-zinc-900 flex flex-col overflow-x-hidden">
      {/* Sticky Top Control Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 px-3 sm:px-5 py-2.5 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-2 w-full lg:w-auto">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 text-zinc-700 hover:border-[#FF6A00] cursor-pointer shrink-0"
              aria-label="Toggle CMS Menu"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleBackToPortfolio}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-zinc-200 hover:border-[#FF6A00] text-zinc-800 text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 pl-0.5 min-w-0">
              <span className="text-xs sm:text-sm font-black tracking-tight text-zinc-900 font-sans-modern truncate">
                CMS Studio
              </span>
              <span className="hidden md:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-600 uppercase shrink-0">
                {storageMode === 'server'
                  ? dbMode === 'mongodb'
                    ? 'MongoDB'
                    : 'Server File'
                  : 'Offline Cache'}
              </span>
              {storageMode === 'server' && (
                <span
                  className={`hidden xl:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase shrink-0 ${
                    cloudinaryReady
                      ? 'bg-sky-50 border-sky-200 text-sky-700'
                      : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                  }`}
                >
                  {cloudinaryReady ? 'Cloudinary' : 'Local Media'}
                </span>
              )}
              {dirty ? (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-bold shrink-0">
                  Draft
                </span>
              ) : (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Synced</span>
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="lg:hidden p-2 rounded-xl border border-zinc-200 text-zinc-600 hover:text-red-600 hover:border-red-200 cursor-pointer shrink-0"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full lg:w-auto lg:justify-end">
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="px-2.5 py-1.5 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-[11px] font-mono font-bold text-zinc-700 inline-flex items-center gap-1 cursor-pointer"
            title="Import JSON backup"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Import</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="px-2.5 py-1.5 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-[11px] font-mono font-bold text-zinc-700 inline-flex items-center gap-1 cursor-pointer"
            title="Export JSON backup"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            className="px-2.5 py-1.5 rounded-xl border border-zinc-200 bg-white hover:border-red-400 hover:text-red-600 text-[11px] font-mono font-bold text-zinc-700 inline-flex items-center gap-1 cursor-pointer"
            title="Reset all CMS data to seed"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Reset All</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer ${
              showPreview
                ? 'bg-orange-50 border-[#FF6A00] text-[#FF6A00]'
                : 'bg-white border-zinc-200 text-zinc-700'
            }`}
          >
            {showPreview ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={saveDraft}
            disabled={isBusy}
            className="flex-1 sm:flex-initial justify-center px-2.5 sm:px-3 py-1.5 rounded-xl border border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900 text-[11px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={publishLive}
            disabled={isBusy}
            className="flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-orange-600 text-white text-[11px] font-mono font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>{isBusy ? 'Working...' : 'Publish Live'}</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="hidden lg:inline-flex p-1.5 rounded-xl border border-zinc-200 text-zinc-600 hover:text-red-600 hover:border-red-200 cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile / Tablet Quick Section Tabs */}
        <nav
          aria-label="CMS Quick Tabs"
          className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-0.5 pt-0.5 no-scrollbar"
        >
          {SIDEBAR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileNavOpen(false);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-zinc-900 text-white shadow-2xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF6A00]' : 'text-zinc-500'}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Split Body */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        {/* Sidebar Navigation (Full List on Desktop + Hamburger Drawer on Mobile/Tablet) */}
        <aside
          className={`${
            mobileNavOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-60 xl:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-3 space-y-1`}
        >
          {SIDEBAR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-zinc-900 text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FF6A00]' : 'text-zinc-400'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}

          {status && (
            <div
              className={`hidden lg:block mt-4 p-3 rounded-xl border text-[11px] font-mono break-words ${
                statusType === 'error'
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : statusType === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-600'
              }`}
            >
              {status}
            </div>
          )}
        </aside>

        {/* Active Editor Workspace */}
        <main className="flex-1 min-w-0 p-3 sm:p-5 lg:p-6 space-y-5 sm:space-y-6">
          {(storageMode === 'local' || dbMode !== 'mongodb') && (
            <div className="px-4 py-3 rounded-2xl border border-red-300 bg-red-50/90 text-red-900 text-xs space-y-1 shadow-2xs">
              <div className="flex items-center gap-2 font-bold font-mono uppercase tracking-wider text-red-700">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {storageMode === 'local'
                    ? 'Offline Browser Storage Mode — Backend API Disconnected'
                    : 'Temporary Server Fallback Mode — MongoDB Is Not Connected'}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-red-800">
                {storageMode === 'local'
                  ? 'Changes saved right now only stay in this browser and will revert if the server reloads. Start the backend server or verify your deployment.'
                  : 'Vercel/Server is currently using temporary local JSON (/tmp), which resets when the serverless container restarts! Add MONGODB_URI to Vercel Environment Variables and allow 0.0.0.0/0 in MongoDB Atlas Network Access.'}
              </p>
              {mongoError && (
                <p className="text-[11px] font-mono bg-white/80 border border-red-200 rounded-lg px-2.5 py-1.5 text-red-700 break-all">
                  MongoDB Error: {mongoError}
                </p>
              )}
            </div>
          )}

          {status && (
            <div
              className={`lg:hidden px-3.5 py-2.5 rounded-xl border text-[11px] font-mono flex items-center justify-between gap-2 break-words ${
                statusType === 'error'
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : statusType === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-white border-zinc-200 text-zinc-700'
              }`}
            >
              <span>{status}</span>
              <button
                type="button"
                onClick={() => setStatus('')}
                className="p-0.5 rounded hover:bg-black/5 cursor-pointer shrink-0"
                aria-label="Dismiss status"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          {activeTab === 'overview' && (
            <AdminOverview
              snapshot={snapshot}
              hasDraftChanges={dirty}
              publishedAt={publishedAt}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onPublishLive={publishLive}
            />
          )}

          {activeTab === 'hero' && (
            <AdminContentManager
              section="hero"
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
              onResetSection={handleResetSection}
              onPublishLive={publishLive}
              isPublishing={isBusy}
              hasDraftChanges={dirty}
            />
          )}

          {activeTab === 'about' && (
            <AdminContentManager
              section="about"
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === 'skills-services' && (
            <AdminSkillsServicesManager snapshot={snapshot} onChange={updateSnapshot} />
          )}

          {activeTab === 'projects' && (
            <AdminProjectsManager
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
            />
          )}

          {activeTab === 'experience-education' && (
            <AdminExperienceEducationManager
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
            />
          )}

          {activeTab === 'certificates' && (
            <AdminCertificatesManager
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
            />
          )}

          {activeTab === 'contact-nav' && (
            <AdminContentManager
              section="contact-nav"
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === 'theme' && (
            <AdminThemeCustomizer snapshot={snapshot} onChange={updateSnapshot} />
          )}

          {activeTab === 'media' && (
            <AdminMediaLibrary
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
              onDeleteAsset={handleDeleteAsset}
            />
          )}

          {activeTab === 'security' && (
            <AdminContentManager
              section="security"
              snapshot={snapshot}
              onChange={updateSnapshot}
              onUploadFile={handleUploadFile}
              onResetSection={handleResetSection}
            />
          )}

          {/* Live Portfolio Preview Frame */}
          {showPreview && (
            <section className="bg-white rounded-2xl sm:rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
              <div className="px-3 sm:px-4 py-3 border-b border-zinc-200 bg-zinc-50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-zinc-700">
                    Live Interactive Preview
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-0.5">
                    {(['home', 'services'] as const).map((view) => (
                      <button
                        key={view}
                        type="button"
                        onClick={() => setPreviewMode(view)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold capitalize cursor-pointer ${
                          previewMode === view ? 'bg-zinc-900 text-white' : 'text-zinc-600'
                        }`}
                      >
                        {view}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-0.5">
                    {(
                      [
                        ['desktop', Monitor],
                        ['tablet', Tablet],
                        ['mobile', Smartphone],
                      ] as const
                    ).map(([id, Icon]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setDevice(id)}
                        className={`p-1.5 rounded-lg cursor-pointer ${
                          device === id ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                        title={`${id} viewport`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-2 sm:p-4 bg-zinc-200/70 overflow-x-auto">
                <div
                  className={`mx-auto transition-all duration-300 rounded-xl sm:rounded-2xl overflow-hidden overflow-x-hidden shadow-lg border border-zinc-300 bg-[#ebedf2] cms-portfolio-shell ${previewWidthClass}`}
                >
                  <Navbar
                    embedded
                    activeSection={previewMode === 'services' ? 'services' : 'hero'}
                    onNavigate={(target) => {
                      setPreviewMode(target === 'services' ? 'services' : 'home');
                    }}
                  />
                  <div>
                    {previewMode === 'services' ? (
                      <ServicesPage
                        onNavigateToContact={() => setPreviewMode('home')}
                        onNavigateToProjects={() => setPreviewMode('home')}
                        onScrollToTop={() => undefined}
                      />
                    ) : (
                      visibleSections.map((key) => renderPreviewSection(key))
                    )}
                    <Footer onScrollToTop={() => undefined} />
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {confirmDialog && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm bg-white rounded-2xl border border-zinc-200 shadow-xl p-5 space-y-4">
            <div>
              <h3 className="text-base font-black text-zinc-900 font-sans-modern">{confirmDialog.title}</h3>
              <p className="text-xs text-zinc-600 mt-1">{confirmDialog.message}</p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-3.5 py-2 rounded-xl border border-zinc-200 text-xs font-mono font-bold text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
