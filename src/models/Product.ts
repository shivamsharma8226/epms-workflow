import { Schema, model, models, Document } from "mongoose";

export interface ISpecField {
  label: string;
  unit?: string;
}

export interface IProduct extends Document {
  name: string; // e.g. "FIBC Jumbo Bags", "Boards", "Printed Containers"
  description?: string;
  specFields: ISpecField[]; // flexible spec template, e.g. Size, Fabric, SWL
  createdAt: Date;
  updatedAt: Date;
}

const SpecFieldSchema = new Schema<ISpecField>(
  {
    label: { type: String, required: true, trim: true },
    unit: { type: String, trim: true },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true, unique: true },
    description: { type: String, trim: true },
    specFields: { type: [SpecFieldSchema], default: [] },
  },
  { timestamps: true }
);

export default models.Product || model<IProduct>("Product", ProductSchema);
