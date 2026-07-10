

// import React from 'react'
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom'

// const JobCard = ({job}) => {

//     const navigate = useNavigate();

//   return (
//     <div className="border p-6 shadow rounded">
//         <div className="flex justify-between items-center">
//             <img className="h-8" src={assets.company_icon} alt="" />
//         </div>

//         <h4 className='font-medium text-xl mt-2'>{job.title}</h4>

//         <div className='flex items-center gap-3 mt-2 text-xs'>
//             <span className='bg-blue-50 border border-blue-200 px-4 py-1.5 rounded'>
//                 {job.location}
//             </span>

//             <span className='bg-red-50 border border-red-200 px-4 py-1.5 rounded'>
//                 {job.level}
//             </span>
//         </div>

//         <p className='text-gray-500 text-sm mt-4'
//         dangerouslySetInnerHTML={{__html:job.description.slice(0,150)}}></p>

//         <div className='mt-4 flex gap-4 text-sm '>

//             <button
//             onClick={()=>{navigate(`/apply-job/${job._id}`);scrollTo(0,0)}}
//             className='bg-blue-600 text-white px-4 py-1.5 rounded'>
//             Apply now
//             </button>

//             <button
//             onClick={()=>{navigate(`/apply-job/${job._id}`);scrollTo(0,0)}}
//             className='border border-gray-300 text-gray-700 px-4 py-1.5 rounded'>
//             Learn more
//             </button>

//         </div>
//     </div>
//   )
// }

// export default JobCard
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
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">

      {/* Company Logo & Name */}
      <div className="flex items-center gap-3">

        <img
          className="w-12 h-12 rounded-lg object-cover border"
          src={job.company?.image || assets.company_icon}
          alt={job.company?.name || "Company Logo"}
        />

        <div>
          <h3 className="font-semibold text-lg text-gray-800">
            {job.title}
          </h3>

          <p className="text-sm text-gray-500">
            {job.company?.name || "Company"}
          </p>
        </div>

      </div>

      {/* Applied Badge */}
      {isApplied && (
        <div className="mt-4">
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            ✓ Applied
          </span>
        </div>
      )}

      {/* Job Details */}
      <div className="flex flex-wrap gap-2 mt-5">

        <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium">
          📍 {job.location}
        </span>

        <span className="bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full text-xs font-medium">
          💼 {job.level}
        </span>

        {job.salary && (
          <span className="bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-medium">
            💰 ₹ {Number(job.salary).toLocaleString("en-IN")}
          </span>
        )}

      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-6 mt-5 line-clamp-4">
        {job.description
          ? job.description.replace(/<[^>]*>?/gm, "").slice(0, 180)
          : "No description available."}
      </p>

      {/* Posted Date */}
      {job.createdAt && (
        <p className="text-xs text-gray-400 mt-4">
          Posted on{" "}
          {new Date(job.createdAt).toLocaleDateString()}
        </p>
      )}

      {/* Buttons */}
      <div className="flex gap-3 mt-6">

        <button
          onClick={handleNavigate}
          disabled={isApplied}
          className={`flex-1 py-2 rounded-lg font-medium transition ${
            isApplied
              ? "bg-green-600 text-white cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isApplied ? "✓ Applied" : "Apply Now"}
        </button>

        <button
          onClick={handleNavigate}
          className="flex-1 border border-gray-300 hover:bg-gray-100 py-2 rounded-lg font-medium transition"
        >
          Learn More
        </button>

      </div>

    </div>
  );
};

export default JobCard;