import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { UserModel, IUser } from "./models/User";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "edspir_dev_fallback_secret_change_me";

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim());

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(express.json());

interface AuthRequest extends Request {
  userId?: string;
}

function sanitizeUser(user: IUser) {
  return {
    id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    phone: user.phone || "",
    city: user.city || "",
    preferredProgramme: user.preferredProgramme || "",
    experienceLevel: user.experienceLevel || "",
    goals: user.goals || "",
    avatar: user.avatar || "",
    profileCompleted: Boolean(user.profileCompleted),
    role: user.role,
  };
}

function signToken(user: IUser) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { sub: string };
    req.userId = payload.sub;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session token." });
  }
}

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number with country code."),
  city: z.string().trim().min(2, "City / Emirate is required.").max(80),
  preferredProgramme: z.enum([
    "vfx-animation",
    "video-editing",
    "cinematography",
    "film-direction",
    "intro-workshop",
  ]),
  experienceLevel: z.enum(["Beginner", "Intermediate", "Creator"]),
  goals: z.string().trim().max(600, "Goals must be under 600 characters.").optional(),
});

// Health
app.get("/api/v1/health", (_req: Request, res: Response) => {
  res.json({
    service: "edspir-academy-api",
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Register (Email & Password)
app.post("/api/v1/auth/register", async (req: Request, res: Response) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid input." });
      return;
    }

    const { fullName, email, password } = parsed.data;
    const existing = await UserModel.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(409).json({ error: "An account with this email already exists." });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      fullName,
      email: email.toLowerCase(),
      passwordHash,
      role: "student",
      profileCompleted: false,
    });

    const token = signToken(user);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Failed to create account." });
  }
});

// Login (Email & Password)
app.post("/api/v1/auth/login", async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid input." });
      return;
    }

    const { email, password } = parsed.data;
    const user = await UserModel.findOne({ email: email.toLowerCase() });
    if (!user || !user.passwordHash) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Failed to sign in." });
  }
});

// Google OAuth (verifies Google ID token or access token)
app.post("/api/v1/auth/google", async (req: Request, res: Response) => {
  try {
    const { credential } = req.body as { credential?: string };
    if (!credential) {
      res.status(400).json({ error: "Google credential token is required." });
      return;
    }

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    if (!verifyRes.ok) {
      res.status(401).json({ error: "Invalid Google token." });
      return;
    }

    const googleData = (await verifyRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: string | boolean;
      name?: string;
      picture?: string;
      aud?: string;
    };

    const expectedClientId = process.env.GOOGLE_CLIENT_ID;
    if (expectedClientId && googleData.aud !== expectedClientId) {
      res.status(401).json({ error: "Google token audience mismatch." });
      return;
    }

    const emailVerified =
      googleData.email_verified === true ||
      googleData.email_verified === "true";

    if (!googleData.email || !googleData.sub || !emailVerified) {
      res.status(401).json({ error: "Google account email is not verified." });
      return;
    }

    let user = await UserModel.findOne({ email: googleData.email.toLowerCase() });
    if (!user) {
      user = await UserModel.create({
        fullName: googleData.name || googleData.email.split("@")[0],
        email: googleData.email.toLowerCase(),
        googleId: googleData.sub,
        avatar: googleData.picture,
        role: "student",
        profileCompleted: false,
      });
    } else if (!user.googleId) {
      user.googleId = googleData.sub;
      if (!user.avatar && googleData.picture) user.avatar = googleData.picture;
      await user.save();
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error("Google auth error:", err);
    res.status(500).json({ error: "Google sign-in failed." });
  }
});

// Current authenticated student
app.get("/api/v1/auth/me", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await UserModel.findById(req.userId);
    if (!user) {
      res.status(404).json({ error: "User not found." });
      return;
    }
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    console.error("Me error:", err);
    res.status(500).json({ error: "Failed to load profile." });
  }
});

// Complete / Update Student Onboarding Profile
app.put("/api/v1/student/profile", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid profile details." });
      return;
    }

    const user = await UserModel.findByIdAndUpdate(
      req.userId,
      {
        ...parsed.data,
        profileCompleted: true,
      },
      { new: true }
    );

    if (!user) {
      res.status(404).json({ error: "User not found." });
      return;
    }

    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ error: "Failed to save profile." });
  }
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      await mongoose.connect(uri);
      console.log("MongoDB connected.");
    } catch (error) {
      console.error("MongoDB connection failed:", error);
    }
  } else {
    console.warn("MONGODB_URI not set — database features unavailable.");
  }

  app.listen(PORT, () => {
    console.log(`EDSPIR Academy API listening on http://localhost:${PORT}`);
  });
}

start();
