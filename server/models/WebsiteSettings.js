import mongoose from 'mongoose';

const websiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    stage: { type: String, enum: ['published', 'draft'], required: true, default: 'published' },
    uiSettings: { type: mongoose.Schema.Types.Mixed, default: {} },
    publishedVersion: { type: Number, default: 1 },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false }
);

export const WebsiteSettings =
  mongoose.models.WebsiteSettings || mongoose.model('WebsiteSettings', websiteSettingsSchema);
