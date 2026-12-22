import { MediaAsset, MediaCategory } from '../types';

export const PORTFOLIO_STORAGE_KEYS = {
  PUBLISHED: 'vicky_portfolio_published_v1',
  DRAFT: 'vicky_portfolio_draft_v1',
  MEDIA: 'vicky_portfolio_media_v1',
  ADMIN_AUTH: 'vicky_portfolio_admin_local_auth_v1'
} as const;

export type StoredPortfolioEnvelope = {
  published: Record<string, any>;
  draft: Record<string, any>;
  publishedAt?: string;
  updatedAt?: string;
};

export function loadLocalPublishedPortfolio(): Record<string, any> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEYS.PUBLISHED);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function loadLocalAdminEnvelope(): StoredPortfolioEnvelope | null {
  if (typeof window === 'undefined') return null;
  try {
    const pubRaw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEYS.PUBLISHED);
    const draftRaw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEYS.DRAFT);
    const published = pubRaw ? JSON.parse(pubRaw) : null;
    const draft = draftRaw ? JSON.parse(draftRaw) : published;
    if (!published && !draft) return null;
    return {
      published: published || draft,
      draft: draft || published
    };
  } catch {
    return null;
  }
}

export function saveLocalDraftPortfolio(snapshot: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      PORTFOLIO_STORAGE_KEYS.DRAFT,
      JSON.stringify({ ...snapshot, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export function saveLocalPublishedPortfolio(snapshot: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  const payload = {
    ...snapshot,
    publishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  try {
    const serialized = JSON.stringify(payload);
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEYS.PUBLISHED, serialized);
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEYS.DRAFT, serialized);
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export function loadLocalMediaLibrary(): MediaAsset[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEYS.MEDIA);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalMediaLibrary(items: MediaAsset[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEYS.MEDIA, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export function fileToCompressedDataUrl(file: File, maxDimension = 1280, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Empty file data.'));
        return;
      }

      if (file.type === 'application/pdf' || !file.type.startsWith('image/')) {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        try {
          const scale = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
          const targetWidth = Math.max(1, Math.round((img.width || 1) * scale));
          const targetHeight = Math.max(1, Math.round((img.height || 1) * scale));
          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(result);
            return;
          }
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
          const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(outputMime, quality));
        } catch {
          resolve(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export async function createLocalMediaAsset(file: File, category: MediaCategory = 'general'): Promise<MediaAsset> {
  const url = await fileToCompressedDataUrl(file);
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  return {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    url,
    type: isPdf ? 'pdf' : 'image',
    mimeType: file.type || (isPdf ? 'application/pdf' : 'image/jpeg'),
    size: file.size,
    category,
    uploadedAt: new Date().toISOString()
  };
}
