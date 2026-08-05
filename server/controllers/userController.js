import User from "../models/User.js";
import { v2 as cloudinary } from "cloudinary";

// ==========================
// Sync User (Clerk to MongoDB)
// ==========================
export const syncUser = async (req, res) => {
  try {
    const { clerkId, name, email, image } = req.body;

    if (!clerkId || !email) {
      return res.status(400).json({
        success: false,
        message: "Missing Required Fields",
      });
    }

    let user = await User.findOne({ clerkId });

    if (!user) {
      user = await User.create({
        clerkId,
        name,
        email,
        image,
        resume: "",
        location: "",
        skills: [],
      });

      console.log("✅ New User Created");
    } else {
      user.name = name;
      user.email = email;
      user.image = image;

      await user.save();

      console.log("✅ User Updated");
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.error("Sync User Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get User Data by Clerk ID
// ==========================
export const getUserData = async (req, res) => {
  try {
    const { clerkId } = req.params;

    if (!clerkId) {
      return res.status(400).json({
        success: false,
        message: "Clerk ID is required",
      });
    }

    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get User Data Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Resume (Cloudinary Upload)
// ==========================
export const updateResume = async (req, res) => {
  try {
    const { clerkId } = req.body;
    const resumeFile = req.file;

    if (!clerkId) {
      return res.status(400).json({
        success: false,
        message: "Clerk ID is required",
      });
    }

    if (!resumeFile) {
      return res.status(400).json({
        success: false,
        message: "Please select a PDF resume file",
      });
    }

    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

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
          resource_type: "raw",
          folder: "resumes",
          public_id: `resume_${clerkId}_${Date.now()}`,
          format: "pdf",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary Upload Stream Error:", error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      uploadStream.end(resumeFile.buffer);
    });

    user.resume = uploadResult.secure_url;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Resume uploaded successfully",
      resume: user.resume,
      user,
    });

  } catch (error) {
    console.error("Update Resume Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload resume. Please try again.",
    });
  }
};

// ==========================
// Update Candidate Skills
// ==========================
export const updateUserSkills = async (req, res) => {
  try {
    const { clerkId, skills } = req.body;

    if (!clerkId) {
      return res.status(400).json({
        success: false,
        message: "Clerk ID is required",
      });
    }

    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let skillsArray = [];
    if (Array.isArray(skills)) {
      skillsArray = skills.map((s) => String(s).trim()).filter(Boolean);
    } else if (typeof skills === "string") {
      skillsArray = skills.split(",").map((s) => s.trim()).filter(Boolean);
    }

    user.skills = skillsArray;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Candidate skills updated successfully",
      skills: user.skills,
      user,
    });

  } catch (error) {
    console.error("Update Skills Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update skills",
    });
  }
};