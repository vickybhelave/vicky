import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export function isCloudinaryConfigured() {
  const name = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  const key = (process.env.CLOUDINARY_API_KEY || '').trim();
  const secret = (process.env.CLOUDINARY_API_SECRET || '').trim();
  return (
    Boolean(name && key && secret) &&
    !name.startsWith('your-') &&
    !key.startsWith('your-') &&
    !secret.startsWith('your-')
  );
}

export function configureCloudinary() {
  if (!isCloudinaryConfigured()) return false;
  cloudinary.config({
    cloud_name: (process.env.CLOUDINARY_CLOUD_NAME || '').trim(),
    api_key: (process.env.CLOUDINARY_API_KEY || '').trim(),
    api_secret: (process.env.CLOUDINARY_API_SECRET || '').trim(),
    secure: true,
  });
  return true;
}

export async function uploadMediaBuffer(
  buffer,
  { originalname, mimetype, category = 'general', uploadDir, skipCloudinary = false, skipDiskWrite = false }
) {
  const isPdf = mimetype === 'application/pdf';
  const rawExt = path.extname(originalname || '').toLowerCase();
  const safeExt = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf'].includes(rawExt)
    ? rawExt
    : isPdf
      ? '.pdf'
      : '.png';

  let cloudinaryError = '';

  if (!skipCloudinary && configureCloudinary()) {
    const folderBase = process.env.CLOUDINARY_FOLDER || 'vicky-portfolio-cms';
    const folder = `${folderBase}/${category}`;
    const resourceType = isPdf ? 'raw' : 'image';
    const baseName = path
      .basename(originalname || 'asset', rawExt)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 48);
    const publicId = `${Date.now()}-${baseName || 'file'}${isPdf ? '.pdf' : ''}`;

    try {
      const uploaded = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder,
            public_id: publicId,
            resource_type: resourceType,
            overwrite: false,
          },
          (error, result) => {
            if (error || !result) {
              reject(error || new Error('Cloudinary upload failed.'));
              return;
            }
            resolve(result);
          }
        );
        stream.end(buffer);
      });

      return {
        url: uploaded.secure_url,
        cloudinaryPublicId: uploaded.public_id,
        resourceType,
        storageProvider: 'cloudinary',
        cloudinaryError: '',
      };
    } catch (err) {
      cloudinaryError = err?.message || 'Cloudinary upload failed.';
      console.warn(`Cloudinary upload fallback triggered (${cloudinaryError}). Using database/local storage.`);
    }
  }

  // Safe MongoDB / local disk fallback when Cloudinary is unconfigured, invalid, or bypassed for PDFs
  const filename = `${Date.now()}-${randomUUID()}${safeExt}`;
  if (!skipDiskWrite && uploadDir) {
    mkdirSync(uploadDir, { recursive: true });
    writeFileSync(path.join(uploadDir, filename), buffer);
  }

  return {
    url: `/uploads/${filename}`,
    cloudinaryPublicId: '',
    resourceType: isPdf ? 'raw' : 'image',
    storageProvider: 'local',
    cloudinaryError,
  };
}

export async function deleteMediaAssetStorage(asset, uploadDir) {
  if (asset.storageProvider === 'cloudinary' && asset.cloudinaryPublicId && configureCloudinary()) {
    try {
      await cloudinary.uploader.destroy(asset.cloudinaryPublicId, {
        resource_type: asset.resourceType || (asset.type === 'pdf' ? 'raw' : 'image'),
      });
    } catch {
      // Proceed removing DB record even if remote asset was already deleted
    }
    return;
  }

  if (typeof asset.url === 'string' && asset.url.startsWith('/uploads/') && uploadDir) {
    const safeName = path.basename(asset.url);
    const resolved = path.resolve(uploadDir, safeName);
    if (resolved.startsWith(path.resolve(uploadDir)) && existsSync(resolved)) {
      try {
        unlinkSync(resolved);
      } catch {
        // Ignore unlink errors
      }
    }
  }
}
