import express from "express";

import {
  registerCompany,
  loginCompany,
  getCompanyData,
  updateCompanyLogo,
  verifyCompany,
} from "../controllers/companyController.js";
import upload from "../middleware/multer.js";
import authCompany from "../middleware/authCompany.js";

const router = express.Router();

// Register Company (with single "image" file upload)
router.post("/register", upload.single("image"), registerCompany);

// Login Company
router.post("/login", loginCompany);

// Get Authenticated Company Data
router.get("/data", authCompany, getCompanyData);

// Update Company Logo
router.post("/update-logo", authCompany, upload.single("image"), updateCompanyLogo);

// Verify Company Status (Admin Endpoint)
router.put("/verify/:id", verifyCompany);

export default router;