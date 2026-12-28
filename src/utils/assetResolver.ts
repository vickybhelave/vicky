import { apiUrl } from './api';

const BUNDLED_ASSETS = import.meta.glob<string>('/src/assets/images/**/*', {
  eager: true,
  import: 'default',
});

const NORMALIZED_ASSET_MAP: Record<string, string> = Object.entries(BUNDLED_ASSETS).reduce(
  (acc, [key, value]) => {
    if (typeof value === 'string') {
      const normalized = key.toLowerCase();
      acc[normalized] = value;
      acc[normalized.replace(/^\//, '')] = value;
    }
    return acc;
  },
  {} as Record<string, string>
);

/**
 * Resolves stored `/src/assets/images/...` CMS/seed paths to Vite's bundled `/assets/...` URLs
 * so local portfolio & certificate images load reliably in production builds (Vercel/Node/Render).
 */
export function resolveAssetUrl(src?: string | null): string {
  if (!src) return '';
  const trimmed = src.trim();
  if (!trimmed) return '';

  if (BUNDLED_ASSETS[trimmed]) {
    return BUNDLED_ASSETS[trimmed];
  }

  const withLeadingSlash = trimmed.startsWith('src/assets/') ? `/${trimmed}` : trimmed;
  if (BUNDLED_ASSETS[withLeadingSlash]) {
    return BUNDLED_ASSETS[withLeadingSlash];
  }

  const lower = withLeadingSlash.toLowerCase();
  if (NORMALIZED_ASSET_MAP[lower]) {
    return NORMALIZED_ASSET_MAP[lower];
  }

  if (trimmed.startsWith('/api/') || trimmed.startsWith('/uploads/')) {
    return apiUrl(trimmed);
  }

  return trimmed;
}
