import React, { useContext, useEffect, useState, useCallback, useMemo } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import Loading from "../components/Loading";

const ViewApplications = () => {
  const { getCompanyApplications, updateApplicationStatus } = useContext(AppContext);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getCompanyApplications();
      if (res.success) {
        setApplications(res.applications || []);
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Failed to fetch candidate applications.");
    } finally {
      setLoading(false);
    }
  }, [getCompanyApplications]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const changeStatus = async (id, status) => {
    if (updatingId) return;

    try {
      setUpdatingId(id);
      const res = await updateApplicationStatus(id, status);

      if (res.success) {
        toast.success(res.message || `Application ${status.toLowerCase()} successfully`);

        // Optimistic State Update
        setApplications((prev) =>
          prev.map((item) =>
            item._id === id ? { ...item, status } : item
          )
        );
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Unable to update application status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Safe Resume Opener (prevents React Router route mismatch)
  const openCandidateResume = (url) => {
    if (!url) {
      toast.error("No candidate resume PDF available.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const filteredApplications = useMemo(() => {
    if (filterStatus === "All") return applications;
    return applications.filter((app) => app.status === filterStatus);
  }, [applications, filterStatus]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Candidate Applications ({filteredApplications.length})
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Review, accept, or reject candidate job applications.
          </p>
        </div>

        {/* Filter by Status Pills */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-2xs">
          {["All", "Pending", "Accepted", "Rejected"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                filterStatus === st
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Applications Content */}
      {filteredApplications.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/90 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
            📋
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">No Applications Match Filter</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            {filterStatus === "All"
              ? "Candidates haven't submitted any applications for your posted jobs yet."
              : `No applications with status "${filterStatus}".`}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Card Stack (< md) */}
          <div className="md:hidden space-y-4">
            {filteredApplications.map((applicant, index) => (
              <div
                key={applicant._id}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 bg-slate-50"
                      src={applicant.user?.image || assets.profile_img}
                      alt={applicant.user?.name || "Candidate Profile"}
                    />
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">
                        {applicant.user?.name || "Candidate"}
                      </h3>
                      <p className="text-2xs text-slate-400 font-semibold">
                        Applicant #{index + 1}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      applicant.status === "Accepted"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : applicant.status === "Rejected"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {applicant.status}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1.5">
                  <div>
                    <span className="font-semibold text-slate-700">Applied Position:</span>{" "}
                    <span className="text-slate-900 font-bold">{applicant.job?.title || "N/A"}</span>
                  </div>
                  {applicant.user?.skills?.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap pt-1">
                      <span className="font-semibold text-slate-700">Skills:</span>
                      {applicant.user.skills.map((sk) => (
                        <span key={sk} className="bg-blue-50 text-blue-700 text-3xs font-bold px-2 py-0.5 rounded-full border border-blue-200">
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  {applicant.user?.resume ? (
                    <button
                      type="button"
                      onClick={() => openCandidateResume(applicant.user.resume)}
                      className="inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
                    >
                      <span>View Resume PDF</span>
                      <img src={assets.resume_download_icon} className="w-3.5 h-3.5" alt="" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400 font-medium">No Resume Attached</span>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      disabled={updatingId === applicant._id || applicant.status === "Accepted"}
                      onClick={() => changeStatus(applicant._id, "Accepted")}
                      className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition"
                    >
                      Accept
                    </button>

                    <button
                      disabled={updatingId === applicant._id || applicant.status === "Rejected"}
                      onClick={() => changeStatus(applicant._id, "Rejected")}
                      className="bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (>= md) */}
          <div className="hidden md:block bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-xs tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Candidate</th>
                  <th className="px-5 py-4">Applied Position</th>
                  <th className="px-5 py-4">Candidate Skills</th>
                  <th className="px-5 py-4 text-center">Resume</th>
                  <th className="px-5 py-4 text-center">Status</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredApplications.map((applicant, index) => (
                  <tr key={applicant._id} className="hover:bg-slate-50/80 transition">
                    <td className="px-5 py-4 font-bold text-slate-400">{index + 1}</td>
                    
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 bg-slate-50"
                          src={applicant.user?.image || assets.profile_img}
                          alt={applicant.user?.name || "Candidate"}
                        />
                        <span className="font-bold text-slate-900">
                          {applicant.user?.name || "Unknown User"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {applicant.job?.title || "-"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {applicant.user?.skills?.length > 0 ? (
                          applicant.user.skills.slice(0, 4).map((sk) => (
                            <span key={sk} className="bg-blue-50 text-blue-700 text-3xs font-semibold px-2 py-0.5 rounded-full border border-blue-200">
                              {sk}
                            </span>
                          ))
                        ) : (
                          <span className="text-2xs text-slate-400 italic">No skills listed</span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-center">
                      {applicant.user?.resume ? (
                        <button
                          type="button"
                          onClick={() => openCandidateResume(applicant.user.resume)}
                          className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 hover:text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer"
                        >
                          <span>Resume PDF</span>
                          <img src={assets.resume_download_icon} className="w-3.5 h-3.5" alt="" />
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 font-medium">No Resume</span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          applicant.status === "Accepted"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : applicant.status === "Rejected"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {applicant.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          disabled={updatingId === applicant._id || applicant.status === "Accepted"}
                          onClick={() => changeStatus(applicant._id, "Accepted")}
                          className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition"
                        >
                          Accept
                        </button>

                        <button
                          disabled={updatingId === applicant._id || applicant.status === "Rejected"}
                          onClick={() => changeStatus(applicant._id, "Rejected")}
                          className="bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition"
                        >
                          Reject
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

export default ViewApplications;