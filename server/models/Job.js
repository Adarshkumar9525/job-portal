import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: [true, "Company is required"],
      index: true,
    },

    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
      index: true,
    },

    description: {
      type: String,
      required: [true, "Job description is required"],
      trim: true,
      minlength: [30, "Description must be at least 30 characters"],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [100, "Location cannot exceed 100 characters"],
      index: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      index: true,
    },

    level: {
      type: String,
      required: [true, "Experience level is required"],
      trim: true,
      enum: {
        values: [
          "Internship",
          "Fresher",
          "Junior",
          "Mid Level",
          "Senior",
        ],
        message: "Invalid experience level",
      },
    },

    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary cannot be negative"],
    },

    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for faster filtering
jobSchema.index({
  category: 1,
  location: 1,
  level: 1,
});

// Text index for search feature
jobSchema.index({
  title: "text",
  description: "text",
});

export default mongoose.model("Job", jobSchema);