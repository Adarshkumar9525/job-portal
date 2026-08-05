import express from "express";
import {
  syncUser,
  getUserData,
  updateResume,
  updateUserSkills,
} from "../controllers/userController.js";
import upload from "../middleware/multer.js";

const router = express.Router();

// User Sync
router.post("/sync", syncUser);

// Update Candidate Skills
router.post("/skills", updateUserSkills);

// Get User Profile Data
router.get("/:clerkId", getUserData);

// Update Resume (Multer + Cloudinary)
router.post("/update-resume", upload.single("resume"), updateResume);

export default router;