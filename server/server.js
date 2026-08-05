import dotenv from "dotenv";
dotenv.config();

import "./config/instrument.js";
import express from "express";
import userRoutes from "./Routes/userRoutes.js";
import cors from "cors";
import * as Sentry from "@sentry/node";

import connectDB from "./config/db.js";
import connectCloudinary from "./config/cloudinary.js";
import { clerkWebhook } from "./controllers/webhooks.js";

import companyRoutes from "./Routes/companyRoutes.js";
import jobRoutes from "./Routes/jobRoutes.js";
import applicationRoutes from "./Routes/applicationRoutes.js";

const app = express();

// ================= DATABASE & CLOUDINARY =================
await connectDB();
await connectCloudinary();

// ================= CORS =================
const allowedOrigins = process.env.FRONTEND_URL
  ? [process.env.FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"]
  : "*";

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// ================= WEBHOOK =================
// IMPORTANT: express.raw() must come before express.json()
app.post(
  "/webhooks",
  express.raw({ type: "application/json" }),
  clerkWebhook
);
// ================= JSON =================
app.use(express.json());

// ================= ROUTES =================
app.get("/", (req, res) => {
  res.status(200).send("🚀 Backend Working...");
});

app.get("/debug-sentry", (req, res) => {
  throw new Error("My first Sentry error!");
});

// Company Routes
app.use("/api/company", companyRoutes);

// Job Routes
app.use("/api/jobs", jobRoutes);

// Application Routes
app.use("/api/application", applicationRoutes);

// User Routes
app.use("/api/user", userRoutes);

// ================= 404 =================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ================= SENTRY =================
Sentry.setupExpressErrorHandler(app);

// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running On Port ${PORT}`);
});