import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Briefcase, GraduationCap } from 'lucide-react';
import { EducationItem, ExperienceItem, MediaAsset, MediaCategory } from '../../types';
import {
  AdminSectionHeader,
  CmsEditorProps,
  InlineMediaPicker,
  cardCls,
  inputCls,
  labelCls,
  moveArrayItem,
} from './adminShared';

interface AdminExperienceEducationManagerProps extends CmsEditorProps {
  onUploadFile: (file: File, category: MediaCategory) => Promise<MediaAsset>;
}

export const AdminExperienceEducationManager: React.FC<AdminExperienceEducationManagerProps> = ({
  snapshot,
  onChange,
  onUploadFile,
}) => {
  const [subTab, setSubTab] = useState<'experience' | 'education'>('experience');

  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now().toString(36)}`,
      company: 'New Company',
      logoUrl: '',
      position: 'Software Developer',
      workMode: 'Remote',
      location: 'Remote',
      period: '2026 – Present',
      status: 'CURRENT_ROLE',
      description: 'Key role summary and technical deliverables.',
      responsibilities: ['Built scalable user interfaces and backend APIs.'],
      projects: [],
      technologies: ['React', 'Node.js'],
      visible: true,
    };
    onChange((prev) => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const updateExperience = (idx: number, patch: Partial<ExperienceItem>) => {
    onChange((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const addEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now().toString(36)}`,
      degree: 'Degree / Certificate',
      field: 'Computer Science / Engineering',
      institution: 'Institution Name',
      period: '2025 – 2026',
      location: 'India',
      grade: '',
      highlights: ['Focused on software engineering fundamentals.'],
      skillsGained: ['JavaScript', 'React.js'],
      visible: true,
    };
    onChange((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (idx: number, patch: Partial<EducationItem>) => {
    onChange((prev) => ({
      ...prev,
      education: prev.education.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Experience & Education Manager"
        subtitle="Manage internships, work history, company logos, responsibilities, projects, and academic qualifications."
        action={
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-1">
              <button
                type="button"
                onClick={() => setSubTab('experience')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-bold cursor-pointer whitespace-nowrap ${
                  subTab === 'experience' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                Experience ({snapshot.experience.length})
              </button>
              <button
                type="button"
                onClick={() => setSubTab('education')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-bold cursor-pointer whitespace-nowrap ${
                  subTab === 'education' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                Education ({snapshot.education.length})
              </button>
            </div>
            <button
              type="button"
              onClick={subTab === 'experience' ? addExperience : addEducation}
              className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add {subTab === 'experience' ? 'Role' : 'Education'}
            </button>
          </div>
        }
      />

      {subTab === 'experience' ? (
        <div className="space-y-4">
          {snapshot.experience.map((exp, idx) => (
            <div key={`${exp.company}-${idx}`} className={`${cardCls} space-y-3.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
                <div className="flex items-center gap-2 min-w-0">
                  <Briefcase className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span className="text-sm font-bold text-zinc-900 break-words">{exp.position} — {exp.company}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateExperience(idx, { visible: exp.visible === false })}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                      exp.visible !== false
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {exp.visible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {exp.visible !== false ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        experience: moveArrayItem(prev.experience, idx, idx - 1),
                      }))
                    }
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-zinc-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        experience: moveArrayItem(prev.experience, idx, idx + 1),
                      }))
                    }
                    disabled={idx === snapshot.experience.length - 1}
                    className="p-1.5 rounded-lg border border-zinc-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        experience: prev.experience.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className={labelCls}>Company Name</label>
                  <input value={exp.company} onChange={(e) => updateExperience(idx, { company: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Job Designation</label>
                  <input value={exp.position} onChange={(e) => updateExperience(idx, { position: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Period (Dates)</label>
                  <input value={exp.period} onChange={(e) => updateExperience(idx, { period: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Work Mode / Location</label>
                  <input value={exp.location} onChange={(e) => updateExperience(idx, { location: e.target.value })} className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Role Description</label>
                <textarea
                  rows={2}
                  value={exp.description}
                  onChange={(e) => updateExperience(idx, { description: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Company Logo URL (Optional)</label>
                <input
                  value={exp.logoUrl || ''}
                  onChange={(e) => updateExperience(idx, { logoUrl: e.target.value })}
                  placeholder="https://... or /uploads/..."
                  className={`${inputCls} mb-2`}
                />
                <InlineMediaPicker
                  mediaLibrary={snapshot.mediaLibrary || []}
                  accept="image"
                  currentUrl={exp.logoUrl}
                  onSelect={(url) => updateExperience(idx, { logoUrl: url })}
                  onUpload={async (file) => {
                    const asset = await onUploadFile(file, 'general');
                    updateExperience(idx, { logoUrl: asset.url });
                  }}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Key Responsibilities (one per line)</label>
                  <textarea
                    rows={5}
                    value={exp.responsibilities.join('\n')}
                    onChange={(e) =>
                      updateExperience(idx, {
                        responsibilities: e.target.value.split('\n').map((r) => r.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <label className={labelCls}>Technologies Used (comma separated)</label>
                    <input
                      value={exp.technologies.join(', ')}
                      onChange={(e) =>
                        updateExperience(idx, {
                          technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Projects Managed (one per line: Name | URL)</label>
                    <textarea
                      rows={3}
                      value={(exp.projects || []).map((p) => `${p.name} | ${p.url}`).join('\n')}
                      onChange={(e) =>
                        updateExperience(idx, {
                          projects: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean)
                            .map((line) => {
                              const [name, url] = line.split('|').map((x) => x.trim());
                              return { name: name || 'Website', url: url || 'https://' };
                            }),
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {snapshot.education.map((edu, idx) => (
            <div key={`${edu.institution}-${idx}`} className={`${cardCls} space-y-3.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
                <div className="flex items-center gap-2 min-w-0">
                  <GraduationCap className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span className="text-sm font-bold text-zinc-900 break-words">{edu.degree} — {edu.institution}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateEducation(idx, { visible: edu.visible === false })}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                      edu.visible !== false
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {edu.visible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {edu.visible !== false ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        education: moveArrayItem(prev.education, idx, idx - 1),
                      }))
                    }
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-zinc-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        education: moveArrayItem(prev.education, idx, idx + 1),
                      }))
                    }
                    disabled={idx === snapshot.education.length - 1}
                    className="p-1.5 rounded-lg border border-zinc-200 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Degree / Certificate</label>
                  <input value={edu.degree} onChange={(e) => updateEducation(idx, { degree: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Course / Field of Study</label>
                  <input value={edu.field} onChange={(e) => updateEducation(idx, { field: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Institution / Board</label>
                  <input value={edu.institution} onChange={(e) => updateEducation(idx, { institution: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Period</label>
                  <input value={edu.period} onChange={(e) => updateEducation(idx, { period: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Location</label>
                  <input value={edu.location} onChange={(e) => updateEducation(idx, { location: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Grade / Percentage (Optional)</label>
                  <input value={edu.grade || ''} onChange={(e) => updateEducation(idx, { grade: e.target.value })} className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Course Details / Highlights (one per line)</label>
                  <textarea
                    rows={4}
                    value={edu.highlights.join('\n')}
                    onChange={(e) =>
                      updateEducation(idx, {
                        highlights: e.target.value.split('\n').map((h) => h.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Skills Gained (comma separated)</label>
                  <textarea
                    rows={4}
                    value={edu.skillsGained.join(', ')}
                    onChange={(e) =>
                      updateEducation(idx, {
                        skillsGained: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
