import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, index: true },
    stage: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    title: { type: String, required: true },
    issuer: { type: String, default: '' },
    issueDate: { type: String, default: '' },
    credentialId: { type: String, default: '' },
    verifyUrl: { type: String, default: '' },
    badgeCode: { type: String, default: 'CERT' },
    description: { type: String, default: '' },
    skills: { type: [String], default: [] },
    image: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

certificateSchema.index({ stage: 1, id: 1 }, { unique: true });

export const Certificate =
  mongoose.models.Certificate || mongoose.model('Certificate', certificateSchema);
