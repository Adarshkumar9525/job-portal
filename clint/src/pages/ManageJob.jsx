

import React, { useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import moment from "moment";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Loading from "../components/Loading";

const ManageJob = () => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchCompanyJobs = useCallback(async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("companyToken");

      const { data } = await axios.get(
        `${backendUrl}/api/jobs/company`,
        {
          headers: {
            token,
          },
        }
      );

      if (data.success) {
        setJobs(data.jobs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch jobs."
      );
    } finally {
      setLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchCompanyJobs();
  }, [fetchCompanyJobs]);

  const deleteJob = async (id) => {
    if (deletingId) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const token = localStorage.getItem("companyToken");

      if (!token) {
     toast.error("Please login again.");
     navigate("/login");
     return;
}
      const { data } = await axios.delete(
        `${backendUrl}/api/jobs/${id}`,
        {
          headers: {
            token,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);

        setJobs((prev) =>
          prev.filter((job) => job._id !== id)
        );
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Delete failed."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-4 md:p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Manage Jobs
        </h2>

        <button
          onClick={() => navigate("/dashboard/add-job")}
          className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded transition"
        >
          Add New Job
        </button>

      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">

        <table className="w-full text-sm">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3">#</th>
              <th className="p-3 text-left">Job Title</th>
              <th className="p-3 text-left">Posted</th>
              <th className="p-3 text-left">Location</th>
              <th className="p-3 text-center">Applicants</th>
              <th className="p-3 text-center">Visible</th>
              <th className="p-3 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {jobs.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="py-10 text-center text-gray-500"
                >
                  No jobs found.
                </td>
              </tr>
            ) : (
              jobs.map((job, index) => (
                <tr
                  key={job._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3">{index + 1}</td>

                  <td className="p-3 font-medium">
                    {job.title}
                  </td>

                  <td className="p-3">
                    {moment(job.createdAt).format("DD MMM YYYY")}
                  </td>

                  <td className="p-3">
                    {job.location}
                  </td>

                  <td className="text-center p-3">
                    {job.applicants?.length ?? 0}
                  </td>

                  <td className="text-center p-3">
                    <input
                      type="checkbox"
                      checked={job.visible ?? true}
                      readOnly
                      className="accent-blue-600"
                    />
                  </td>

                  <td className="text-center p-3">
<div className="flex justify-center gap-2">

  <button
    onClick={() => navigate(`/dashboard/edit-job/${job._id}`)}
    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
  >
    Edit
  </button>

  <button
    disabled={deletingId === job._id}
    onClick={() => deleteJob(job._id)}
    className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-3 py-1 rounded transition"
  >
    {deletingId === job._id
      ? "Deleting..."
      : "Delete"}
  </button>

</div>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ManageJob;