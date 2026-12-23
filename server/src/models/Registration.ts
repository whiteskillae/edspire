import { Schema, model, Document, Types } from "mongoose";

export interface IRegistration extends Document {
  type: "workshop" | "course";
  fullName: string;
  email: string;
  phone: string;
  courseSlug?: string;
  preferredBatch?: string;
  experience?: string;
  message?: string;
  consentAccepted: boolean;
  amountAED: number;
  status: "pending_payment" | "confirmed" | "cancelled";
  userId?: Types.ObjectId;
}

const RegistrationSchema = new Schema<IRegistration>(
  {
    type: { type: String, enum: ["workshop", "course"], required: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    courseSlug: { type: String },
    preferredBatch: { type: String },
    experience: { type: String },
    message: { type: String },
    consentAccepted: { type: Boolean, required: true },
    amountAED: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending_payment", "confirmed", "cancelled"],
      default: "pending_payment",
    },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const RegistrationModel = model<IRegistration>("Registration", RegistrationSchema);
