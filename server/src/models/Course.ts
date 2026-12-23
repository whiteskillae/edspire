import { Schema, model, Document } from "mongoose";

export interface ICourse extends Document {
  slug: string;
  title: string;
  level: "Foundation" | "Intermediate" | "Advanced";
  durationWeeks: number;
  regularPriceAED: number;
  offerPriceAED?: number;
  tools: string[];
  summary: string;
  finalOutcome: string;
  curriculum: { week: number; summary: string }[];
  isPublished: boolean;
}

const CourseSchema = new Schema<ICourse>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    level: { type: String, enum: ["Foundation", "Intermediate", "Advanced"], default: "Foundation" },
    durationWeeks: { type: Number, required: true, default: 4 },
    regularPriceAED: { type: Number, required: true },
    offerPriceAED: { type: Number },
    tools: [{ type: String }],
    summary: { type: String, required: true },
    finalOutcome: { type: String, required: true },
    curriculum: [
      {
        week: { type: Number, required: true },
        summary: { type: String, required: true },
      },
    ],
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const CourseModel = model<ICourse>("Course", CourseSchema);
