import React, {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { toast } from "react-toastify";

import { AppContext } from "../context/AppContext";
import { JobCategories } from "../assets/assets";
import Loading from "../components/Loading";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { backendUrl, fetchJobs } = useContext(AppContext);

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("Fresher");
  const [salary, setSalary] = useState("");

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Update detailed job description...",
      });
    }
  }, []);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const token = localStorage.getItem("companyToken");

      if (!token) {
        toast.error("Please login again.");
        navigate("/");
        return;
      }

      const { data } = await axios.get(
        `${backendUrl}/api/jobs/${id}`,
        {
          headers: {
            token,
          },
        }
      );

      if (!data.success) {
        toast.error(data.message);
        return;
      }

      const job = data.job;

      setTitle(job.title);
      setLocation(job.location);
      setCategory(job.category);
      setLevel(job.level);
      setSalary(job.salary);

      if (quillRef.current) {
        quillRef.current.root.innerHTML = job.description;
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to load job details."
      );
    } finally {
      setLoading(false);
    }
  };

  const updateJob = async () => {
    if (saving) return;

    const description = quillRef.current?.root.innerHTML || "";
    const plainText = quillRef.current?.getText().trim() || "";

    // Required validation
    if (
      !title.trim() ||
      !plainText ||
      !location.trim() ||
      !category ||
      !level ||
      !salary
    ) {
      return toast.error("Please fill in all required fields.");
    }

    if (plainText.length < 30) {
      return toast.error(
        "Job description must be at least 30 characters."
      );
    }

    if (Number(salary) <= 0) {
      return toast.error(
        "Salary must be greater than 0."
      );
    }

    try {
      const token = localStorage.getItem("companyToken");

      if (!token) {
        toast.error("Please login again.");
        navigate("/");
        return;
      }

      setSaving(true);

      const { data } = await axios.put(
        `${backendUrl}/api/jobs/${id}`,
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
        toast.error(data.message);
        return;
      }

      toast.success(data.message || "Job updated successfully!");

      // Refresh recruiter jobs list
      await fetchJobs();

      // Redirect
      navigate("/dashboard/manage-job");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to update job posting."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/90">
      <div className="border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Edit Job Posting
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
          Update the information for this active job opportunity.
        </p>
      </div>

      {/* Job Title */}
      <div className="mb-6">
        <label htmlFor="jobTitleInput" className="font-semibold text-slate-700 text-sm mb-2 block">
          Job Title <span className="text-rose-500">*</span>
        </label>
        <input
          id="jobTitleInput"
          type="text"
          maxLength={120}
          placeholder="e.g. Senior Full Stack React & Node Developer"
          className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Rich Text Description */}
      <div className="mb-6">
        <label className="font-semibold text-slate-700 text-sm mb-2 block">
          Job Description <span className="text-rose-500">*</span>
        </label>
        <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <div
            ref={editorRef}
            className="bg-white min-h-[220px] text-sm text-slate-800"
          />
        </div>
      </div>

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Category */}
        <div>
          <label htmlFor="categorySelect" className="font-semibold text-slate-700 text-sm mb-2 block">
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="categorySelect"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 bg-white outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
          <label htmlFor="locationInput" className="font-semibold text-slate-700 text-sm mb-2 block">
            Location <span className="text-rose-500">*</span>
          </label>
          <input
            id="locationInput"
            type="text"
            placeholder="e.g. Bangalore, Remote, California"
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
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
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100">
        <button
          onClick={updateJob}
          disabled={saving}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm px-8 py-3 rounded-xl shadow-xs transition active:scale-95 flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Updating Job...</span>
            </>
          ) : (
            <span>Save Job Changes</span>
          )}
        </button>

        <button
          onClick={() => navigate("/dashboard/manage-job")}
          disabled={saving}
          className="w-full sm:w-auto border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3 rounded-xl transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditJob;