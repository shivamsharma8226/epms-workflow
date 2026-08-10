import { Schema, model, models, Document, Types } from "mongoose";

export interface IFactory extends Document {
  name: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  location?: string;
  productIds: Types.ObjectId[]; // which products this factory can make
  rating?: number; // optional, your own reliability rating 1-5
  createdAt: Date;
  updatedAt: Date;
}

const FactorySchema = new Schema<IFactory>(
  {
    name: { type: String, required: true, trim: true },
    contactPerson: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    location: { type: String, trim: true },
    productIds: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    rating: { type: Number, min: 1, max: 5 },
  },
  { timestamps: true }
);

FactorySchema.index({ productIds: 1 });

export default models.Factory || model<IFactory>("Factory", FactorySchema);
