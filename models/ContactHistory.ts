import mongoose, { Schema, Model } from 'mongoose';

export interface IContactHistory {
  _id?: string;
  companyId: string;
  companyName: string;
  contactType: 'email' | 'whatsapp';
  subject?: string;
  message: string;
  status: 'sent' | 'delivered' | 'read' | 'replied' | 'failed';
  openedAt?: Date;
  repliedAt?: Date;
  userId?: string;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactHistorySchema: Schema<IContactHistory> = new Schema(
  {
    companyId: { type: String, required: true, ref: 'Company' },
    companyName: { type: String, required: true },
    contactType: { type: String, enum: ['email', 'whatsapp'], required: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['sent', 'delivered', 'read', 'replied', 'failed'],
      default: 'sent',
    },
    openedAt: { type: Date },
    repliedAt: { type: Date },
    userId: { type: String },
    errorMessage: { type: String },
  },
  {
    timestamps: true,
  }
);

const ContactHistory: Model<IContactHistory> =
  mongoose.models.ContactHistory || mongoose.model<IContactHistory>('ContactHistory', ContactHistorySchema);

export default ContactHistory;

