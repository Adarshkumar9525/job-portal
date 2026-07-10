

// import Job from "../models/Job.js";
// import User from "../models/User.js";
// import JobApplication from "../models/JobApplication.js";

// // ==========================
// // Apply Job
// // ==========================
// export const applyJob = async (req, res) => {
//   try {
//     console.log("BODY:", req.body);

//     const { jobId, clerkId } = req.body;

//     if (!jobId || !clerkId) {
//       return res.status(400).json({
//         success: false,
//         message: "Job Id and Clerk Id are required",
//       });
//     }

//     const job = await Job.findById(jobId);

//     if (!job) {
//       return res.status(404).json({
//         success: false,
//         message: "Job not found",
//       });
//     }

//     const user = await User.findOne({ clerkId });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     const alreadyApplied = await JobApplication.findOne({
//       job: jobId,
//       user: user._id,
//     });

//     if (alreadyApplied) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already applied for this job",
//       });
//     }

//     const application = await JobApplication.create({
//       job: jobId,
//       user: user._id,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Application submitted successfully",
//       application,
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // ==========================
// // User Applications
// // ==========================
// export const getUserApplications = async (req, res) => {
//   try {
//     const { clerkId } = req.params;

//     const user = await User.findOne({ clerkId });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     const applications = await JobApplication.find({
//       user: user._id,
//     })
//       .populate({
//         path: "job",
//         populate: {
//           path: "company",
//         },
//       })
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       applications,
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // ==========================
// // Company Applications
// // ==========================
// export const getCompanyApplications = async (req, res) => {
//   try {
//     const jobs = await Job.find({
//       company: req.companyId,
//     });

//     const jobIds = jobs.map((job) => job._id);

//     const applications = await JobApplication.find({
//       job: { $in: jobIds },
//     })
//       .populate("user")
//       .populate({
//         path: "job",
//         populate: {
//           path: "company",
//         },
//       })
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       applications,
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // ==========================
// // Update Application Status
// // ==========================
// export const updateApplicationStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({
//         success: false,
//         message: "Status is required",
//       });
//     }

//     const application = await JobApplication.findById(id);

//     if (!application) {
//       return res.status(404).json({
//         success: false,
//         message: "Application not found",
//       });
//     }

//     application.status = status;

//     await application.save();

//     return res.status(200).json({
//       success: true,
//       message: "Application status updated successfully",
//       application,
//     });
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// ==========================
// Apply Job
// ==========================









// import mongoose from "mongoose";
// import Job from "../models/Job.js";
// import User from "../models/User.js";
// import JobApplication from "../models/JobApplication.js";

// // ==========================
// // Apply Job
// // ==========================
// export const applyJob = async (req, res) => {
//   try {
//     console.log("BODY:", req.body);

//     const { jobId, clerkId } = req.body;

//     // ✅ Debug Logs
//     console.log("Job ID:", jobId);
//     console.log("Clerk ID:", clerkId);
//     console.log(
//       "Valid ObjectId:",
//       mongoose.Types.ObjectId.isValid(jobId)
//     );

//     if (!jobId || !clerkId) {
//       return res.status(400).json({
//         success: false,
//         message: "Job Id and Clerk Id are required",
//       });
//     }

//     const job = await Job.findById(jobId);

//     console.log("Found Job:", job);

//     if (!job) {
//       return res.status(404).json({
//         success: false,
//         message: "Job not found",
//       });
//     }

//     const user = await User.findOne({ clerkId });

//     console.log("Found User:", user);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     const alreadyApplied = await JobApplication.findOne({
//       job: jobId,
//       user: user._id,
//     });

//     console.log("Already Applied:", alreadyApplied);

//     if (alreadyApplied) {
//       return res.status(400).json({
//         success: false,
//         message: "You have already applied for this job",
//       });
//     }

//     const application = await JobApplication.create({
//       job: jobId,
//       user: user._id,
//     });

//     console.log("Application Created:", application);

//     return res.status(201).json({
//       success: true,
//       message: "Application submitted successfully",
//       application,
//     });
//   } catch (error) {
//     console.log("Apply Job Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };




import mongoose from "mongoose";
import Job from "../models/Job.js";
import User from "../models/User.js";
import JobApplication from "../models/JobApplication.js";

// ==========================
// Apply Job
// ==========================
export const applyJob = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { jobId, clerkId } = req.body;

    console.log("Job ID:", jobId);
    console.log("Clerk ID:", clerkId);
    console.log(
      "Valid ObjectId:",
      mongoose.Types.ObjectId.isValid(jobId)
    );

    if (!jobId || !clerkId) {
      return res.status(400).json({
        success: false,
        message: "Job Id and Clerk Id are required",
      });
    }

    const job = await Job.findById(jobId);

    console.log("Found Job:", job);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const user = await User.findOne({ clerkId });

    console.log("Found User:", user);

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

    console.log("Already Applied:", alreadyApplied);

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    const application = await JobApplication.create({
      job: jobId,
      user: user._id,
    });

    console.log("Application Created:", application);

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    console.log("Apply Job Error:", error);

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
    console.log("Get User Applications Error:", error);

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
    console.log("Company ID:", req.companyId);

    const jobs = await Job.find({
      company: req.companyId,
    });

    console.log("Company Jobs:", jobs);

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

    console.log("Applications:", applications);

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.log("Get Company Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Application Status
// ==========================
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    console.log("Application ID:", id);
    console.log("Status:", status);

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

    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    console.log("Update Status Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};