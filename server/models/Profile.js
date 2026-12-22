import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    stage: { type: String, enum: ['published', 'draft'], required: true, default: 'published' },
    personalInfo: { type: mongoose.Schema.Types.Mixed, default: {} },
    heroMetrics: { type: [mongoose.Schema.Types.Mixed], default: [] },
    about: { type: mongoose.Schema.Types.Mixed, default: {} },
    contact: { type: mongoose.Schema.Types.Mixed, default: {} },
    footer: { type: mongoose.Schema.Types.Mixed, default: {} },
    brand: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, versionKey: false }
);

export const Profile =
  mongoose.models.Profile || mongoose.model('Profile', profileSchema);
