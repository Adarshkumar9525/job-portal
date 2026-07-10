
import React, { useEffect, useState, useRef, useContext } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import axios from "axios";
import { toast } from "react-toastify";

import { AppContext } from "../context/AppContext";
import { JobCategories } from "../assets/assets";

const AddJob = () => {
  const { backendUrl, fetchJobs } = useContext(AppContext);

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
        placeholder: "Write detailed job description...",
      });
    }

    return () => {
      quillRef.current = null;
    };
  }, []);

  const onSubmitHandler = async () => {
    if (loading) return;

    const description = quillRef.current?.root.innerHTML || "";
    const plainText = quillRef.current?.getText().trim() || "";
    // Minimum description length validation
if (plainText.length < 30) {
  return toast.error("Job description must be at least 30 characters.");
}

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

    if (Number(salary) <= 0) {
      return toast.error("Salary must be greater than 0.");
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("companyToken");


      // Check recruiter login
if (!token) {
  return toast.error("Please login again.");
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
        toast.error(data.message);
        return;
      }

      toast.success(data.message);

      await fetchJobs();

      setTitle("");
      setLocation("");
      setCategory("");
      setLevel("Fresher");
      setSalary("");

      if (quillRef.current) {
        quillRef.current.setContents([]);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to add job. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">

      <h2 className="text-2xl font-bold mb-6">
        Add New Job
      </h2>

      <div className="mb-6">
        <label className="font-semibold mb-2 block">
          Job Title
        </label>

        <input
          type="text"
          maxLength={120}
          autoFocus
          placeholder="e.g. MERN Stack Developer"
          className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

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

        <div>
          <label className="font-semibold mb-2 block">
            Location
          </label>

          <input
            type="text"
            maxLength={60}
            placeholder="Delhi"
            className="w-full border rounded px-3 py-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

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

        <div>
          <label className="font-semibold mb-2 block">
            Annual Salary (₹)
          </label>

          <input
            type="number"
            min="1"
            placeholder="500000"
            className="w-full border rounded px-3 py-2"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

      </div>

      <button
        onClick={onSubmitHandler}
        disabled={loading}
        className="mt-6 bg-black hover:bg-gray-900 disabled:bg-gray-500 disabled:cursor-not-allowed text-white px-8 py-3 rounded transition"
      >
        {loading ? "Adding Job..." : "Add Job"}
      </button>

    </div>
  );
};

export default AddJob;