import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Wrench, Layers } from 'lucide-react';
import { CmsSkillItem, ServiceItem } from '../../types';
import {
  AdminSectionHeader,
  CmsEditorProps,
  cardCls,
  inputCls,
  labelCls,
  moveArrayItem,
} from './adminShared';

const SKILL_ICON_OPTIONS = [
  'Html5', 'Css3', 'JavaScript', 'TypeScript', 'React', 'NextJs', 'TailwindCss',
  'Redux', 'NodeJs', 'ExpressJs', 'MongoDb', 'Database', 'Code2', 'Git', 'GitHub',
  'Docker', 'Vercel', 'Postman', 'Terminal', 'Globe', 'Server', 'Cpu', 'Sparkles',
];

const SERVICE_ICON_OPTIONS = [
  'Layers', 'Layout', 'Server', 'Code2', 'Globe', 'Terminal', 'Workflow',
  'Database', 'Laptop', 'Sliders', 'AppWindow', 'CreditCard', 'Rocket',
  'Wrench', 'TrendingUp', 'Sparkles', 'Cpu',
];

export const AdminSkillsServicesManager: React.FC<CmsEditorProps> = ({ snapshot, onChange }) => {
  const [subTab, setSubTab] = useState<'skills' | 'services'>('skills');

  const addSkill = () => {
    const newSkill: CmsSkillItem = {
      id: `skill-${Date.now().toString(36)}`,
      name: 'New Technology',
      category: 'FULL_STACK',
      iconName: 'Code2',
      color: '#FF6A00',
      visible: true,
    };
    onChange((prev) => ({ ...prev, cmsSkills: [...prev.cmsSkills, newSkill] }));
  };

  const updateSkill = (idx: number, patch: Partial<CmsSkillItem>) => {
    onChange((prev) => ({
      ...prev,
      cmsSkills: prev.cmsSkills.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addService = () => {
    const num = String(snapshot.services.length + 1).padStart(2, '0');
    const newService: ServiceItem = {
      id: `srv-${Date.now().toString(36)}`,
      number: num,
      title: 'New Custom Service',
      description: 'Brief summary of deliverables and technical scope.',
      technologies: ['React', 'Node.js'],
      iconName: 'Layers',
      visible: true,
    };
    onChange((prev) => ({ ...prev, services: [...prev.services, newService] }));
  };

  const updateService = (idx: number, patch: Partial<ServiceItem>) => {
    onChange((prev) => ({
      ...prev,
      services: prev.services.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Skills & Services Manager"
        subtitle="Add, edit, reorder, categorize, or toggle visibility for skills and all Services page cards."
        action={
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-1">
              <button
                type="button"
                onClick={() => setSubTab('skills')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-bold cursor-pointer whitespace-nowrap ${
                  subTab === 'skills' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                Skills ({snapshot.cmsSkills.length})
              </button>
              <button
                type="button"
                onClick={() => setSubTab('services')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-bold cursor-pointer whitespace-nowrap ${
                  subTab === 'services' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                Services ({snapshot.services.length})
              </button>
            </div>
            <button
              type="button"
              onClick={subTab === 'skills' ? addSkill : addService}
              className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add {subTab === 'skills' ? 'Skill' : 'Service'}
            </button>
          </div>
        }
      />

      {subTab === 'skills' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {snapshot.cmsSkills.map((skill, idx) => (
            <div key={`${skill.id}-${idx}`} className={`${cardCls} space-y-3`}>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-100">
                <div className="flex items-center gap-2 min-w-0">
                  <Wrench className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span className="text-xs font-bold text-zinc-900 truncate">{skill.name}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateSkill(idx, { visible: skill.visible === false })}
                    className={`p-1.5 rounded-lg border cursor-pointer ${
                      skill.visible !== false
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                    }`}
                    title={skill.visible !== false ? 'Visible' : 'Hidden'}
                  >
                    {skill.visible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        cmsSkills: moveArrayItem(prev.cmsSkills, idx, idx - 1),
                      }))
                    }
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        cmsSkills: moveArrayItem(prev.cmsSkills, idx, idx + 1),
                      }))
                    }
                    disabled={idx === snapshot.cmsSkills.length - 1}
                    className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        cmsSkills: prev.cmsSkills.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelCls}>Skill Name</label>
                  <input
                    value={skill.name}
                    onChange={(e) => updateSkill(idx, { name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Category</label>
                  <select
                    value={skill.category}
                    onChange={(e) => updateSkill(idx, { category: e.target.value as CmsSkillItem['category'] })}
                    className={inputCls}
                  >
                    <option value="FULL_STACK">Full Stack Technologies</option>
                    <option value="TOOLS_DEPLOYMENT">Tools & Deployment</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Icon Key</label>
                  <select
                    value={skill.iconName}
                    onChange={(e) => updateSkill(idx, { iconName: e.target.value })}
                    className={inputCls}
                  >
                    {SKILL_ICON_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Accent Color</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={skill.color || '#FF6A00'}
                      onChange={(e) => updateSkill(idx, { color: e.target.value })}
                      className="h-9 w-10 rounded-lg border border-zinc-200 cursor-pointer bg-white p-0.5 shrink-0"
                    />
                    <input
                      value={skill.color || '#FF6A00'}
                      onChange={(e) => updateSkill(idx, { color: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3.5">
          {snapshot.services.map((service, idx) => (
            <div key={`${service.id}-${idx}`} className={`${cardCls} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-100">
                <div className="flex items-center gap-2 min-w-0">
                  <Layers className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span className="font-mono text-xs font-bold text-[#FF6A00] shrink-0">#{service.number}</span>
                  <span className="text-sm font-bold text-zinc-900 truncate">{service.title}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => updateService(idx, { visible: service.visible === false })}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                      service.visible !== false
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {service.visible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {service.visible !== false ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        services: moveArrayItem(prev.services, idx, idx - 1),
                      }))
                    }
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        services: moveArrayItem(prev.services, idx, idx + 1),
                      }))
                    }
                    disabled={idx === snapshot.services.length - 1}
                    className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        services: prev.services.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    value={service.title}
                    onChange={(e) => updateService(idx, { title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Icon</label>
                  <select
                    value={service.iconName}
                    onChange={(e) => updateService(idx, { iconName: e.target.value })}
                    className={inputCls}
                  >
                    {SERVICE_ICON_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Technologies (comma separated)</label>
                  <input
                    value={service.technologies.join(', ')}
                    onChange={(e) =>
                      updateService(idx, {
                        technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Description</label>
                <textarea
                  rows={2}
                  value={service.description}
                  onChange={(e) => updateService(idx, { description: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
