import React from 'react';
import {
  FolderKanban,
  Award,
  Wrench,
  Briefcase,
  Eye,
  EyeOff,
  Sparkles,
  Image as ImageIcon,
  Layers,
  GraduationCap,
  Palette,
  UploadCloud,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { PortfolioSnapshot } from '../../types';
import { AdminSectionHeader, AdminTabId, cardCls } from './adminShared';

interface AdminOverviewProps {
  snapshot: PortfolioSnapshot;
  hasDraftChanges: boolean;
  publishedAt?: string;
  onNavigateTab: (tab: AdminTabId) => void;
  onPublishLive: () => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  snapshot,
  hasDraftChanges,
  publishedAt,
  onNavigateTab,
  onPublishLive,
}) => {
  const publishedProjects = snapshot.projects.filter((p) => p.visible !== false).length;
  const draftProjects = snapshot.projects.length - publishedProjects;
  const featuredProjects = snapshot.projects.filter((p) => p.featured).length;
  const visibleCerts = snapshot.certificates.filter((c) => c.visible !== false).length;
  const visibleSkills = snapshot.cmsSkills.filter((s) => s.visible !== false).length;
  const visibleServices = snapshot.services.filter((s) => s.visible !== false).length;
  const visibleExperience = snapshot.experience.filter((e) => e.visible !== false).length;
  const visibleEducation = snapshot.education.filter((e) => e.visible !== false).length;

  const stats = [
    {
      label: 'Total Projects',
      value: snapshot.projects.length,
      meta: `${publishedProjects} Live • ${draftProjects} Draft • ${featuredProjects} Featured`,
      icon: FolderKanban,
      tab: 'projects' as AdminTabId,
    },
    {
      label: 'Certificates',
      value: snapshot.certificates.length,
      meta: `${visibleCerts} Visible on site`,
      icon: Award,
      tab: 'certificates' as AdminTabId,
    },
    {
      label: 'Skills & Services',
      value: snapshot.cmsSkills.length + snapshot.services.length,
      meta: `${visibleSkills} Skills • ${visibleServices} Services`,
      icon: Wrench,
      tab: 'skills-services' as AdminTabId,
    },
    {
      label: 'Experience & Edu',
      value: snapshot.experience.length + snapshot.education.length,
      meta: `${visibleExperience} Roles • ${visibleEducation} Degrees`,
      icon: Briefcase,
      tab: 'experience-education' as AdminTabId,
    },
  ];

  const quickActions: { label: string; desc: string; tab: AdminTabId; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Add / Edit Projects', desc: 'Thumbnails, features & draft status', tab: 'projects', icon: FolderKanban },
    { label: 'Manage Certificates', desc: 'Upload images, PDFs & credential links', tab: 'certificates', icon: Award },
    { label: 'Hero & Portrait', desc: 'Tune crop, intro text & CTA buttons', tab: 'hero', icon: Sparkles },
    { label: 'UI Theme & Layout', desc: 'Colors, fonts, dark mode & section order', tab: 'theme', icon: Palette },
    { label: 'Media Library', desc: 'Upload images & PDFs across sections', tab: 'media', icon: ImageIcon },
    { label: 'Education & Roles', desc: 'Update internships & academic timeline', tab: 'experience-education', icon: GraduationCap },
  ];

  const sectionStatusEntries = snapshot.uiSettings.sectionOrder.map((key) => ({
    key,
    visible: snapshot.uiSettings.sectionVisibility[key] !== false,
  }));

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="CMS Dashboard Overview"
        subtitle="Real-time summary of published content, draft edits, media assets, and section status."
        action={
          hasDraftChanges ? (
            <button
              type="button"
              onClick={onPublishLive}
              className="px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              Publish Pending Draft
            </button>
          ) : undefined
        }
      />

      {/* Publication Banner */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          hasDraftChanges
            ? 'bg-amber-50 border-amber-200 text-amber-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        <div className="flex items-start gap-3">
          {hasDraftChanges ? (
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="text-xs sm:text-sm font-bold">
              {hasDraftChanges
                ? 'Unpublished draft changes in editor'
                : 'Public portfolio is in sync with latest CMS snapshot'}
            </div>
            <div className="text-[11px] font-mono opacity-80 mt-0.5">
              Last updated: {snapshot.updatedAt ? new Date(snapshot.updatedAt).toLocaleString() : 'Default seed'}
              {publishedAt ? ` • Published: ${new Date(publishedAt).toLocaleString()}` : ''}
            </div>
          </div>
        </div>
        <div className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/80 border border-black/10 shrink-0">
          Media Assets: {(snapshot.mediaLibrary || []).length}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigateTab(stat.tab)}
              className={`${cardCls} text-left hover:border-[#FF6A00] transition-all cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500">
                  {stat.label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6A00] flex items-center justify-center group-hover:bg-[#FF6A00] group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-zinc-900 font-sans-modern">
                {stat.value}
              </div>
              <div className="text-[11px] font-mono text-zinc-500 mt-1">{stat.meta}</div>
            </button>
          );
        })}
      </div>

      {/* Quick Actions & Website Content Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className={`${cardCls} lg:col-span-7 space-y-3`}>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#FF6A00]" />
            <h3 className="text-sm font-bold text-zinc-900">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => onNavigateTab(act.tab)}
                  className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:border-[#FF6A00] text-left transition-all cursor-pointer flex items-start gap-2.5"
                >
                  <Icon className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-zinc-900 truncate">{act.label}</div>
                    <div className="text-[11px] text-zinc-500 truncate">{act.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`${cardCls} lg:col-span-5 space-y-3`}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-900">Section Visibility & Order</h3>
            <button
              type="button"
              onClick={() => onNavigateTab('theme')}
              className="text-[11px] font-mono text-[#FF6A00] hover:underline cursor-pointer font-bold"
            >
              Configure →
            </button>
          </div>
          <div className="space-y-1.5">
            {sectionStatusEntries.map((item, idx) => (
              <div
                key={item.key}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-zinc-400">0{idx + 1}</span>
                  <span className="font-semibold capitalize text-zinc-800">{item.key}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    item.visible
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-zinc-200 text-zinc-600'
                  }`}
                >
                  {item.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  {item.visible ? 'Visible' : 'Hidden'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
