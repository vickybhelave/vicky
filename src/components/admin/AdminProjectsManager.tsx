import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Star, Eye, EyeOff, FolderKanban } from 'lucide-react';
import { MediaAsset, MediaCategory, Project } from '../../types';
import { resolveAssetUrl } from '../../utils/assetResolver';
import {
  AdminSectionHeader,
  CmsEditorProps,
  InlineMediaPicker,
  cardCls,
  inputCls,
  labelCls,
  moveArrayItem,
} from './adminShared';

interface AdminProjectsManagerProps extends CmsEditorProps {
  onUploadFile: (file: File, category: MediaCategory) => Promise<MediaAsset>;
}

const createEmptyProject = (index: number): Project => ({
  id: `proj-${Date.now().toString(36)}`,
  number: String(index + 1).padStart(2, '0'),
  title: `New Project ${index + 1}`,
  tagline: 'Modern full-stack web application',
  category: 'Full-Stack Web App',
  description: 'Short project summary shown in preview cards.',
  fullDescription: 'Detailed description of the project architecture, problem solved, and user experience.',
  architectureHighlights: ['Responsive UI Architecture', 'REST API Integration'],
  technologies: ['React', 'Node.js', 'Tailwind CSS'],
  status: 'PRODUCTION',
  role: 'Full-Stack Developer',
  image: '/src/assets/images/service_fullstack_webapp.jpg',
  images: [],
  liveUrl: '',
  githubUrl: '',
  featured: false,
  visible: true,
});

export const AdminProjectsManager: React.FC<AdminProjectsManagerProps> = ({
  snapshot,
  onChange,
  onUploadFile,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const projects = snapshot.projects;
  const safeIndex = Math.min(selectedIndex, Math.max(0, projects.length - 1));
  const current = projects[safeIndex];

  const updateProject = (idx: number, patch: Partial<Project>) => {
    onChange((prev) => ({
      ...prev,
      projects: prev.projects.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    }));
  };

  const addProject = () => {
    const nextIdx = projects.length;
    const item = createEmptyProject(nextIdx);
    item.status = 'PRODUCTION';
    onChange((prev) => ({
      ...prev,
      projects: [...prev.projects, item],
    }));
    setSelectedIndex(nextIdx);
  };

  const removeProject = (idx: number) => {
    onChange((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== idx),
    }));
    setSelectedIndex((prev) => Math.max(0, prev > idx ? prev - 1 : prev === idx ? 0 : prev));
  };

  const handleUploadThumbnail = async (file: File) => {
    const asset = await onUploadFile(file, 'projects');
    if (current) {
      updateProject(safeIndex, { image: asset.url });
    }
  };

  const handleUploadScreenshot = async (file: File) => {
    const asset = await onUploadFile(file, 'projects');
    if (current) {
      updateProject(safeIndex, {
        images: [...(current.images || []), asset.url],
      });
    }
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Projects Manager"
        subtitle="Add unlimited projects, upload thumbnails and screenshots, mark Featured, reorder, or toggle Published/Draft visibility."
        action={
          <button
            type="button"
            onClick={addProject}
            className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Project
          </button>
        }
      />

      {projects.length === 0 ? (
        <div className={`${cardCls} text-center py-10`}>
          <FolderKanban className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-zinc-700">No projects configured yet.</p>
          <button
            type="button"
            onClick={addProject}
            className="mt-3 px-4 py-2 rounded-xl bg-[#FF6A00] text-white text-xs font-mono font-bold cursor-pointer"
          >
            Create First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* Project List */}
          <div className={`${cardCls} xl:col-span-4 space-y-2 h-fit max-h-72 xl:max-h-none overflow-y-auto`}>
            <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">
              <span>All Projects ({projects.length})</span>
              <span className="xl:hidden text-[10px] text-[#FF6A00]">Tap to edit ↓</span>
            </div>
            {projects.map((proj, idx) => {
              const isSelected = idx === safeIndex;
              const isVisible = proj.visible !== false;
              return (
                <div
                  key={`${proj.id}-${idx}`}
                  onClick={() => setSelectedIndex(idx)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#FF6A00] bg-orange-50/50 shadow-xs'
                      : 'border-zinc-200 bg-zinc-50/70 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-zinc-900 truncate">{proj.title}</span>
                        {proj.featured && (
                          <Star className="w-3.5 h-3.5 text-[#FF6A00] fill-[#FF6A00] shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5 truncate">
                        {proj.category || proj.role} • {isVisible ? 'Published' : 'Draft'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => {
                          onChange((prev) => ({
                            ...prev,
                            projects: moveArrayItem(prev.projects, idx, idx - 1),
                          }));
                          setSelectedIndex(Math.max(0, idx - 1));
                        }}
                        disabled={idx === 0}
                        className="p-1 rounded hover:bg-zinc-200 disabled:opacity-30 cursor-pointer"
                        title="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onChange((prev) => ({
                            ...prev,
                            projects: moveArrayItem(prev.projects, idx, idx + 1),
                          }));
                          setSelectedIndex(Math.min(projects.length - 1, idx + 1));
                        }}
                        disabled={idx === projects.length - 1}
                        className="p-1 rounded hover:bg-zinc-200 disabled:opacity-30 cursor-pointer"
                        title="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeProject(idx)}
                        className="p-1 rounded text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Project Editor */}
          {current && (
            <div className={`${cardCls} xl:col-span-8 space-y-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
                <div className="text-sm font-bold text-zinc-900 min-w-0 break-words">
                  Editing: <span className="text-[#FF6A00]">{current.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateProject(safeIndex, { featured: !current.featured })}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                      current.featured
                        ? 'bg-orange-50 border-[#FF6A00] text-[#FF6A00]'
                        : 'bg-white border-zinc-200 text-zinc-600'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${current.featured ? 'fill-[#FF6A00]' : ''}`} />
                    {current.featured ? 'Featured' : 'Mark Featured'}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateProject(safeIndex, { visible: current.visible === false })}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                      current.visible !== false
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-zinc-100 border-zinc-300 text-zinc-700'
                    }`}
                  >
                    {current.visible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {current.visible !== false ? 'Published' : 'Draft'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Project Title</label>
                  <input
                    value={current.title}
                    onChange={(e) => updateProject(safeIndex, { title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Category</label>
                  <input
                    value={current.category || ''}
                    onChange={(e) => updateProject(safeIndex, { category: e.target.value })}
                    placeholder="e.g. SaaS, Full-Stack App"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Tagline</label>
                  <input
                    value={current.tagline}
                    onChange={(e) => updateProject(safeIndex, { tagline: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelCls}>Number</label>
                    <input
                      value={current.number}
                      onChange={(e) => updateProject(safeIndex, { number: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Role</label>
                    <input
                      value={current.role}
                      onChange={(e) => updateProject(safeIndex, { role: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={labelCls}>Short Description</label>
                <textarea
                  rows={2}
                  value={current.description}
                  onChange={(e) => updateProject(safeIndex, { description: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Full Description</label>
                <textarea
                  rows={3}
                  value={current.fullDescription}
                  onChange={(e) => updateProject(safeIndex, { fullDescription: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Tech Stack (comma separated)</label>
                  <input
                    value={current.technologies.join(', ')}
                    onChange={(e) =>
                      updateProject(safeIndex, {
                        technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Status</label>
                  <select
                    value={current.status}
                    onChange={(e) => updateProject(safeIndex, { status: e.target.value as Project['status'] })}
                    className={inputCls}
                  >
                    <option value="PRODUCTION">PRODUCTION</option>
                    <option value="DEPLOYED">DEPLOYED</option>
                    <option value="OPERATIONAL">OPERATIONAL</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls}>Key Features / Highlights (one per line)</label>
                <textarea
                  rows={4}
                  value={current.architectureHighlights.join('\n')}
                  onChange={(e) =>
                    updateProject(safeIndex, {
                      architectureHighlights: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Live Demo URL</label>
                  <input
                    value={current.liveUrl}
                    onChange={(e) => updateProject(safeIndex, { liveUrl: e.target.value })}
                    placeholder="https://..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>GitHub Repository URL</label>
                  <input
                    value={current.githubUrl || ''}
                    onChange={(e) => updateProject(safeIndex, { githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Thumbnail Image */}
              <div className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 space-y-2.5">
                <label className={labelCls}>Thumbnail Image URL</label>
                <input
                  value={current.image}
                  onChange={(e) => updateProject(safeIndex, { image: e.target.value })}
                  className={inputCls}
                />
                <InlineMediaPicker
                  mediaLibrary={snapshot.mediaLibrary || []}
                  accept="image"
                  currentUrl={current.image}
                  onSelect={(url) => updateProject(safeIndex, { image: url })}
                  onUpload={handleUploadThumbnail}
                />
              </div>

              {/* Screenshots Gallery */}
              <div className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className={`${labelCls} mb-0`}>Project Screenshots ({current.images?.length || 0})</label>
                  <InlineMediaPicker
                    mediaLibrary={snapshot.mediaLibrary || []}
                    accept="image"
                    onSelect={(url) =>
                      updateProject(safeIndex, {
                        images: [...(current.images || []), url],
                      })
                    }
                    onUpload={handleUploadScreenshot}
                  />
                </div>
                {(current.images || []).length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                    {(current.images || []).map((imgUrl, sIdx) => (
                      <div key={`${imgUrl}-${sIdx}`} className="relative group rounded-lg overflow-hidden border border-zinc-200 bg-white">
                        <img src={resolveAssetUrl(imgUrl)} alt={`Screenshot ${sIdx + 1}`} className="w-full h-16 object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(safeIndex, {
                              images: (current.images || []).filter((_, i) => i !== sIdx),
                            })
                          }
                          className="absolute top-1 right-1 p-1 rounded bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                          title="Remove screenshot"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
