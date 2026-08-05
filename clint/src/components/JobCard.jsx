import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const { appliedJobs } = useContext(AppContext);

  const isApplied = appliedJobs.includes(job._id);

  const handleNavigate = () => {
    navigate(`/apply-job/${job._id}`);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs card-hover-effect flex flex-col justify-between h-full relative group">
      
      {/* Top Header: Company Avatar & Job Title */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            <img
              className="w-12 h-12 rounded-xl object-contain border border-slate-100 p-1.5 bg-slate-50 shadow-xs"
              src={job.company?.image || assets.company_icon}
              alt={job.company?.name || "Company Logo"}
            />
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-800 group-hover:text-blue-600 transition-colors duration-200 line-clamp-1">
                {job.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <p className="text-xs font-semibold text-slate-500">
                  {job.company?.name || "Verified Employer"}
                </p>
                {job.company?.isVerified && (
                  <span className="bg-blue-100 text-blue-700 text-2xs font-extrabold px-1.5 py-0.5 rounded-full flex items-center gap-0.5" title="Verified Company">
                    ✓
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Applied Status Pill */}
          {isApplied && (
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-2xs">
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              Applied
            </span>
          )}
        </div>

        {/* Feature Badges: Location, Experience Level, Salary */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-indigo-50/80 text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-lg text-xs font-semibold">
            📍 {job.location}
          </span>

          <span className="inline-flex items-center gap-1 bg-amber-50/80 text-amber-800 border border-amber-200/60 px-2.5 py-1 rounded-lg text-xs font-semibold">
            🎯 {job.level}
          </span>

          {job.salary && (
            <span className="inline-flex items-center gap-1 bg-emerald-50/80 text-emerald-800 border border-emerald-200/60 px-2.5 py-1 rounded-lg text-xs font-semibold">
              💰 ₹{Number(job.salary).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Job Short Description */}
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4">
          {job.description
            ? job.description.replace(/<[^>]*>?/gm, "").slice(0, 160)
            : "No description provided for this position."}
        </p>
      </div>

      {/* Card Footer: Date & Action Buttons */}
      <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
        {job.createdAt && (
          <p className="text-2xs text-slate-400 font-medium">
            Posted {new Date(job.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        )}

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleNavigate}
            disabled={isApplied}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs ${
              isApplied
                ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white active:scale-98 shadow-blue-500/10"
            }`}
          >
            {isApplied ? "Already Applied" : "Apply Now"}
          </button>

          <button
            onClick={handleNavigate}
            className="flex-1 py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 text-center"
          >
            Learn More
          </button>
        </div>
      </div>

    </div>
  );
};

export default JobCard;