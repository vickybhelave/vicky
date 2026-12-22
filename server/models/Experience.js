import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    company: { type: String, required: true },
    logoUrl: { type: String, default: '' },
    position: { type: String, required: true },
    workMode: { type: String, enum: ['Remote', 'On-site', 'Hybrid'], default: 'Remote' },
    location: { type: String, default: '' },
    period: { type: String, default: '' },
    status: { type: String, default: 'CURRENT_ROLE' },
    description: { type: String, default: '' },
    responsibilities: { type: [String], default: [] },
    projects: { type: [{ name: String, url: String }], default: [] },
    technologies: { type: [String], default: [] },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

experienceSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Experience =
  mongoose.models.Experience || mongoose.model('Experience', experienceSchema);
