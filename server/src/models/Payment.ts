import { Schema, model, Document, Types } from "mongoose";

export interface IPayment extends Document {
  registrationId: Types.ObjectId;
  provider: string;
  providerReference?: string;
  amountAED: number;
  currency: "AED";
  status: "pending" | "paid" | "failed" | "refunded";
  receiptNumber?: string;
}

const PaymentSchema = new Schema<IPayment>(
  {
    registrationId: { type: Schema.Types.ObjectId, ref: "Registration", required: true },
    provider: { type: String, required: true, default: "pending_selection" },
    providerReference: { type: String },
    amountAED: { type: Number, required: true },
    currency: { type: String, enum: ["AED"], default: "AED" },
    status: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    receiptNumber: { type: String },
  },
  { timestamps: true }
);

export const PaymentModel = model<IPayment>("Payment", PaymentSchema);
