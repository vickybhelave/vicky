import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Award, FileText } from 'lucide-react';
import { CertificateItem, MediaAsset, MediaCategory } from '../../types';
import {
  AdminSectionHeader,
  CmsEditorProps,
  InlineMediaPicker,
  cardCls,
  inputCls,
  labelCls,
  moveArrayItem,
} from './adminShared';

interface AdminCertificatesManagerProps extends CmsEditorProps {
  onUploadFile: (file: File, category: MediaCategory) => Promise<MediaAsset>;
}

const createEmptyCertificate = (index: number): CertificateItem => ({
  id: `cert-${Date.now().toString(36)}`,
  title: `New Certificate ${index + 1}`,
  issuer: 'Issuing Organization',
  issueDate: '2026',
  credentialId: '',
  verifyUrl: 'https://',
  badgeCode: `CERT_${String(index + 1).padStart(2, '0')}`,
  description: 'Verified credential earned for practical engineering proficiency.',
  pdfUrl: '',
  skills: ['Web Development'],
  image: '/src/assets/images/certificate_foundations_html_css_js.jpg',
  visible: true,
});

export const AdminCertificatesManager: React.FC<AdminCertificatesManagerProps> = ({
  snapshot,
  onChange,
  onUploadFile,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const certs = snapshot.certificates;
  const safeIndex = Math.min(selectedIndex, Math.max(0, certs.length - 1));
  const current = certs[safeIndex];

  const updateCert = (idx: number, patch: Partial<CertificateItem>) => {
    onChange((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    }));
  };

  const addCert = () => {
    const nextIdx = certs.length;
    onChange((prev) => ({
      ...prev,
      certificates: [...prev.certificates, createEmptyCertificate(nextIdx)],
    }));
    setSelectedIndex(nextIdx);
  };

  const removeCert = (idx: number) => {
    onChange((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((_, i) => i !== idx),
    }));
    setSelectedIndex((prev) => Math.max(0, prev > idx ? prev - 1 : prev === idx ? 0 : prev));
  };

  const handleUploadImage = async (file: File) => {
    const asset = await onUploadFile(file, 'certificates');
    if (current) updateCert(safeIndex, { image: asset.url });
  };

  const handleUploadPdf = async (file: File) => {
    const asset = await onUploadFile(file, 'certificates');
    if (current) updateCert(safeIndex, { pdfUrl: asset.url });
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Certificates Manager"
        subtitle="Manage certificate cards, credential IDs, verification links, preview images, PDF files, and visibility."
        action={
          <button
            type="button"
            onClick={addCert}
            className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Certificate
          </button>
        }
      />

      {certs.length === 0 ? (
        <div className={`${cardCls} text-center py-10`}>
          <Award className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-zinc-700">No certificates configured yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className={`${cardCls} xl:col-span-4 space-y-2 h-fit max-h-72 xl:max-h-none overflow-y-auto`}>
            <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">
              <span>All Certificates ({certs.length})</span>
              <span className="xl:hidden text-[10px] text-[#FF6A00]">Tap to edit ↓</span>
            </div>
            {certs.map((cert, idx) => (
              <div
                key={`${cert.id}-${idx}`}
                onClick={() => setSelectedIndex(idx)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'border-[#FF6A00] bg-orange-50/50 shadow-xs'
                    : 'border-zinc-200 bg-zinc-50/70 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-zinc-900 truncate">{cert.title}</div>
                    <div className="text-[10px] font-mono text-zinc-500 truncate mt-0.5">
                      {cert.issuer} • {cert.visible !== false ? 'Visible' : 'Hidden'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({
                          ...prev,
                          certificates: moveArrayItem(prev.certificates, idx, idx - 1),
                        }));
                        setSelectedIndex(Math.max(0, idx - 1));
                      }}
                      disabled={idx === 0}
                      className="p-1 rounded hover:bg-zinc-200 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({
                          ...prev,
                          certificates: moveArrayItem(prev.certificates, idx, idx + 1),
                        }));
                        setSelectedIndex(Math.min(certs.length - 1, idx + 1));
                      }}
                      disabled={idx === certs.length - 1}
                      className="p-1 rounded hover:bg-zinc-200 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCert(idx)}
                      className="p-1 rounded text-red-500 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {current && (
            <div className={`${cardCls} xl:col-span-8 space-y-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
                <div className="text-sm font-bold text-zinc-900 min-w-0 break-words">
                  Editing: <span className="text-[#FF6A00]">{current.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => updateCert(safeIndex, { visible: current.visible === false })}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 border cursor-pointer ${
                    current.visible !== false
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-zinc-100 border-zinc-300 text-zinc-700'
                  }`}
                >
                  {current.visible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {current.visible !== false ? 'Visible' : 'Hidden'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Certificate Title</label>
                  <input
                    value={current.title}
                    onChange={(e) => updateCert(safeIndex, { title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Issuing Organization</label>
                  <input
                    value={current.issuer}
                    onChange={(e) => updateCert(safeIndex, { issuer: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Issue Date</label>
                  <input
                    value={current.issueDate}
                    onChange={(e) => updateCert(safeIndex, { issueDate: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Credential ID</label>
                  <input
                    value={current.credentialId}
                    onChange={(e) => updateCert(safeIndex, { credentialId: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Verification URL</label>
                  <input
                    value={current.verifyUrl}
                    onChange={(e) => updateCert(safeIndex, { verifyUrl: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Skills Tags (comma separated)</label>
                  <input
                    value={current.skills.join(', ')}
                    onChange={(e) =>
                      updateCert(safeIndex, {
                        skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Certificate Image */}
              <div className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 space-y-2.5">
                <label className={labelCls}>Certificate Preview Image</label>
                <input
                  value={current.image || ''}
                  onChange={(e) => updateCert(safeIndex, { image: e.target.value })}
                  className={inputCls}
                />
                <InlineMediaPicker
                  mediaLibrary={snapshot.mediaLibrary || []}
                  accept="image"
                  currentUrl={current.image}
                  onSelect={(url) => updateCert(safeIndex, { image: url })}
                  onUpload={handleUploadImage}
                />
              </div>

              {/* Certificate PDF */}
              <div className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className={`${labelCls} mb-0 flex items-center gap-1.5`}>
                    <FileText className="w-3.5 h-3.5 text-red-500" />
                    Certificate PDF File (Optional)
                  </label>
                  {current.pdfUrl && (
                    <button
                      type="button"
                      onClick={() => updateCert(safeIndex, { pdfUrl: '' })}
                      className="text-[11px] font-mono text-red-600 hover:underline cursor-pointer"
                    >
                      Clear PDF
                    </button>
                  )}
                </div>
                <input
                  value={current.pdfUrl || ''}
                  onChange={(e) => updateCert(safeIndex, { pdfUrl: e.target.value })}
                  placeholder="/uploads/... or PDF URL"
                  className={inputCls}
                />
                <InlineMediaPicker
                  mediaLibrary={snapshot.mediaLibrary || []}
                  accept="pdf"
                  currentUrl={current.pdfUrl}
                  onSelect={(url) => updateCert(safeIndex, { pdfUrl: url })}
                  onUpload={handleUploadPdf}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
