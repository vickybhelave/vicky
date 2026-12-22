import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    number: { type: String, default: '01' },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    technologies: { type: [String], default: [] },
    iconName: { type: String, default: 'Layers' },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

serviceSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Service =
  mongoose.models.Service || mongoose.model('Service', serviceSchema);
