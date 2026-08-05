import Company from "../models/Company.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

// ==========================================
// Register Company (with Logo Upload & Auto Domain Verification)
// ==========================================
export const registerCompany = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const imageFile = req.file;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const exists = await Company.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Company with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let imageUrl = "";

    // Upload logo to Cloudinary if image file is provided
    if (imageFile) {
      try {
        const cloudName = process.env.CLOUDINARY_NAME || process.env.CLOUDINARY_CLOUD_NAME || "dv4nxt5wo";
        const apiKey = process.env.CLOUDINARY_API_KEY || "943281926461479";
        const apiSecret = process.env.CLOUDINARY_API_SECRET || "BrjUOGs7d6kfoVa76OQQuZW45Vs";

        cloudinary.config({
          cloud_name: cloudName,
          api_key: apiKey,
          api_secret: apiSecret,
        });

          const uploadResult = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              {
                folder: "company_logos",
                public_id: `logo_${Date.now()}`,
                resource_type: "image",
              },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );

            uploadStream.end(imageFile.buffer);
          });

          imageUrl = uploadResult.secure_url;
      } catch (uploadError) {
        console.error("Company Logo Cloudinary Upload Error:", uploadError);
      }
    }

    // Domain Verification Logic
    let isVerified = false;
    let verifiedAt = null;

    const emailDomain = email.split("@")[1]?.toLowerCase() || "";
    const genericProviders = [
      "gmail.com",
      "yahoo.com",
      "outlook.com",
      "hotmail.com",
      "icloud.com",
      "yandex.com",
      "protonmail.com",
      "mail.com",
      "aol.com",
    ];

    if (emailDomain && !genericProviders.includes(emailDomain)) {
      const cleanCompanyName = name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const domainPrefix = emailDomain.split(".")[0];

      if (
        cleanCompanyName.includes(domainPrefix) ||
        domainPrefix.includes(cleanCompanyName)
      ) {
        isVerified = true;
        verifiedAt = new Date();
        console.log(`✅ Auto-verified company ${name} via custom domain ${emailDomain}`);
      }
    }

    const company = await Company.create({
      name,
      email,
      password: hashedPassword,
      image: imageUrl,
      isVerified,
      verifiedAt,
    });

    const token = jwt.sign(
      { id: company._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const companyData = company.toObject();
    delete companyData.password;

    res.status(201).json({
      success: true,
      message: isVerified
        ? "Company Registered & Auto-Verified Successfully! 🎉"
        : "Company Registered Successfully. Verification Pending.",
      token,
      company: companyData,
    });

  } catch (error) {
    console.error("Register Company Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Registration failed",
    });
  }
};

// ==========================================
// Login Company
// ==========================================
export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const company = await Company.findOne({ email });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    const isMatch = await bcrypt.compare(password, company.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      { id: company._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const companyData = company.toObject();
    delete companyData.password;

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      company: companyData,
    });

  } catch (error) {
    console.error("Login Company Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Get Company Profile Data
// ==========================================
export const getCompanyData = async (req, res) => {
  try {
    const companyId = req.companyId;

    const company = await Company.findById(companyId).select("-password");

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company profile not found",
      });
    }

    res.status(200).json({
      success: true,
      company,
    });

  } catch (error) {
    console.error("Get Company Data Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Update Company Logo
// ==========================================
export const updateCompanyLogo = async (req, res) => {
  try {
    const companyId = req.companyId;
    const imageFile = req.file;

    if (!imageFile) {
      return res.status(400).json({
        success: false,
        message: "Please select an image file to upload",
      });
    }

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "company_logos",
          public_id: `logo_${companyId}_${Date.now()}`,
          resource_type: "image",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(imageFile.buffer);
    });

    company.image = uploadResult.secure_url;
    await company.save();

    const companyData = company.toObject();
    delete companyData.password;

    res.status(200).json({
      success: true,
      message: "Company logo updated successfully",
      image: company.image,
      company: companyData,
    });

  } catch (error) {
    console.error("Update Company Logo Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update company logo",
    });
  }
};

// ==========================================
// Verify / Toggle Company Status (Admin API)
// ==========================================
export const verifyCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findById(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    company.isVerified = !company.isVerified;
    company.verifiedAt = company.isVerified ? new Date() : null;

    await company.save();

    res.status(200).json({
      success: true,
      message: `Company ${company.name} verification status updated to ${company.isVerified}`,
      company,
    });

  } catch (error) {
    console.error("Verify Company Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};