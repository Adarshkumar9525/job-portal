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
      "Are you sure you want to delete this job posting?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const token = localStorage.getItem("companyToken");

      if (!token) {
        toast.error("Please login again.");
        navigate("/");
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
        toast.success(data.message || "Job deleted successfully");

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
    <div className="max-w-6xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Manage Posted Jobs
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            View, edit, and track active job listings for your company.
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard/add-job")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs hover:shadow-md transition active:scale-95 flex items-center gap-2"
        >
          <span>➕ Post New Job</span>
        </button>
      </div>

      {/* Main Content Area */}
      {jobs.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/90 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
            💼
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">No Jobs Posted Yet</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            You haven't created any job listings for your company. Start recruiting top talent today!
          </p>
          <button
            onClick={() => navigate("/dashboard/add-job")}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-xs transition"
          >
            Post Your First Job
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Card Layout (< md) */}
          <div className="md:hidden space-y-4">
            {jobs.map((job, index) => (
              <div
                key={job._id}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">
                      #{index + 1}
                    </span>
                    <h3 className="font-bold text-base text-slate-800 mt-0.5">
                      {job.title}
                    </h3>
                  </div>
                  <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200/60">
                    📍 {job.location}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-b border-slate-100 py-2">
                  <div>
                    <span className="font-semibold text-slate-700">Posted:</span>{" "}
                    {moment(job.createdAt).format("DD MMM YYYY")}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700">Applicants:</span>{" "}
                    <strong className="text-blue-600">{job.applicants?.length ?? 0}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-medium text-slate-600">
                    Visibility: {job.visible ?? true ? "🟢 Active" : "🔴 Hidden"}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/dashboard/edit-job/${job._id}`)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/80 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Edit
                    </button>

                    <button
                      disabled={deletingId === job._id}
                      onClick={() => deleteJob(job._id)}
                      className="bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 border border-red-200/80 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      {deletingId === job._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View (>= md) */}
          <div className="hidden md:block bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-xs tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Job Title</th>
                  <th className="px-5 py-4">Posted Date</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4 text-center">Applicants</th>
                  <th className="px-5 py-4 text-center">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {jobs.map((job, index) => (
                  <tr key={job._id} className="hover:bg-slate-50/80 transition">
                    <td className="px-5 py-4 font-bold text-slate-400">{index + 1}</td>
                    <td className="px-5 py-4 font-bold text-slate-800">{job.title}</td>
                    <td className="px-5 py-4 text-slate-500 font-medium">
                      {moment(job.createdAt).format("DD MMM YYYY")}
                    </td>
                    <td className="px-5 py-4 text-slate-600 font-medium">{job.location}</td>
                    <td className="px-5 py-4 text-center font-bold text-blue-600">
                      {job.applicants?.length ?? 0}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full">
                        Active
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => navigate(`/dashboard/edit-job/${job._id}`)}
                          className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/80 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                        >
                          Edit
                        </button>

                        <button
                          disabled={deletingId === job._id}
                          onClick={() => deleteJob(job._id)}
                          className="bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 border border-red-200/80 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                        >
                          {deletingId === job._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ManageJob;