import React, { useRef, useState } from 'react';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  RotateCcw,
  Shield,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
} from 'lucide-react';
import {
  HeroMetricItem,
  MediaAsset,
  MediaCategory,
  PortfolioSnapshot,
} from '../../types';
import { PortraitAspect, getAspectRatioValue, resolvePortraitSrc } from '../Hero';
import { apiUrl } from '../../utils/api';
import { resolveAssetUrl, handleDocumentLinkClick } from '../../utils/assetResolver';
import {
  AdminSectionHeader,
  InlineMediaPicker,
  cardCls,
  inputCls,
  labelCls,
  moveArrayItem,
} from './adminShared';

interface AdminContentManagerProps {
  section: 'hero' | 'about' | 'contact-nav' | 'security';
  snapshot: PortfolioSnapshot;
  onChange: (updater: (prev: PortfolioSnapshot) => PortfolioSnapshot) => void;
  onUploadFile: (file: File, category: MediaCategory) => Promise<MediaAsset>;
  onResetSection: (section: 'hero' | 'about' | 'contact-nav') => void;
  onPublishLive?: () => void;
  isPublishing?: boolean;
  hasDraftChanges?: boolean;
}

export const AdminContentManager: React.FC<AdminContentManagerProps> = ({
  section,
  snapshot,
  onChange,
  onUploadFile,
  onResetSection,
  onPublishLive,
  isPublishing = false,
  hasDraftChanges = false,
}) => {
  const dragOrigin = useRef<{ clientX: number; clientY: number; posX: number; posY: number } | null>(null);
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwdStatus, setPwdStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [pwdBusy, setPwdBusy] = useState(false);

  const info = snapshot.personalInfo || {};
  const heroMetrics: HeroMetricItem[] = Array.isArray(snapshot.heroMetrics) ? snapshot.heroMetrics : [];

  const updateInfo = (patch: Record<string, any>) => {
    onChange((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...patch },
    }));
  };

  const posX = Number(info.portraitPosX ?? 50);
  const posY = Number(info.portraitPosY ?? 50);
  const zoom = Number(info.portraitZoom ?? 1);
  const width = Number(info.portraitWidth ?? 420);
  const aspect = (info.portraitAspect as PortraitAspect) || '1/1';
  const customHeight = Number(info.portraitCustomHeight ?? 420);
  const fit = info.portraitFit === 'contain' ? 'contain' : 'cover';
  const radius = Number(info.portraitRadius ?? 9999);
  const shape = (info.portraitShape || (radius >= 999 ? 'circle' : 'rounded')) as 'circle' | 'rounded' | 'square';
  const isCircle = shape === 'circle' || radius >= 999;

  const handleHeroDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOrigin.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      posX,
      posY,
    };
  };

  const handleHeroDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return;
    const dx = e.clientX - dragOrigin.current.clientX;
    const dy = e.clientY - dragOrigin.current.clientY;
    const nextX = Math.max(0, Math.min(100, Math.round(dragOrigin.current.posX - dx * 0.25)));
    const nextY = Math.max(0, Math.min(100, Math.round(dragOrigin.current.posY - dy * 0.25)));
    updateInfo({ portraitPosX: nextX, portraitPosY: nextY });
  };

  const handleHeroDragEnd = () => {
    dragOrigin.current = null;
  };

  if (section === 'hero') {
    const previewWidth = Math.min(260, Math.max(180, width));

    return (
      <div className="space-y-5">
        <AdminSectionHeader
          title="Homepage Hero & Portrait Studio"
          subtitle="Manage your main heading, designation, intro text, CTA buttons, hero metrics, background image, and interactive portrait framing."
          action={
            <button
              type="button"
              onClick={() => onResetSection('hero')}
              className="px-3 py-2 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-zinc-700 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Hero
            </button>
          }
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Interactive Portrait Editor */}
          <div className={`${cardCls} xl:col-span-5 space-y-3.5`}>
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <h3 className="text-sm font-bold text-zinc-900">Portrait Preview & Drag</h3>
              <span className="text-[10px] font-mono text-zinc-500">
                X:{posX}% Y:{posY}% • {zoom.toFixed(2)}x
              </span>
            </div>

            <div className="flex justify-center p-3 sm:p-4 rounded-2xl bg-zinc-100 border border-zinc-200 overflow-hidden">
              <div
                onPointerDown={handleHeroDragStart}
                onPointerMove={handleHeroDragMove}
                onPointerUp={handleHeroDragEnd}
                className="relative overflow-hidden cursor-grab active:cursor-grabbing border-2 border-[#FF6A00]/40 shadow-lg select-none touch-none bg-white max-w-full"
                style={{
                  width: previewWidth,
                  aspectRatio: isCircle ? '1 / 1' : aspect === 'custom' ? undefined : getAspectRatioValue(aspect),
                  height: !isCircle && aspect === 'custom' ? Math.min(340, customHeight) : undefined,
                  borderRadius: isCircle ? '9999px' : shape === 'square' ? '0px' : `${radius}px`,
                }}
              >
                <img
                  src={resolvePortraitSrc(info.portraitImage)}
                  alt={info.heroName || 'Portrait preview'}
                  draggable={false}
                  className="w-full h-full pointer-events-none"
                  style={{
                    objectFit: fit,
                    objectPosition: `${posX}% ${posY}%`,
                    transform: `scale(${zoom})`,
                  }}
                />
              </div>
            </div>

            <InlineMediaPicker
              mediaLibrary={snapshot.mediaLibrary || []}
              accept="image"
              currentUrl={info.portraitImage}
              onSelect={(url) => updateInfo({ portraitImage: url })}
              onUpload={async (file) => {
                const asset = await onUploadFile(file, 'profile');
                updateInfo({ portraitImage: asset.url });
              }}
            />

            <div>
              <label className={labelCls}>Frame Shape</label>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateInfo({
                      portraitShape: 'circle',
                      portraitAspect: '1/1',
                      portraitRadius: 9999,
                    })
                  }
                  className={`px-2 sm:px-2.5 py-2 rounded-xl border text-[10px] sm:text-[11px] font-mono font-bold cursor-pointer transition-all ${
                    isCircle
                      ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:border-[#FF6A00]'
                  }`}
                >
                  360° Circle
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateInfo({
                      portraitShape: 'rounded',
                      portraitAspect: info.portraitAspect === '1/1' ? '4/3.5' : info.portraitAspect || '4/3.5',
                      portraitRadius: radius >= 999 ? 20 : radius,
                    })
                  }
                  className={`px-2 sm:px-2.5 py-2 rounded-xl border text-[10px] sm:text-[11px] font-mono font-bold cursor-pointer transition-all ${
                    !isCircle && shape === 'rounded'
                      ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:border-[#FF6A00]'
                  }`}
                >
                  Rounded
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateInfo({
                      portraitShape: 'square',
                      portraitRadius: 0,
                    })
                  }
                  className={`px-2 sm:px-2.5 py-2 rounded-xl border text-[10px] sm:text-[11px] font-mono font-bold cursor-pointer transition-all ${
                    !isCircle && shape === 'square'
                      ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:border-[#FF6A00]'
                  }`}
                >
                  Sharp Box
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className={labelCls}>Aspect Ratio</label>
                <select
                  value={isCircle ? '1/1' : aspect}
                  disabled={isCircle}
                  onChange={(e) => updateInfo({ portraitAspect: e.target.value })}
                  className={`${inputCls} disabled:opacity-60`}
                >
                  <option value="1/1">1 / 1 Square</option>
                  <option value="4/3.5">4 / 3.5</option>
                  <option value="3/4">3 / 4 Portrait</option>
                  <option value="4/3">4 / 3 Landscape</option>
                  <option value="16/10">16 / 10 Wide</option>
                  <option value="custom">Custom Height</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Fit Mode</label>
                <select
                  value={fit}
                  onChange={(e) => updateInfo({ portraitFit: e.target.value })}
                  className={inputCls}
                >
                  <option value="cover">Fill (Cover)</option>
                  <option value="contain">Fit Full (Contain)</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Zoom ({zoom.toFixed(2)}x)</label>
                <input
                  type="range"
                  min={0.6}
                  max={2}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => updateInfo({ portraitZoom: Number(e.target.value) })}
                  className="w-full accent-[#FF6A00]"
                />
              </div>
              <div>
                <label className={labelCls}>
                  Border Radius ({isCircle ? '360°' : `${radius}px`})
                </label>
                <input
                  type="range"
                  min={0}
                  max={240}
                  step={4}
                  value={isCircle ? 240 : Math.min(240, radius)}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 240) {
                      updateInfo({ portraitShape: 'circle', portraitAspect: '1/1', portraitRadius: 9999 });
                    } else {
                      updateInfo({ portraitShape: val === 0 ? 'square' : 'rounded', portraitRadius: val });
                    }
                  }}
                  className="w-full accent-[#FF6A00]"
                />
              </div>
              <div>
                <label className={labelCls}>Frame Width ({width}px)</label>
                <input
                  type="range"
                  min={260}
                  max={560}
                  step={10}
                  value={width}
                  onChange={(e) => updateInfo({ portraitWidth: Number(e.target.value) })}
                  className="w-full accent-[#FF6A00]"
                />
              </div>
              <div>
                <label className={labelCls}>Custom Height ({customHeight}px)</label>
                <input
                  type="range"
                  min={240}
                  max={560}
                  step={10}
                  value={customHeight}
                  onChange={(e) => updateInfo({ portraitCustomHeight: Number(e.target.value) })}
                  className="w-full accent-[#FF6A00]"
                />
              </div>
            </div>

            {onPublishLive && (
              <div className="pt-2 border-t border-zinc-100 space-y-2">
                <button
                  type="button"
                  onClick={onPublishLive}
                  disabled={isPublishing}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FF6A00] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50 transition-colors"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>
                    {isPublishing
                      ? 'Publishing Live...'
                      : hasDraftChanges
                        ? 'Save & Publish Profile Live (For All Visitors)'
                        : 'Profile Synced Live — Publish Updates'}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Hero Copy, CTAs, Background, Metrics */}
          <div className={`${cardCls} xl:col-span-7 space-y-4`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Greeting Text</label>
                <input value={info.heroGreeting || ''} onChange={(e) => updateInfo({ heroGreeting: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Hero Name Heading</label>
                <input value={info.heroName || ''} onChange={(e) => updateInfo({ heroName: e.target.value, name: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Professional Designation</label>
                <input value={info.heroRole || ''} onChange={(e) => updateInfo({ heroRole: e.target.value, role: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Status Badge</label>
                <input value={info.heroStatusBadge || ''} onChange={(e) => updateInfo({ heroStatusBadge: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Availability Label</label>
                <input value={info.availability || ''} onChange={(e) => updateInfo({ availability: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Hero Layout</label>
                <select
                  value={info.heroLayout || 'split'}
                  onChange={(e) => updateInfo({ heroLayout: e.target.value })}
                  className={inputCls}
                >
                  <option value="split">Split (Text Left + Portrait Right)</option>
                  <option value="centered">Centered Stack</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelCls}>Introduction Bio</label>
              <textarea
                rows={3}
                value={info.heroBio || ''}
                onChange={(e) => updateInfo({ heroBio: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Primary CTA Text</label>
                <input
                  value={info.heroCtaPrimaryText || 'EXPLORE MY WORK'}
                  onChange={(e) => updateInfo({ heroCtaPrimaryText: e.target.value })}
                  className={inputCls}
                />
                <label className={`${labelCls} mt-2`}>Primary CTA Link</label>
                <input
                  value={info.heroCtaPrimaryLink || '#projects'}
                  onChange={(e) => updateInfo({ heroCtaPrimaryLink: e.target.value })}
                  placeholder="#projects or https://..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Secondary CTA Text</label>
                <input
                  value={info.heroCtaSecondaryText || 'VIEW RESUME'}
                  onChange={(e) => updateInfo({ heroCtaSecondaryText: e.target.value })}
                  className={inputCls}
                />
                <label className={`${labelCls} mt-2`}>Secondary CTA Link</label>
                <input
                  value={info.heroCtaSecondaryLink || info.resumeUrl || '/resume.pdf'}
                  onChange={(e) => updateInfo({ heroCtaSecondaryLink: e.target.value })}
                  placeholder="/resume.pdf or https://..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Tertiary Button Text</label>
                <input
                  value={info.heroCtaTertiaryText || 'CONTACT ME'}
                  onChange={(e) => updateInfo({ heroCtaTertiaryText: e.target.value })}
                  className={inputCls}
                />
                <label className={`${labelCls} mt-2`}>Tertiary Button Link</label>
                <input
                  value={info.heroCtaTertiaryLink || '#contact'}
                  onChange={(e) => updateInfo({ heroCtaTertiaryLink: e.target.value })}
                  placeholder="#contact or https://..."
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Hero Background Image (Optional)</label>
              <input
                value={info.heroBackgroundImage || ''}
                onChange={(e) => updateInfo({ heroBackgroundImage: e.target.value })}
                placeholder="Leave blank for clean cyber grid background"
                className={`${inputCls} mb-2`}
              />
              <InlineMediaPicker
                mediaLibrary={snapshot.mediaLibrary || []}
                accept="image"
                currentUrl={info.heroBackgroundImage}
                onSelect={(url) => updateInfo({ heroBackgroundImage: url })}
                onUpload={async (file) => {
                  const asset = await onUploadFile(file, 'backgrounds');
                  updateInfo({ heroBackgroundImage: asset.url });
                }}
              />
            </div>

            <div className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className={`${labelCls} mb-0`}>Resume / CV PDF File</label>
                {(info.resumeUrl || '/resume.pdf') && (
                  <a
                    href={resolveAssetUrl(info.resumeUrl || '/resume.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleDocumentLinkClick(e, info.resumeUrl || '/resume.pdf')}
                    className="text-[11px] font-mono font-bold text-[#FF6A00] hover:underline"
                  >
                    Open Current Resume ↗
                  </a>
                )}
              </div>
              <input
                value={info.resumeUrl || '/resume.pdf'}
                onChange={(e) => {
                  const val = e.target.value;
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: val,
                    ...(syncSecondary ? { heroCtaSecondaryLink: val } : {}),
                  });
                }}
                placeholder="/resume.pdf or uploaded PDF URL"
                className={inputCls}
              />
              <InlineMediaPicker
                mediaLibrary={snapshot.mediaLibrary || []}
                accept="pdf"
                currentUrl={info.resumeUrl}
                onSelect={(url) => {
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: url,
                    ...(syncSecondary ? { heroCtaSecondaryLink: url } : {}),
                  });
                }}
                onUpload={async (file) => {
                  const asset = await onUploadFile(file, 'general');
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: asset.url,
                    ...(syncSecondary ? { heroCtaSecondaryLink: asset.url } : {}),
                  });
                }}
              />
            </div>

            <div className="pt-2 border-t border-zinc-100 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className={`${labelCls} mb-0`}>Hero Highlight Metrics</label>
                <button
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      heroMetrics: [
                        ...(prev.heroMetrics || []),
                        { id: `hm-${Date.now().toString(36)}`, value: '100%', label: 'Commitment', iconName: 'Sparkles' },
                      ],
                    }))
                  }
                  className="text-[11px] font-mono font-bold text-[#FF6A00] hover:underline cursor-pointer"
                >
                  + Add Metric
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {heroMetrics.map((m, idx) => (
                  <div key={`${m.id}-${idx}`} className="p-2.5 rounded-xl border border-zinc-200 bg-zinc-50 flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <input
                      value={m.value}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          heroMetrics: (prev.heroMetrics || []).map((x, i) =>
                            i === idx ? { ...x, value: e.target.value } : x
                          ),
                        }))
                      }
                      className={`${inputCls} w-20 shrink-0 font-bold`}
                      placeholder="Value"
                    />
                    <input
                      value={m.label}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          heroMetrics: (prev.heroMetrics || []).map((x, i) =>
                            i === idx ? { ...x, label: e.target.value } : x
                          ),
                        }))
                      }
                      className={`${inputCls} flex-1 min-w-0`}
                      placeholder="Label"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          heroMetrics: (prev.heroMetrics || []).filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'about') {
    const about = snapshot.about;
    const updateAbout = (patch: Partial<typeof about>) => {
      onChange((prev) => ({ ...prev, about: { ...prev.about, ...patch } }));
    };

    return (
      <div className="space-y-5">
        <AdminSectionHeader
          title="About Me Section Editor"
          subtitle="Edit About headings, narrative paragraphs, action button labels, resume link, and statistics."
          action={
            <button
              type="button"
              onClick={() => onResetSection('about')}
              className="px-3 py-2 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-zinc-700 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset About
            </button>
          }
        />

        <div className={`${cardCls} space-y-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Section Heading</label>
              <input value={about.heading} onChange={(e) => updateAbout({ heading: e.target.value })} className={inputCls} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className={`${labelCls} mb-0`}>Resume / CV PDF URL</label>
                {(info.resumeUrl || '/resume.pdf') && (
                  <a
                    href={resolveAssetUrl(info.resumeUrl || '/resume.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleDocumentLinkClick(e, info.resumeUrl || '/resume.pdf')}
                    className="text-[11px] font-mono font-bold text-[#FF6A00] hover:underline"
                  >
                    Preview PDF ↗
                  </a>
                )}
              </div>
              <input
                value={info.resumeUrl || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: val,
                    ...(syncSecondary ? { heroCtaSecondaryLink: val } : {}),
                  });
                }}
                placeholder="/resume.pdf or uploaded PDF"
                className={inputCls}
              />
              <InlineMediaPicker
                mediaLibrary={snapshot.mediaLibrary || []}
                accept="pdf"
                currentUrl={info.resumeUrl}
                onSelect={(url) => {
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: url,
                    ...(syncSecondary ? { heroCtaSecondaryLink: url } : {}),
                  });
                }}
                onUpload={async (file) => {
                  const asset = await onUploadFile(file, 'general');
                  const syncSecondary =
                    !info.heroCtaSecondaryLink ||
                    info.heroCtaSecondaryLink === '/resume.pdf' ||
                    info.heroCtaSecondaryLink === info.resumeUrl;
                  updateInfo({
                    resumeUrl: asset.url,
                    ...(syncSecondary ? { heroCtaSecondaryLink: asset.url } : {}),
                  });
                }}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className={`${labelCls} mb-0`}>About Paragraphs</label>
              <button
                type="button"
                onClick={() => updateAbout({ paragraphs: [...about.paragraphs, 'New paragraph describing your engineering background...'] })}
                className="text-xs font-mono font-bold text-[#FF6A00] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Paragraph
              </button>
            </div>
            {about.paragraphs.map((para, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <textarea
                  rows={3}
                  value={para}
                  onChange={(e) =>
                    updateAbout({
                      paragraphs: about.paragraphs.map((p, i) => (i === idx ? e.target.value : p)),
                    })
                  }
                  className={`${inputCls} flex-1 min-w-0`}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateAbout({ paragraphs: about.paragraphs.filter((_, i) => i !== idx) })
                  }
                  className="p-2 h-fit rounded-xl border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-zinc-100">
            <div>
              <label className={labelCls}>Primary CTA</label>
              <input value={about.primaryCtaText} onChange={(e) => updateAbout({ primaryCtaText: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Secondary CTA</label>
              <input value={about.secondaryCtaText} onChange={(e) => updateAbout({ secondaryCtaText: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Download CV Label</label>
              <input value={about.downloadCvText} onChange={(e) => updateAbout({ downloadCvText: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>View Resume Label</label>
              <input value={about.viewResumeText} onChange={(e) => updateAbout({ viewResumeText: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-zinc-100">
            <div className="flex items-center justify-between">
              <label className={`${labelCls} mb-0`}>Metric Counters</label>
              <button
                type="button"
                onClick={() =>
                  updateAbout({
                    metrics: [...about.metrics, { value: '10+', labelLine1: 'CUSTOM', labelLine2: 'METRIC' }],
                  })
                }
                className="text-xs font-mono font-bold text-[#FF6A00] hover:underline cursor-pointer"
              >
                + Add Counter
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {about.metrics.map((metric, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={metric.value}
                      onChange={(e) =>
                        updateAbout({
                          metrics: about.metrics.map((m, i) => (i === idx ? { ...m, value: e.target.value } : m)),
                        })
                      }
                      className={`${inputCls} font-bold`}
                      placeholder="Value (e.g. 5+)"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateAbout({ metrics: about.metrics.filter((_, i) => i !== idx) })
                      }
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    value={metric.labelLine1}
                    onChange={(e) =>
                      updateAbout({
                        metrics: about.metrics.map((m, i) => (i === idx ? { ...m, labelLine1: e.target.value } : m)),
                      })
                    }
                    className={inputCls}
                    placeholder="Line 1"
                  />
                  <input
                    value={metric.labelLine2}
                    onChange={(e) =>
                      updateAbout({
                        metrics: about.metrics.map((m, i) => (i === idx ? { ...m, labelLine2: e.target.value } : m)),
                      })
                    }
                    className={inputCls}
                    placeholder="Line 2"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'contact-nav') {
    const contact = snapshot.contact;
    const footer = snapshot.footer;
    const brand = snapshot.brand;

    const updateContact = (patch: Partial<typeof contact>) => {
      onChange((prev) => ({ ...prev, contact: { ...prev.contact, ...patch } }));
    };

    const updateFooter = (patch: Partial<typeof footer>) => {
      onChange((prev) => ({ ...prev, footer: { ...prev.footer, ...patch } }));
    };

    return (
      <div className="space-y-5">
        <AdminSectionHeader
          title="Contact, Socials, Navbar & Footer"
          subtitle="Manage contact info, social profiles, top navigation links, brand logo, and footer copyright & status labels."
          action={
            <button
              type="button"
              onClick={() => onResetSection('contact-nav')}
              className="px-3 py-2 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-zinc-700 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Contact/Nav
            </button>
          }
        />

        {/* Contact Details */}
        <div className={`${cardCls} space-y-4`}>
          <h3 className="text-sm font-bold text-zinc-900">Contact Details & Social Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className={labelCls}>Contact Card Heading</label>
              <input value={contact.heading} onChange={(e) => updateContact({ heading: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Form Heading</label>
              <input value={contact.formHeading} onChange={(e) => updateContact({ formHeading: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Status / Response Text</label>
              <input value={contact.responseTimeText} onChange={(e) => updateContact({ responseTimeText: e.target.value })} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Address</label>
              <input value={contact.address} onChange={(e) => updateContact({ address: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>PIN Code</label>
              <input value={contact.pinCode} onChange={(e) => updateContact({ pinCode: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Personal Email</label>
              <input value={contact.personalEmail} onChange={(e) => updateContact({ personalEmail: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Support Email</label>
              <input value={contact.supportEmail} onChange={(e) => updateContact({ supportEmail: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>WhatsApp URL</label>
              <input value={contact.whatsapp} onChange={(e) => updateContact({ whatsapp: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input value={contact.linkedin} onChange={(e) => updateContact({ linkedin: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input value={contact.github} onChange={(e) => updateContact({ github: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Instagram URL</label>
              <input value={contact.instagram} onChange={(e) => updateContact({ instagram: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-100 space-y-2">
            <div className="flex items-center justify-between">
              <label className={`${labelCls} mb-0`}>Phone Numbers</label>
              <button
                type="button"
                onClick={() =>
                  updateContact({
                    phones: [...contact.phones, { label: 'Call / WhatsApp', number: '+91 0000000000', raw: '+910000000000' }],
                  })
                }
                className="text-xs font-mono font-bold text-[#FF6A00] hover:underline cursor-pointer"
              >
                + Add Phone
              </button>
            </div>
            {contact.phones.map((phone, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                <input
                  value={phone.label}
                  onChange={(e) =>
                    updateContact({ phones: contact.phones.map((p, i) => (i === idx ? { ...p, label: e.target.value } : p)) })
                  }
                  placeholder="Label"
                  className={inputCls}
                />
                <input
                  value={phone.number}
                  onChange={(e) =>
                    updateContact({
                      phones: contact.phones.map((p, i) =>
                        i === idx ? { ...p, number: e.target.value, raw: e.target.value.replace(/\D/g, '') } : p
                      ),
                    })
                  }
                  placeholder="Display Number"
                  className={inputCls}
                />
                <input
                  value={phone.raw}
                  onChange={(e) =>
                    updateContact({ phones: contact.phones.map((p, i) => (i === idx ? { ...p, raw: e.target.value } : p)) })
                  }
                  placeholder="Digits (91...)"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => updateContact({ phones: contact.phones.filter((_, i) => i !== idx) })}
                  className="p-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 w-fit cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Brand & Navigation Links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`${cardCls} space-y-3`}>
            <h3 className="text-sm font-bold text-zinc-900">Brand & Navbar Items</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className={labelCls}>Brand Primary Word</label>
                <input
                  value={brand.titlePrimary}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, brand: { ...prev.brand, titlePrimary: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Brand Accent Word</label>
                <input
                  value={brand.titleAccent}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, brand: { ...prev.brand, titleAccent: e.target.value } }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Brand Logo Image URL</label>
              <input
                value={brand.logoUrl || ''}
                onChange={(e) =>
                  onChange((prev) => ({ ...prev, brand: { ...prev.brand, logoUrl: e.target.value } }))
                }
                placeholder="/favicon.png?v=2 or Cloudinary URL"
                className={`${inputCls} mb-2`}
              />
              <InlineMediaPicker
                mediaLibrary={snapshot.mediaLibrary || []}
                accept="image"
                currentUrl={brand.logoUrl}
                onSelect={(url) =>
                  onChange((prev) => ({ ...prev, brand: { ...prev.brand, logoUrl: url } }))
                }
                onUpload={async (file) => {
                  const asset = await onUploadFile(file, 'profile');
                  onChange((prev) => ({ ...prev, brand: { ...prev.brand, logoUrl: asset.url } }));
                }}
              />
            </div>
            <div className="space-y-2 pt-1">
              {snapshot.navigation.map((nav, idx) => (
                <div key={`${nav.id}-${idx}`} className="flex flex-wrap sm:flex-nowrap items-center gap-2 p-2 rounded-xl bg-zinc-50 border border-zinc-200">
                  <input
                    value={nav.label}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        navigation: prev.navigation.map((n, i) => (i === idx ? { ...n, label: e.target.value } : n)),
                      }))
                    }
                    className={`${inputCls} flex-1 min-w-[140px]`}
                  />
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          navigation: prev.navigation.map((n, i) =>
                            i === idx ? { ...n, visible: n.visible === false } : n
                          ),
                        }))
                      }
                      className={`p-2 rounded-lg border cursor-pointer ${
                        nav.visible !== false
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-zinc-200 text-zinc-600 border-zinc-300'
                      }`}
                    >
                      {nav.visible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          navigation: moveArrayItem(prev.navigation, idx, idx - 1),
                        }))
                      }
                      disabled={idx === 0}
                      className="p-2 rounded-lg border border-zinc-200 bg-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          navigation: moveArrayItem(prev.navigation, idx, idx + 1),
                        }))
                      }
                      disabled={idx === snapshot.navigation.length - 1}
                      className="p-2 rounded-lg border border-zinc-200 bg-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${cardCls} space-y-3`}>
            <h3 className="text-sm font-bold text-zinc-900">Footer Configuration</h3>
            <div>
              <label className={labelCls}>Role Subtitle</label>
              <input value={footer.roleSubtitle} onChange={(e) => updateFooter({ roleSubtitle: e.target.value })} className={inputCls} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className={labelCls}>Status Text</label>
                <input value={footer.statusText} onChange={(e) => updateFooter({ statusText: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Location Text</label>
                <input value={footer.locationText} onChange={(e) => updateFooter({ locationText: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Availability Notice</label>
              <input value={footer.availabilityText} onChange={(e) => updateFooter({ availabilityText: e.target.value })} className={inputCls} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className={labelCls}>Copyright Owner</label>
                <input value={footer.copyrightName} onChange={(e) => updateFooter({ copyrightName: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Architecture Tag</label>
                <input value={footer.architectureText} onChange={(e) => updateFooter({ architectureText: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={footer.showSoundToggle !== false}
                  onChange={(e) => updateFooter({ showSoundToggle: e.target.checked })}
                  className="accent-[#FF6A00]"
                />
                Show Audio FX Toggle
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={footer.showAdminLink !== false}
                  onChange={(e) => updateFooter({ showAdminLink: e.target.checked })}
                  className="accent-[#FF6A00]"
                />
                Show Admin Button in Footer
              </label>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Security & Password Management
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdStatus(null);
    if (pwdForm.newPassword.length < 6) {
      setPwdStatus({ type: 'err', msg: 'New password must be at least 6 characters.' });
      return;
    }
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      setPwdStatus({ type: 'err', msg: 'New passwords do not match.' });
      return;
    }
    setPwdBusy(true);
    try {
      const res = await fetch(apiUrl('/api/admin/password'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword: pwdForm.currentPassword,
          newPassword: pwdForm.newPassword,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPwdStatus({ type: 'err', msg: data.error || 'Could not update password.' });
      } else {
        setPwdStatus({ type: 'ok', msg: 'Admin password updated with scrypt hash on server.' });
        setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch {
      setPwdStatus({ type: 'err', msg: 'Backend server unavailable. Password changes require the Express server.' });
    } finally {
      setPwdBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Security & Authentication"
        subtitle="Admin sessions use HMAC-SHA256 cookies, salted scrypt password hashing, and protected backend APIs."
      />

      <div className={`${cardCls} max-w-lg space-y-4`}>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#FF6A00]" />
          <h3 className="text-sm font-bold text-zinc-900">Change Admin Password</h3>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-3">
          <div>
            <label className={labelCls}>Current Password</label>
            <input
              type="password"
              required
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwdForm.newPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, newPassword: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Confirm New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwdForm.confirmPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, confirmPassword: e.target.value }))}
              className={inputCls}
            />
          </div>

          {pwdStatus && (
            <div
              className={`px-3 py-2 rounded-xl text-xs font-mono flex items-center gap-2 ${
                pwdStatus.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {pwdStatus.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{pwdStatus.msg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={pwdBusy}
            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs font-mono font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
          >
            {pwdBusy ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};
