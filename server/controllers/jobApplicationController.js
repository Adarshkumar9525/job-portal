import mongoose from "mongoose";
import Job from "../models/Job.js";
import User from "../models/User.js";
import Company from "../models/Company.js";
import JobApplication from "../models/JobApplication.js";

// ==========================
// Apply Job
// ==========================
export const applyJob = async (req, res) => {
  try {
    const { jobId, clerkId } = req.body;

    if (!jobId || !clerkId) {
      return res.status(400).json({
        success: false,
        message: "Job Id and Clerk Id are required",
      });
    }

    const job = await Job.findById(jobId);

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
        message: "User not found",
      });
    }

    const alreadyApplied = await JobApplication.findOne({
      job: jobId,
      user: user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    const application = await JobApplication.create({
      job: jobId,
      user: user._id,
      status: "Pending",
      statusHistory: [
        {
          status: "Applied",
          updatedAt: new Date(),
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    console.error("Apply Job Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// User Applications
// ==========================
export const getUserApplications = async (req, res) => {
  try {
    const { clerkId } = req.params;

    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const applications = await JobApplication.find({
      user: user._id,
    })
      .populate({
        path: "job",
        populate: {
          path: "company",
        },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get User Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Company Applications
// ==========================
export const getCompanyApplications = async (req, res) => {
  try {
    const jobs = await Job.find({
      company: req.companyId,
    });

    const jobIds = jobs.map((job) => job._id);

    const applications = await JobApplication.find({
      job: { $in: jobIds },
    })
      .populate("user")
      .populate({
        path: "job",
        populate: {
          path: "company",
        },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get Company Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Application Status (with Status History Tracking)
// ==========================
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const application = await JobApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    application.status = status;

    if (!application.statusHistory) {
      application.statusHistory = [];
    }

    // Append new status event to statusHistory tracking array
    application.statusHistory.push({
      status,
      updatedAt: new Date(),
    });

    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    console.error("Update Status Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};