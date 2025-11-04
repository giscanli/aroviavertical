import mongoose, { Schema, Model } from 'mongoose';

export interface ICompany {
  _id?: string;
  name: string;
  phone?: string;
  email?: string;
  website?: string;
  address: string;
  city: string;
  sector: string;
  rating?: number;
  latitude?: number;
  longitude?: number;
  notes?: string;
  status: 'new' | 'contacted' | 'interested' | 'qualified' | 'closed';
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema: Schema<ICompany> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    website: { type: String, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    sector: { type: String, required: true, trim: true },
    rating: { type: Number, min: 0, max: 5 },
    latitude: { type: Number },
    longitude: { type: Number },
    notes: { type: String, trim: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'interested', 'qualified', 'closed'],
      default: 'new',
    },
    tags: [{ type: String, trim: true }],
  },
  {
    timestamps: true,
  }
);

const Company: Model<ICompany> = mongoose.models.Company || mongoose.model<ICompany>('Company', CompanySchema);

export default Company;

