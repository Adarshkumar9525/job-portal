

import express from "express";
import {
  applyJob,
  getUserApplications,
  getCompanyApplications,
  updateApplicationStatus,
} from "../controllers/jobApplicationController.js";

import authCompany from "../middleware/authCompany.js";

const router = express.Router();
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Application Route Working",
  });
});

// User Routes
router.post("/apply", applyJob);
router.get("/user/:clerkId", getUserApplications);

// Company Routes
router.get("/company", authCompany, getCompanyApplications);
router.put("/status/:id", authCompany, updateApplicationStatus);

export default router;