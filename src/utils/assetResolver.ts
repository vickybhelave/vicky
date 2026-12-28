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

function dataUrlToBlobUrl(dataUrl: string): string | null {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return null;
    const header = dataUrl.slice(0, commaIdx);
    const body = dataUrl.slice(commaIdx + 1);
    const mimeMatch = header.match(/data:([^;]+)/i);
    const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
    const isBase64 = /;base64/i.test(header);

    let bytes: Uint8Array;
    if (isBase64) {
      const binary = atob(body);
      bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
    } else {
      bytes = new TextEncoder().encode(decodeURIComponent(body));
    }

    const blob = new Blob([bytes as BlobPart], { type: mime });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

/**
 * Safely opens or downloads PDF / document URLs across browsers, including `data:application/pdf` URLs
 * which Chromium/Safari block if navigated via a raw `<a href="data:...">` link.
 */
export function handleDocumentLinkClick(
  event: { preventDefault: () => void },
  rawUrl?: string | null,
  downloadFilename?: string
): void {
  const resolved = resolveAssetUrl(rawUrl);
  if (!resolved) {
    event.preventDefault();
    return;
  }

  if (resolved.startsWith('data:')) {
    event.preventDefault();
    const blobUrl = dataUrlToBlobUrl(resolved);
    if (!blobUrl) return;

    if (downloadFilename) {
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = downloadFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
    }

    setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  }
}
