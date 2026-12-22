import mongoose from 'mongoose';

const navigationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    number: { type: String, default: '01' },
    label: { type: String, required: true },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

navigationSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Navigation =
  mongoose.models.Navigation || mongoose.model('Navigation', navigationSchema);
