import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone?: string;
  city?: string;
  preferredProgramme?: string;
  experienceLevel?: string;
  goals?: string;
  avatar?: string;
  googleId?: string;
  passwordHash?: string;
  profileCompleted: boolean;
  role: "student" | "staff" | "admin";
  status: "active" | "suspended";
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    city: { type: String, trim: true },
    preferredProgramme: { type: String, trim: true },
    experienceLevel: { type: String, trim: true },
    goals: { type: String, trim: true },
    avatar: { type: String, trim: true },
    googleId: { type: String, trim: true },
    passwordHash: { type: String },
    profileCompleted: { type: Boolean, default: false },
    role: { type: String, enum: ["student", "staff", "admin"], default: "student" },
    status: { type: String, enum: ["active", "suspended"], default: "active" },
  },
  { timestamps: true }
);

export const UserModel = model<IUser>("User", UserSchema);
