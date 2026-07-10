// import './config/instrument.js';
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import * as Sentry from '@sentry/node'; //Sentry
// import {clerkWebhook} from "./controllers/webhooks.js";
// import companyRoutes from "./routes/companyRoutes.js";
// import jobRoutes from "./routes/jobRoutes.js";
// import applicationRoutes from "./Routes/applicationRoutes.js";

// // config dotenv
// dotenv.config();

// // initialize express
// const app = express();

// //connect to database
// await connectDB();

// // middleware
// app.use(express.json());
// app.use(cors());

// // routes
// app.get('/', (req, res) => res.send('app working'));
// app.get('/debug-sentry', function mainHandler(req, res) {
//     throw new Error('My first Sentry error!');
// });
// app.post("/webhooks",clerkWebhook); 

// //jobroutes
// app.use("/api/jobs", jobRoutes);

// // company routes
// app.use("/api/company", companyRoutes); 
//  // application routes
// app.use("/api/application", applicationRoutes);
// // port
// const PORT = process.env.PORT || 5000;

// Sentry.setupExpressErrorHandler(app); //Sentry error handler

// app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
import "./config/instrument.js";
import express from "express";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import * as Sentry from "@sentry/node";

import connectDB from "./config/db.js";
import { clerkWebhook } from "./controllers/webhooks.js";

import companyRoutes from "./routes/companyRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./Routes/applicationRoutes.js";

dotenv.config();

const app = express();

// ================= DATABASE =================
await connectDB();

// ================= CORS =================
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// ================= WEBHOOK =================
// IMPORTANT:
// express.raw() express.json() se pehle hona chahiye
// app.post(
//   "/webhooks",
//   express.raw({ type: "application/json" }),
//   clerkWebhook
// );
app.post(
  "/webhooks",
  express.raw({ type: "application/json" }),
  (req, res) => {
    console.log("🔥 WEBHOOK HIT");
    console.log(req.headers);
    res.status(200).send("OK");
  }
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