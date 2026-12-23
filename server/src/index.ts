import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(helmet());
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

app.get("/api/v1/health", (_req: Request, res: Response) => {
  res.json({
    service: "edspir-academy-api",
    status: "ok",
    phase: "scaffold — pending Phase 3 backend approval",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Phase 3 route stubs — intentionally inactive until frontend review & MongoDB connection approval
app.use("/api/v1", (_req: Request, res: Response) => {
  res.status(501).json({
    error: "Backend endpoints are scheduled for Phase 3 after frontend approval.",
    docs: "See /docs/API_SPEC.md",
  });
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("MongoDB connected.");
    } catch (error) {
      console.error("MongoDB connection failed:", error);
    }
  } else {
    console.log("MONGODB_URI not set — running health scaffold without DB connection.");
  }

  app.listen(PORT, () => {
    console.log(`EDSPIR Academy API listening on http://localhost:${PORT}`);
  });
}

start();
