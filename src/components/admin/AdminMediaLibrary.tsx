import React, { useState } from 'react';
import { Upload, Trash2, Copy, Check, FileText, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { MediaAsset, MediaCategory } from '../../types';
import { resolveAssetUrl, handleDocumentLinkClick } from '../../utils/assetResolver';
import { AdminSectionHeader, CmsEditorProps, cardCls, inputCls, labelCls } from './adminShared';

interface AdminMediaLibraryProps extends CmsEditorProps {
  onUploadFile: (file: File, category: MediaCategory) => Promise<MediaAsset>;
  onDeleteAsset: (assetId: string) => Promise<void>;
}

const CATEGORIES: { value: MediaCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Assets' },
  { value: 'profile', label: 'Profile / Hero' },
  { value: 'projects', label: 'Projects' },
  { value: 'certificates', label: 'Certificates' },
  { value: 'backgrounds', label: 'Backgrounds' },
  { value: 'general', label: 'General & PDFs' },
];

export const AdminMediaLibrary: React.FC<AdminMediaLibraryProps> = ({
  snapshot,
  onUploadFile,
  onDeleteAsset,
}) => {
  const [activeCategory, setActiveCategory] = useState<MediaCategory | 'all'>('all');
  const [uploadCategory, setUploadCategory] = useState<MediaCategory>('general');
  const [search, setSearch] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filteredAssets = (snapshot.mediaLibrary || []).filter((asset) => {
    const matchesCat = activeCategory === 'all' || asset.category === activeCategory;
    const matchesSearch =
      !search.trim() ||
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.category.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setIsUploading(true);
    try {
      for (const file of Array.from(files)) {
        await onUploadFile(file, uploadCategory);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopy = async (asset: MediaAsset) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard failures on non-HTTPS previews.
    }
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Centralized Media Library"
        subtitle="Upload images or PDF documents, categorize them, preview assets, copy URLs, and clean up unused media."
      />

      {/* Upload Box */}
      <div className={`${cardCls} space-y-4`}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className={labelCls}>Upload Category</label>
            <select
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value as MediaCategory)}
              className={inputCls}
            >
              {CATEGORIES.filter((c) => c.value !== 'all').map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="w-full px-4 py-3 rounded-xl border-2 border-dashed border-zinc-300 hover:border-[#FF6A00] bg-zinc-50 hover:bg-orange-50/40 flex items-center justify-center gap-2 text-xs font-mono font-bold text-zinc-700 text-center cursor-pointer transition-all">
              <Upload className="w-4 h-4 text-[#FF6A00] shrink-0" />
              <span>{isUploading ? 'Uploading assets...' : 'Click to Upload Images (PNG/JPG/WEBP) or PDF Files'}</span>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,application/pdf"
                className="hidden"
                disabled={isUploading}
                onChange={(e) => {
                  handleFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </div>

        {error && (
          <div className="text-xs font-mono text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {error}
          </div>
        )}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-zinc-900 text-white'
                  : 'bg-white border border-zinc-200 text-zinc-600 hover:border-[#FF6A00]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media..."
          className={`${inputCls} sm:w-56`}
        />
      </div>

      {/* Assets Grid */}
      {filteredAssets.length === 0 ? (
        <div className={`${cardCls} text-center py-10`}>
          <ImageIcon className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-zinc-700">No media files found</p>
          <p className="text-xs text-zinc-500 mt-1">
            Upload images or PDFs above and reuse them in Projects, Certificates, Hero, or Experience.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredAssets.map((asset) => {
            const isImage = asset.mimeType.startsWith('image/');
            return (
              <div key={asset.id} className={`${cardCls} flex flex-col justify-between gap-3`}>
                <div>
                  <div className="h-36 rounded-xl bg-zinc-100 border border-zinc-200 overflow-hidden flex items-center justify-center mb-2.5">
                    {isImage ? (
                      <img src={resolveAssetUrl(asset.url)} alt={asset.name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-red-600">
                        <FileText className="w-9 h-9" />
                        <span className="text-[11px] font-mono font-bold">PDF DOCUMENT</span>
                      </div>
                    )}
                  </div>
                  <div className="text-xs font-bold text-zinc-900 truncate" title={asset.name}>
                    {asset.name}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mt-1">
                    <div className="flex items-center gap-1">
                      <span className="uppercase px-1.5 py-0.5 rounded bg-zinc-100">{asset.category}</span>
                      <span
                        className={`uppercase px-1.5 py-0.5 rounded ${
                          asset.storageProvider === 'cloudinary'
                            ? 'bg-sky-50 text-sky-700 border border-sky-200'
                            : asset.storageProvider === 'mongodb'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {asset.storageProvider === 'cloudinary'
                          ? 'Cloudinary'
                          : asset.storageProvider === 'mongodb'
                            ? 'MongoDB'
                            : 'Local'}
                      </span>
                    </div>
                    <span>{asset.size ? `${Math.max(1, Math.round(asset.size / 1024))} KB` : 'asset'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pt-2 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => handleCopy(asset)}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-[11px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    {copiedId === asset.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    {copiedId === asset.id ? 'Copied' : 'Copy URL'}
                  </button>
                  <a
                    href={resolveAssetUrl(asset.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleDocumentLinkClick(e, asset.url)}
                    className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#FF6A00]"
                    title="Open asset"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteAsset(asset.id)}
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Delete asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
