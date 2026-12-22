import mongoose from 'mongoose';

const contactSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    stage: { type: String, enum: ['published', 'draft'], required: true, default: 'published', index: true },
    heading: { type: String, default: 'Contact Me.' },
    formHeading: { type: String, default: 'Send Me A Message' },
    address: { type: String, default: '' },
    pinCode: { type: String, default: '' },
    phones: {
      type: [
        {
          label: { type: String, default: 'Call / WhatsApp' },
          number: { type: String, required: true },
          raw: { type: String, default: '' },
        },
      ],
      default: [],
    },
    personalEmail: { type: String, default: '' },
    supportEmail: { type: String, default: '' },
    instagram: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    socialNoteLine1: { type: String, default: '' },
    socialNoteLine2: { type: String, default: '' },
    responseTimeText: { type: String, default: '' },
    newsletterDefault: { type: Boolean, default: true },
    footer: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, versionKey: false }
);

export const ContactSettings =
  mongoose.models.ContactSettings || mongoose.model('ContactSettings', contactSettingsSchema);
