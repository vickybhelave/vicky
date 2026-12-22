import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    number: { type: String, default: '01' },
    title: { type: String, required: true },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    fullDescription: { type: String, default: '' },
    category: { type: String, default: 'Full-Stack Web App' },
    technologies: { type: [String], default: [] },
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    image: { type: String, default: '' },
    images: { type: [String], default: [] },
    architectureHighlights: { type: [String], default: [] },
    role: { type: String, default: 'Full-Stack Developer' },
    status: {
      type: String,
      enum: ['DEPLOYED', 'OPERATIONAL', 'PRODUCTION'],
      default: 'PRODUCTION',
    },
    featured: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

projectSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Project =
  mongoose.models.Project || mongoose.model('Project', projectSchema);
