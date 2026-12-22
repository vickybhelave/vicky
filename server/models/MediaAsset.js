import mongoose from 'mongoose';

const mediaAssetSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    url: { type: String, required: true },
    type: { type: String, enum: ['image', 'pdf'], default: 'image' },
    mimeType: { type: String, required: true },
    size: { type: Number, default: 0 },
    category: {
      type: String,
      enum: ['profile', 'projects', 'certificates', 'backgrounds', 'general'],
      default: 'general',
    },
    cloudinaryPublicId: { type: String, default: '' },
    resourceType: { type: String, enum: ['image', 'raw'], default: 'image' },
    storageProvider: { type: String, enum: ['cloudinary', 'local'], default: 'local' },
    uploadedAt: { type: String, default: () => new Date().toISOString() },
  },
  { timestamps: true, versionKey: false }
);

export const MediaAssetModel =
  mongoose.models.MediaAsset || mongoose.model('MediaAsset', mediaAssetSchema);
