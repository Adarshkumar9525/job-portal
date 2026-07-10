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
        placeholder: "Update job description...",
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
          "Unable to load job."
      );
    } finally {
      setLoading(false);
    }
  };
  // ==========================
// Update Job
// ==========================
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
    return toast.error("Please fill all fields.");
  }

  // Description validation
  if (plainText.length < 30) {
    return toast.error(
      "Job description must be at least 30 characters."
    );
  }

  // Salary validation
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

    toast.success(data.message);

    // Refresh recruiter jobs
    await fetchJobs();

    // Redirect
    navigate("/dashboard/manage-job");
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Unable to update job."
    );
  } finally {
    setSaving(false);
  }
};
if (loading) {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <p className="text-lg font-medium">Loading job...</p>
    </div>
  );
}

return (
  <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
    <h2 className="text-2xl font-bold mb-6">
      Edit Job
    </h2>

    {/* Job Title */}
    <div className="mb-6">
      <label className="font-semibold mb-2 block">
        Job Title
      </label>

      <input
        type="text"
        maxLength={120}
        className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
    </div>

    {/* Description */}
    <div className="mb-6">
      <label className="font-semibold mb-2 block">
        Job Description
      </label>

      <div
        ref={editorRef}
        className="border rounded min-h-[180px]"
      />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      {/* Category */}
      <div>
        <label className="font-semibold mb-2 block">
          Category
        </label>

        <select
          className="w-full border rounded px-3 py-2"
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
        <label className="font-semibold mb-2 block">
          Location
        </label>

        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      {/* Experience */}
      <div>
        <label className="font-semibold mb-2 block">
          Experience Level
        </label>

        <select
          className="w-full border rounded px-3 py-2"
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

      {/* Salary */}
      <div>
        <label className="font-semibold mb-2 block">
          Annual Salary (₹)
        </label>

        <input
          type="number"
          min="1"
          className="w-full border rounded px-3 py-2"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      </div>

    </div>

    <div className="flex gap-4 mt-8">

      <button
        onClick={updateJob}
        disabled={saving}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded transition"
      >
        {saving ? "Updating..." : "Update Job"}
      </button>

      <button
        onClick={() => navigate("/dashboard/manage-job")}
        className="bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded transition"
      >
        Cancel
      </button>

    </div>
  </div>
);

};

export default EditJob;