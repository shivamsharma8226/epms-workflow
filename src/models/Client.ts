import { Schema, model, models, Document } from "mongoose";

export interface IClient extends Document {
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema = new Schema<IClient>(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    country: { type: String, trim: true },
  },
  { timestamps: true }
);

export default models.Client || model<IClient>("Client", ClientSchema);
