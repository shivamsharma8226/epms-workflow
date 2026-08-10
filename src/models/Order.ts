import { Schema, model, models, Document, Types } from "mongoose";
import type { INote } from "./Requirement";

export type OrderStatus =
  | "PLACED"
  | "IN_PRODUCTION"
  | "READY"
  | "DISPATCHED"
  | "DELIVERED";

export interface IOrder extends Document {
  requirementId: Types.ObjectId;
  factoryId: Types.ObjectId;
  clientId: Types.ObjectId;
  productId: Types.ObjectId;
  quantity: number;
  factoryRate: number;
  currency: string;
  marginType?: "PERCENT" | "FLAT";
  marginValue?: number;
  clientRate: number; // computed: what the client is quoted/charged
  orderDate: Date;
  promisedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  status: OrderStatus;
  notes: INote[];
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
  {
    text: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    requirementId: { type: Schema.Types.ObjectId, ref: "Requirement", required: true },
    factoryId: { type: Schema.Types.ObjectId, ref: "Factory", required: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    factoryRate: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    marginType: { type: String, enum: ["PERCENT", "FLAT"] },
    marginValue: { type: Number },
    clientRate: { type: Number, required: true },
    orderDate: { type: Date, default: Date.now },
    promisedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    status: {
      type: String,
      enum: ["PLACED", "IN_PRODUCTION", "READY", "DISPATCHED", "DELIVERED"],
      default: "PLACED",
    },
    notes: { type: [NoteSchema], default: [] },
  },
  { timestamps: true }
);

OrderSchema.index({ promisedDeliveryDate: 1, status: 1 });

export default models.Order || model<IOrder>("Order", OrderSchema);
