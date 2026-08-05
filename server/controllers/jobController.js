
import mongoose from "mongoose";
import Job from "../models/Job.js";
import User from "../models/User.js";

// ==========================
// Add Job
// ==========================
export const addJob = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      category,
      level,
      salary,
    } = req.body;

    // Check authenticated company
    if (!req.companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized company.",
      });
    }

    // Required field validation
    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      !category?.trim() ||
      !level?.trim() ||
      salary === undefined ||
      salary === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Description validation
    const plainDescription = description.replace(/<[^>]*>/g, "").trim();

    if (plainDescription.length < 30) {
      return res.status(400).json({
        success: false,
        message: "Job description must be at least 30 characters.",
      });
    }

    // Salary validation
    if (Number(salary) <= 0 || Number.isNaN(Number(salary))) {
      return res.status(400).json({
        success: false,
        message: "Salary must be greater than zero.",
      });
    }

    // Allowed experience levels
    const allowedLevels = [
      "Internship",
      "Fresher",
      "Junior",
      "Mid Level",
      "Senior",
    ];

    if (!allowedLevels.includes(level.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience level.",
      });
    }

    // Create Job
    const job = await Job.create({
      company: req.companyId,
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
      category: category.trim(),
      level: level.trim(),
      salary: Number(salary),
    });

    return res.status(201).json({
      success: true,
      message: "Job added successfully.",
      job,
    });
  } catch (error) {
    console.error("========== ADD JOB ERROR ==========");
    console.error(error);

    // Mongoose Validation Error
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(
        (item) => item.message
      );

      return res.status(400).json({
        success: false,
        message: errors[0],
      });
    }

    // Duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate job entry.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error.",
    });
  }
};

// ==========================
// Get All Jobs
// ==========================
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("company", "name image email")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error("GET JOBS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch jobs.",
    });
  }
};


// ==========================
// Get Single Job
// ==========================
export const getSingleJob = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate Job ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job id.",
      });
    }

    // Check authentication
    if (!req.companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized company.",
      });
    }

    // Find recruiter's own job
    const job = await Job.findOne({
      _id: id,
      company: req.companyId,
    }).lean();

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    return res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("GET SINGLE JOB ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch job.",
    });
  }
};



// ==========================
// Update Job
// ==========================
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      location,
      category,
      level,
      salary,
    } = req.body;

    // Validate Job ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job id.",
      });
    }

    // Authentication
    if (!req.companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized company.",
      });
    }

    // Required fields
    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      !category?.trim() ||
      !level?.trim() ||
      salary === undefined ||
      salary === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Description validation
    const plainDescription = description.replace(/<[^>]*>/g, "").trim();

    if (plainDescription.length < 30) {
      return res.status(400).json({
        success: false,
        message: "Job description must be at least 30 characters.",
      });
    }

    // Salary validation
    if (Number(salary) <= 0 || Number.isNaN(Number(salary))) {
      return res.status(400).json({
        success: false,
        message: "Salary must be greater than zero.",
      });
    }

    // Experience validation
    const allowedLevels = [
      "Internship",
      "Fresher",
      "Junior",
      "Mid Level",
      "Senior",
    ];

    if (!allowedLevels.includes(level.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience level.",
      });
    }

    // Verify ownership
    const job = await Job.findOne({
      _id: id,
      company: req.companyId,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    // Update fields
    job.title = title.trim();
    job.description = description.trim();
    job.location = location.trim();
    job.category = category.trim();
    job.level = level.trim();
    job.salary = Number(salary);

    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job updated successfully.",
      job,
    });
  } catch (error) {
    console.error("UPDATE JOB ERROR:", error);

    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(
        (item) => item.message
      );

      return res.status(400).json({
        success: false,
        message: errors[0],
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to update job.",
    });
  }
};
// ==========================
// Company Jobs
// ==========================
export const getCompanyJobs = async (req, res) => {
  try {
    if (!req.companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized company.",
      });
    }

    const jobs = await Job.find({
      company: req.companyId,
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error("COMPANY JOB ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch company jobs.",
    });
  }
};

// ==========================
// Delete Job
// ==========================
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job id.",
      });
    }

    const job = await Job.findOne({
      _id: id,
      company: req.companyId,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    await Job.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE JOB ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to delete job.",
    });
  }
};

// ==========================
// Calculate AI Skills Match Score
// ==========================
export const getMatchScore = async (req, res) => {
  try {
    const { id, clerkId } = req.params;

    if (!id || !clerkId) {
      return res.status(400).json({
        success: false,
        message: "Job ID and Clerk ID are required",
      });
    }

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const user = await User.findOne({ clerkId });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate profile not found",
      });
    }

    // Standard technology dictionary for keyword extraction
    const TECH_DICTIONARY = [
      "React", "Node.js", "Express", "MongoDB", "JavaScript", "TypeScript",
      "HTML", "CSS", "Tailwind", "Python", "Java", "C++", "SQL", "PostgreSQL",
      "Git", "Docker", "AWS", "Redux", "REST API", "GraphQL", "Frontend",
      "Backend", "Full Stack", "DevOps", "Next.js", "Vue", "Angular", "PHP"
    ];

    // Extract job required skills
    let jobSkills = (job.skills || []).map((s) => s.trim()).filter(Boolean);

    if (jobSkills.length === 0) {
      const fullText = `${job.title} ${job.category} ${job.description}`.toLowerCase();
      const extracted = TECH_DICTIONARY.filter((skill) =>
        fullText.includes(skill.toLowerCase())
      );

      if (extracted.length > 0) {
        jobSkills = extracted;
      } else {
        jobSkills = [job.category, ...job.title.split(" ")].filter((s) => s && s.length > 2);
      }
    }

    // Candidate skills
    const candidateSkillsRaw = user.skills || [];

    // Helper: Normalize string token
    const normalize = (str) =>
      str.toLowerCase().replace(/[^a-z0-9]/g, "");

    const candidateNormalized = candidateSkillsRaw.map(normalize);

    const matchedSkills = [];
    const missingSkills = [];

    jobSkills.forEach((skill) => {
      const normSkill = normalize(skill);
      const isMatch = candidateNormalized.some((cs) => {
        if (!cs) return false;
        return (
          cs.includes(normSkill) ||
          normSkill.includes(cs) ||
          (cs.length > 2 && normSkill.includes(cs))
        );
      });

      if (isMatch) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    });

    // Score Calculation Algorithm
    let matchScore = 0;

    if (candidateSkillsRaw.length === 0) {
      // Baseline score from profile completeness if candidate hasn't specified skills yet
      let baseScore = 50;
      if (user.resume) baseScore += 25; // Resume attached bonus
      if (user.location) baseScore += 10;
      matchScore = baseScore;
    } else {
      const totalJobSkills = jobSkills.length;
      if (totalJobSkills > 0) {
        const ratio = matchedSkills.length / totalJobSkills;
        matchScore = Math.min(
          100,
          Math.max(
            matchedSkills.length > 0 ? 60 : 35,
            Math.round(ratio * 100)
          )
        );
      } else {
        matchScore = 80;
      }
    }

    return res.status(200).json({
      success: true,
      matchScore,
      matchedSkills,
      missingSkills,
      jobSkills,
      candidateSkills: candidateSkillsRaw,
    });

  } catch (error) {
    console.error("Get Match Score Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
