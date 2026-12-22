import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    degree: { type: String, required: true },
    field: { type: String, default: '' },
    institution: { type: String, required: true },
    period: { type: String, default: '' },
    location: { type: String, default: '' },
    grade: { type: String, default: '' },
    highlights: { type: [String], default: [] },
    skillsGained: { type: [String], default: [] },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

educationSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Education =
  mongoose.models.Education || mongoose.model('Education', educationSchema);
