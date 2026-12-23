import { Schema, model, Document } from "mongoose";

export interface IEnquiry extends Document {
  enquiryType: "general" | "course";
  fullName: string;
  email: string;
  phone?: string;
  courseSlug?: string;
  message: string;
  status: "new" | "contacted" | "qualified" | "enrolled" | "closed";
  assignedTo?: string;
  consentAccepted: boolean;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    enquiryType: { type: String, enum: ["general", "course"], required: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    courseSlug: { type: String },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "enrolled", "closed"],
      default: "new",
    },
    assignedTo: { type: String },
    consentAccepted: { type: Boolean, required: true },
  },
  { timestamps: true }
);

export const EnquiryModel = model<IEnquiry>("Enquiry", EnquirySchema);
