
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

const ApplyJob = () => {
  const { id } = useParams();

  const [jobData, setJobData] = useState(null);
  const [loading, setLoading] = useState(false);

const {
  jobs,
  applyJob,
  appliedJobs,
  fetchAppliedJobs,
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

/// temporory
    console.log("JobData:", jobData);
console.log("Job ID:", jobData?._id);
console.log("User ID:", user?.id);
    if (loading) return;

    if (!user) {
      openSignIn();
      return;
    }

    if (!jobData) {
      toast.error("Job not found.");
      return;
    }
    // Already Applied
if (appliedJobs.includes(jobData._id)) {
  toast.info("You have already applied for this job.");
  return;
}

    try {
      setLoading(true);

      const res = await applyJob(jobData._id, user.id);

      if (res?.success) {
  toast.success(
    res.message || "Application submitted successfully."
  );

  await fetchAppliedJobs(user.id);
}
else {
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
          <h2 className="text-3xl font-bold text-gray-700">
            Job not found
          </h2>
          <p className="mt-3 text-gray-500">
            This job may have been removed or the link is invalid.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen container mx-auto px-4 2xl:px-20 py-10 bg-gray-50">
        <div className="bg-white rounded-lg">

          <div className="flex flex-wrap items-center md:justify-between gap-8 px-8 md:px-14 py-12 md:py-20 bg-sky-400 rounded-xl">

            <div className="flex flex-col md:flex-row items-center">

              <img
                className="h-24 w-24 object-contain bg-white p-4 rounded-lg border mr-0 md:mr-4 mb-4 md:mb-0"
                src={jobData.company?.image || assets.company_icon}
                alt={jobData.company?.name || "Company Logo"}
              />

              <div className="text-center md:text-left">

                <h1 className="text-3xl md:text-4xl font-semibold text-gray-800">
                  {jobData.title}
                </h1>

                <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-3 text-gray-700">

                  <span className="flex items-center gap-2">
                    <img
                      className="w-4"
                      src={assets.suitcase_icon}
                      alt=""
                    />
                    {jobData.company?.name}
                  </span>

                  <span className="flex items-center gap-2">
                    <img
                      className="w-4"
                      src={assets.location_icon}
                      alt=""
                    />
                    {jobData.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <img
                      className="w-4"
                      src={assets.person_icon}
                      alt=""
                    />
                    {jobData.level}
                  </span>

                  <span className="flex items-center gap-2">
                    <img
                      className="w-4"
                      src={assets.money_icon}
                      alt=""
                    />
                    CTC : {kconvert.convertTo(jobData.salary)}
                  </span>

                </div>

              </div>

            </div>

            <div className="flex flex-col items-center md:items-end">

              <button
                onClick={handleApply}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition"
              >
                {loading
  ? "Applying..."
  : appliedJobs.includes(jobData._id)
  ? "Already Applied"
  : "Apply Now"}
              </button>

              <p className="mt-2 text-gray-700">
                Posted {moment(jobData.createdAt).fromNow()}
              </p>

            </div>

          </div>

          <div className="flex flex-col lg:flex-row gap-10 mt-10">

            <div className="w-full lg:w-2/3">

              <h2 className="text-2xl font-bold mb-5">
                Job Description
              </h2>

              <div
                className="rich-text text-gray-700 leading-7
                [&>p]:mb-4
                [&>ul]:list-disc [&>ul]:ml-6
                [&>ol]:list-decimal [&>ol]:ml-6
                [&>h1]:text-2xl [&>h1]:font-semibold
                [&>h2]:text-xl [&>h2]:font-semibold
                [&>h3]:text-lg [&>h3]:font-semibold"
                dangerouslySetInnerHTML={{
                  __html: jobData.description,
                }}
              />

              <button
                onClick={handleApply}
               disabled={
  loading ||
  appliedJobs.includes(jobData._id)
}
                className="mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition"
              >
                {loading ? "Applying..." : "Apply Now"}
              </button>

            </div>

            <div className="w-full lg:w-1/3">

              <h2 className="text-xl font-semibold mb-5">
                More jobs from {jobData.company?.name}
              </h2>

              {moreJobs.length ? (
                moreJobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))
              ) : (
                <p className="text-gray-500">
                  No more jobs available.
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