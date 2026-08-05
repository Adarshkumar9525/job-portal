import React, { useContext, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import kconvert from "k-convert";
import moment from "moment";
import JobCard from "../components/JobCard";
import { useUser, useClerk } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import axios from "axios";

const ApplyJob = () => {
  const { id } = useParams();

  const [jobData, setJobData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [matchData, setMatchData] = useState(null);
  const [fetchingMatch, setFetchingMatch] = useState(false);

  const {
    jobs,
    applyJob,
    appliedJobs,
    fetchAppliedJobs,
    backendUrl,
  } = useContext(AppContext);

  const { user } = useUser();
  const { openSignIn } = useClerk();

  useEffect(() => {
    if (!jobs.length) return;

    const job = jobs.find((item) => item._id === id);
    if (job) {
      setJobData(job);
    } else {
      setJobData(null);
    }
  }, [id, jobs]);

  // Fetch AI Match Score when user and jobData are available
  useEffect(() => {
    const fetchMatchScore = async () => {
      if (!user || !jobData?._id) return;

      try {
        setFetchingMatch(true);
        const { data } = await axios.get(
          `${backendUrl}/api/jobs/${jobData._id}/match/${user.id}`
        );

        if (data.success) {
          setMatchData(data);
        }
      } catch (error) {
        console.error("Fetch Match Score Error:", error);
      } finally {
        setFetchingMatch(false);
      }
    };

    fetchMatchScore();
  }, [user, jobData, backendUrl]);

  const moreJobs = useMemo(() => {
    if (!jobData) return [];

    return jobs
      .filter(
        (job) =>
          job._id !== jobData._id &&
          job.company?._id === jobData.company?._id
      )
      .slice(0, 4);
  }, [jobs, jobData]);

  const handleApply = async () => {
    if (loading) return;

    if (!user) {
      openSignIn();
      return;
    }

    if (!jobData) {
      toast.error("Job not found.");
      return;
    }

    if (appliedJobs.includes(jobData._id)) {
      toast.info("You have already applied for this job.");
      return;
    }

    try {
      setLoading(true);

      const res = await applyJob(jobData._id, user.id);

      if (res?.success) {
        toast.success(
          res.message || "Application submitted successfully! 🎉"
        );
        await fetchAppliedJobs(user.id);
      } else {
        toast.error(res?.message || "Unable to apply.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!jobs.length) {
    return <Loading />;
  }

  if (!jobData) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold text-slate-800">
            Job not found
          </h2>
          <p className="mt-3 text-slate-500">
            This job may have been removed or the link is invalid.
          </p>
        </div>
      </>
    );
  }

  // Determine Match Score Badge Colors
  const score = matchData?.matchScore ?? 0;
  const scoreColor =
    score >= 70
      ? "bg-emerald-600 border-emerald-500 text-white"
      : score >= 40
      ? "bg-amber-500 border-amber-400 text-white"
      : "bg-rose-600 border-rose-500 text-white";

  return (
    <>
      <Navbar />

      <div className="min-h-screen container mx-auto px-4 2xl:px-20 py-8 bg-slate-50">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">

          {/* Job Banner Container */}
          <div className="flex flex-wrap items-center md:justify-between gap-6 px-6 md:px-12 py-10 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white">

            <div className="flex flex-col md:flex-row items-center gap-5">
              <img
                className="h-24 w-24 object-contain bg-white p-3 rounded-2xl border border-white/20 shadow-md"
                src={jobData.company?.image || assets.company_icon}
                alt={jobData.company?.name || "Company Logo"}
              />

              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
                  {jobData.title}
                </h1>

                <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-3 text-slate-300 text-sm">
                  
                  {/* Company Name with Verification Badge */}
                  <span className="flex items-center gap-1.5 font-semibold text-white">
                    <img className="w-4 h-4 opacity-80" src={assets.suitcase_icon} alt="" />
                    <span>{jobData.company?.name}</span>
                    {jobData.company?.isVerified && (
                      <span className="bg-blue-500 text-white text-2xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5 font-bold shadow-2xs" title="Verified Company">
                        ✓ Verified
                      </span>
                    )}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <img className="w-4 h-4 opacity-80" src={assets.location_icon} alt="" />
                    {jobData.location}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <img className="w-4 h-4 opacity-80" src={assets.person_icon} alt="" />
                    {jobData.level}
                  </span>

                  <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                    <img className="w-4 h-4 opacity-80" src={assets.money_icon} alt="" />
                    CTC: {kconvert.convertTo(jobData.salary)}
                  </span>
                </div>
              </div>
            </div>

            {/* Apply & Match Score Badge */}
            <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto">
              {/* Match Score Badge (If User Logged In) */}
              {user && matchData && (
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15 shadow-inner">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm border-2 ${scoreColor}`}>
                    {score}%
                  </div>
                  <div className="text-left text-xs">
                    <p className="font-bold text-white">AI Match Score</p>
                    <p className="text-2xs text-slate-300">
                      {score >= 70 ? "Great Match! 🔥" : score >= 40 ? "Good Fit 👍" : "Low Match ⚠️"}
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={handleApply}
                disabled={loading || appliedJobs.includes(jobData._id)}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition duration-200 active:scale-98 ${
                  appliedJobs.includes(jobData._id)
                    ? "bg-emerald-600 text-white cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {loading
                  ? "Submitting..."
                  : appliedJobs.includes(jobData._id)
                  ? "✓ Application Submitted"
                  : "Apply Now"}
              </button>

              <p className="text-2xs text-slate-400">
                Posted {moment(jobData.createdAt).fromNow()}
              </p>
            </div>

          </div>

          {/* Missing Skills Warning Card */}
          {user && matchData && matchData.missingSkills?.length > 0 && (
            <div className="mx-6 md:mx-12 mt-6 p-4 bg-amber-50 border border-amber-200/80 rounded-2xl text-xs text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">💡</span>
                <div>
                  <strong className="font-bold text-amber-900">Improve your Match Score!</strong>
                  <p className="text-amber-800 mt-0.5">
                    Add these required skills to your profile:{" "}
                    <span className="font-bold underline">{matchData.missingSkills.join(", ")}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Main Body */}
          <div className="flex flex-col lg:flex-row gap-10 p-6 md:p-12">

            <div className="w-full lg:w-2/3">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
                Job Description
              </h2>

              <div
                className="rich-text text-slate-700 leading-relaxed text-sm sm:text-base
                [&>p]:mb-4
                [&>ul]:list-disc [&>ul]:ml-6 [&>ul]:mb-4
                [&>ol]:list-decimal [&>ol]:ml-6 [&>ol]:mb-4
                [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-3
                [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-3
                [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-2"
                dangerouslySetInnerHTML={{
                  __html: jobData.description,
                }}
              />

              <div className="pt-8 border-t border-slate-100 mt-8">
                <button
                  onClick={handleApply}
                  disabled={loading || appliedJobs.includes(jobData._id)}
                  className={`px-8 py-3.5 rounded-xl font-bold text-sm transition ${
                    appliedJobs.includes(jobData._id)
                      ? "bg-emerald-600 text-white cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                  }`}
                >
                  {loading
                    ? "Submitting..."
                    : appliedJobs.includes(jobData._id)
                    ? "✓ Application Submitted"
                    : "Apply Now"}
                </button>
              </div>
            </div>

            {/* Sidebar: More Jobs */}
            <div className="w-full lg:w-1/3">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                More jobs from {jobData.company?.name}
              </h2>

              {moreJobs.length ? (
                <div className="space-y-4">
                  {moreJobs.map((job) => (
                    <JobCard key={job._id} job={job} />
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-sm italic">
                  No other active job postings from this company.
                </p>
              )}
            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default ApplyJob;