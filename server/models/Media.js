import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    url: { type: String, required: true },
    type: { type: String, enum: ['image', 'pdf'], default: 'image' },
    mimeType: { type: String, required: true },
    size: { type: Number, default: 0 },
    category: {
      type: String,
      enum: ['profile', 'projects', 'certificates', 'backgrounds', 'general'],
      default: 'general',
      index: true,
    },
    cloudinaryPublicId: { type: String, default: '' },
    resourceType: { type: String, enum: ['image', 'raw'], default: 'image' },
    storageProvider: { type: String, enum: ['cloudinary', 'local', 'mongodb'], default: 'local' },
    binaryBase64: { type: String, default: '', select: false },
    uploadedAt: { type: String, default: () => new Date().toISOString() },
  },
  { timestamps: true, versionKey: false, collection: 'mediaassets' }
);

export const Media =
  mongoose.models.Media || mongoose.model('Media', mediaSchema);
