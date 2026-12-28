import React from 'react';
import { MediaAsset, MediaCategory, PortfolioSnapshot } from '../../types';
import { resolveAssetUrl } from '../../utils/assetResolver';

export type AdminTabId =
  | 'overview'
  | 'hero'
  | 'about'
  | 'skills-services'
  | 'projects'
  | 'experience-education'
  | 'certificates'
  | 'contact-nav'
  | 'theme'
  | 'media'
  | 'security';

export const inputCls =
  'w-full min-w-0 px-3 py-2 text-sm rounded-xl border border-zinc-200 bg-zinc-50/70 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all';

export const labelCls =
  'block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-600 mb-1.5';

export const cardCls =
  'bg-white rounded-2xl border border-zinc-200/90 shadow-2xs p-3.5 sm:p-5';

export const moveArrayItem = <T,>(arr: T[], from: number, to: number): T[] => {
  if (to < 0 || to >= arr.length || from === to) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
};

export interface AdminSectionHeaderProps {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

export const AdminSectionHeader: React.FC<AdminSectionHeaderProps> = ({
  title,
  subtitle,
  action,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200">
    <div className="min-w-0">
      <h2 className="text-lg sm:text-xl font-black text-zinc-900 tracking-tight font-sans-modern break-words">
        {title}
      </h2>
      <p className="text-xs text-zinc-500 mt-0.5 break-words">{subtitle}</p>
    </div>
    {action && (
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:justify-end shrink-0">
        {action}
      </div>
    )}
  </div>
);

export type UploadMediaFn = (file: File, category: MediaCategory) => Promise<MediaAsset>;

export interface MediaPickerProps {
  mediaLibrary: MediaAsset[];
  accept?: 'image' | 'pdf' | 'all';
  onSelect: (url: string) => void;
  onUpload: (file: File) => void;
  currentUrl?: string;
}

export const InlineMediaPicker: React.FC<MediaPickerProps> = ({
  mediaLibrary,
  accept = 'image',
  onSelect,
  onUpload,
  currentUrl,
}) => {
  const [open, setOpen] = React.useState(false);

  const items = mediaLibrary.filter((asset) => {
    if (accept === 'image') return asset.mimeType.startsWith('image/');
    if (accept === 'pdf') return asset.mimeType === 'application/pdf';
    return true;
  });

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <label className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-[#FF6A00] text-white text-[11px] font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors">
          Upload {accept === 'pdf' ? 'PDF' : 'File'}
          <input
            type="file"
            accept={accept === 'pdf' ? '.pdf,application/pdf' : accept === 'image' ? 'image/*' : 'image/*,.pdf,application/pdf'}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUpload(file);
              e.target.value = '';
            }}
          />
        </label>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:border-[#FF6A00] text-zinc-700 hover:text-[#FF6A00] text-[11px] font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors"
        >
          {open ? 'Hide Library' : `Choose from Library (${items.length})`}
        </button>
      </div>

      {open && (
        <div className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/90 max-h-48 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-xs text-zinc-500 font-mono">
              No uploaded {accept} assets in Media Library yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {items.map((asset) => {
                const isSelected = currentUrl === asset.url;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onSelect(asset.url);
                      setOpen(false);
                    }}
                    className={`p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#FF6A00] bg-orange-50'
                        : 'border-zinc-200 bg-white hover:border-[#FF6A00]'
                    }`}
                  >
                    {asset.mimeType.startsWith('image/') ? (
                      <img
                        src={resolveAssetUrl(asset.url)}
                        alt={asset.name}
                        className="w-full h-14 object-cover rounded mb-1 bg-zinc-100"
                      />
                    ) : (
                      <div className="w-full h-14 rounded mb-1 bg-red-50 text-red-600 flex items-center justify-center font-mono text-[10px] font-bold">
                        PDF
                      </div>
                    )}
                    <div className="text-[10px] font-mono truncate text-zinc-700">{asset.name}</div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export interface CmsEditorProps {
  snapshot: PortfolioSnapshot;
  onChange: (updater: (prev: PortfolioSnapshot) => PortfolioSnapshot) => void;
  onUploadMedia?: UploadMediaFn;
}
