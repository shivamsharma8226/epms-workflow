import { Schema, model, models, Document, Types } from "mongoose";

export type RequirementStatus =
  | "NEW"
  | "RFQ_SENT"
  | "RATES_RECEIVED"
  | "QUOTED_TO_CLIENT"
  | "APPROVED"
  | "ORDERED"
  | "IN_PROGRESS"
  | "DELIVERED"
  | "CLOSED";

export type FactoryRequestStatus = "ASKED" | "QUOTED" | "SELECTED" | "REJECTED";

export interface INote {
  text: string;
  createdAt: Date;
}

export interface IFactoryRequest {
  factoryId: Types.ObjectId;
  dateAsked: Date;
  rate?: number;
  currency?: string;
  leadTimeDays?: number;
  quotedDeliveryDate?: Date;
  status: FactoryRequestStatus;
  notes: INote[];
}

export interface IRequirement extends Document {
  clientId: Types.ObjectId;
  productId: Types.ObjectId;
  quantity: number;
  unit?: string; // e.g. "pcs", "bags"
  specs?: Record<string, string>; // free-form key-value, matches product's specFields
  receivedDate: Date;
  status: RequirementStatus;
  factoryRequests: IFactoryRequest[];
  // margin applied when quoting the client
  marginType?: "PERCENT" | "FLAT";
  marginValue?: number;
  selectedFactoryRequestId?: Types.ObjectId; // which factoryRequests._id was chosen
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

const FactoryRequestSchema = new Schema<IFactoryRequest>({
  factoryId: { type: Schema.Types.ObjectId, ref: "Factory", required: true },
  dateAsked: { type: Date, default: Date.now },
  rate: { type: Number },
  currency: { type: String, default: "USD" },
  leadTimeDays: { type: Number },
  quotedDeliveryDate: { type: Date },
  status: {
    type: String,
    enum: ["ASKED", "QUOTED", "SELECTED", "REJECTED"],
    default: "ASKED",
  },
  notes: { type: [NoteSchema], default: [] },
});

const RequirementSchema = new Schema<IRequirement>(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, trim: true },
    specs: { type: Schema.Types.Mixed },
    receivedDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: [
        "NEW",
        "RFQ_SENT",
        "RATES_RECEIVED",
        "QUOTED_TO_CLIENT",
        "APPROVED",
        "ORDERED",
        "IN_PROGRESS",
        "DELIVERED",
        "CLOSED",
      ],
      default: "NEW",
    },
    factoryRequests: { type: [FactoryRequestSchema], default: [] },
    marginType: { type: String, enum: ["PERCENT", "FLAT"] },
    marginValue: { type: Number },
    selectedFactoryRequestId: { type: Schema.Types.ObjectId },
    notes: { type: [NoteSchema], default: [] },
  },
  { timestamps: true }
);

export default models.Requirement ||
  model<IRequirement>("Requirement", RequirementSchema);
