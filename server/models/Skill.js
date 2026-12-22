import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['FULL_STACK', 'TOOLS_DEPLOYMENT'],
      default: 'FULL_STACK',
    },
    iconName: { type: String, default: 'Code2' },
    color: { type: String, default: '#FF6A00' },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

skillSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Skill =
  mongoose.models.Skill || mongoose.model('Skill', skillSchema);
