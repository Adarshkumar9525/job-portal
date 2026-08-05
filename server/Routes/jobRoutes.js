import express from "express";
import authCompany from "../middleware/authCompany.js";

import {
  addJob,
  getJobs,
  getCompanyJobs,
  deleteJob,
  getSingleJob,
  updateJob,
  getMatchScore,
} from "../controllers/jobController.js";

const router = express.Router();

router.post("/add", authCompany, addJob);

router.get("/", getJobs);

router.get("/company", authCompany, getCompanyJobs);

router.delete("/:id", authCompany, deleteJob);

// AI Resume Match Score Route
router.get("/:id/match/:clerkId", getMatchScore);

// Get Single Job
router.get("/:id", authCompany, getSingleJob);

// Update Job
router.put("/:id", authCompany, updateJob);

export default router;