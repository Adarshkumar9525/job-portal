import React, { useEffect, useState, useRef, useContext } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { AppContext } from "../context/AppContext";
import { JobCategories } from "../assets/assets";

const AddJob = () => {
  const { backendUrl, fetchJobs } = useContext(AppContext);
  const navigate = useNavigate();

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("Fresher");
  const [salary, setSalary] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write detailed job responsibilities, qualifications, and benefits...",
      });
    }

    return () => {
      quillRef.current = null;
    };
  }, []);

  const onSubmitHandler = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    const description = quillRef.current?.root.innerHTML || "";
    const plainText = quillRef.current?.getText().trim() || "";

    // Form validations
    if (
      !title.trim() ||
      !plainText ||
      !location.trim() ||
      !category ||
      !level ||
      !salary
    ) {
      return toast.error("Please fill in all required fields.", {
        position: "top-right",
      });
    }

    if (plainText.length < 30) {
      return toast.error("Job description must be at least 30 characters.", {
        position: "top-right",
      });
    }

    if (Number(salary) <= 0) {
      return toast.error("Salary must be greater than 0.", {
        position: "top-right",
      });
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("companyToken");

      if (!token) {
        toast.error("Please login again.", { position: "top-right" });
        return;
      }

      const { data } = await axios.post(
        `${backendUrl}/api/jobs/add`,
        {
          title: title.trim(),
          description,
          location: location.trim(),
          category,
          level,
          salary: Number(salary),
        },
        {
          headers: {
            token,
          },
        }
      );

      if (!data.success) {
        toast.error(data.message || "Failed to add job.", {
          position: "top-right",
        });
        return;
      }

      // Success Toast Notification
      toast.success(data.message || "Job posted successfully! 🎉", {
        position: "top-right",
        duration: 3500,
        icon: "✨",
        style: {
          background: "#10B981",
          color: "#FFFFFF",
          fontWeight: "600",
          borderRadius: "12px",
        },
      });

      // Refresh jobs list
      await fetchJobs();

      // Reset all form fields
      setTitle("");
      setLocation("");
      setCategory("");
      setLevel("Fresher");
      setSalary("");

      if (quillRef.current) {
        quillRef.current.setContents([]);
      }

      // Redirect to Manage Jobs page after 1.5 seconds
      setTimeout(() => {
        navigate("/dashboard/manage-job");
      }, 1500);

    } catch (error) {
      console.error("Add Job Error:", error);
      toast.error(
        error.response?.data?.message ||
          "Unable to add job. Please try again.",
        {
          position: "top-right",
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/90 transition-all duration-300"
    >
      <div className="border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <span>💼</span> Post New Job Opportunity
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
          Fill out position details to attract top talent to your team.
        </p>
      </div>

      {/* Job Title */}
      <div className="mb-6">
        <label htmlFor="titleInput" className="font-semibold text-slate-700 text-sm mb-2 block">
          Job Title <span className="text-rose-500">*</span>
        </label>
        <input
          id="titleInput"
          type="text"
          maxLength={120}
          autoFocus
          placeholder="e.g. Senior Frontend React Developer"
          className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      {/* Job Description */}
      <div className="mb-6">
        <label className="font-semibold text-slate-700 text-sm mb-2 block">
          Job Description <span className="text-rose-500">*</span>
        </label>
        <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <div
            ref={editorRef}
            className="bg-white min-h-[200px] text-sm text-slate-800"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Category */}
        <div>
          <label htmlFor="catSelect" className="font-semibold text-slate-700 text-sm mb-2 block">
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="catSelect"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 bg-white outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
            required
          >
            <option value="">Select Category</option>
            {JobCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="locInput" className="font-semibold text-slate-700 text-sm mb-2 block">
            Location <span className="text-rose-500">*</span>
          </label>
          <input
            id="locInput"
            type="text"
            maxLength={60}
            placeholder="e.g. Bangalore, Remote, California"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={loading}
            required
          />
        </div>

        {/* Experience Level */}
        <div>
          <label htmlFor="levelSelect" className="font-semibold text-slate-700 text-sm mb-2 block">
            Experience Level <span className="text-rose-500">*</span>
          </label>
          <select
            id="levelSelect"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 bg-white outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            disabled={loading}
          >
            <option value="Internship">Internship</option>
            <option value="Fresher">Fresher</option>
            <option value="Junior">Junior</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior">Senior</option>
          </select>
        </div>

        {/* Annual Salary */}
        <div>
          <label htmlFor="salaryInput" className="font-semibold text-slate-700 text-sm mb-2 block">
            Annual Salary (₹) <span className="text-rose-500">*</span>
          </label>
          <input
            id="salaryInput"
            type="number"
            min="1"
            placeholder="e.g. 1200000"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            disabled={loading}
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm px-8 py-3.5 rounded-xl shadow-xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>Publishing Position...</span>
            </>
          ) : (
            <span>Publish Job Listing</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default AddJob;