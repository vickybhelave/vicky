import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    stage: { type: String, enum: ['published', 'draft'], required: true, default: 'published', index: true },
    uiSettings: { type: mongoose.Schema.Types.Mixed, default: {} },
    brand: { type: mongoose.Schema.Types.Mixed, default: {} },
    publishedVersion: { type: Number, default: 1 },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false, collection: 'sitesettings' }
);

export const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
