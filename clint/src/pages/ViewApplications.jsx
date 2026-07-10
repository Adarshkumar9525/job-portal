

// import React, { useContext, useEffect, useState } from "react";
// import { assets } from "../assets/assets";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";

// const ViewApplications = () => {
//   const {
//     getCompanyApplications,
//     updateApplicationStatus,
//   } = useContext(AppContext);

//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchApplications = async () => {
//     setLoading(true);

//     const res = await getCompanyApplications();

//     if (res.success) {
//       setApplications(res.applications);
//     } else {
//       toast.error(res.message);
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const changeStatus = async (id, status) => {
//     const res = await updateApplicationStatus(id, status);

//     if (res.success) {
//       toast.success(res.message);
//       fetchApplications();
//     } else {
//       toast.error(res.message);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-8 text-center text-gray-500">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 md:p-6">

//       <div className="bg-white rounded-lg shadow overflow-x-auto">

//         <table className="w-full text-sm text-gray-600">

//           <thead className="bg-gray-100 text-gray-700 text-left">
//             <tr className="border-b">
//               <th className="p-3">#</th>
//               <th className="p-3">User Name</th>
//               <th className="p-3 max-sm:hidden">Job Title</th>
//               <th className="p-3 max-sm:hidden">Location</th>
//               <th className="p-3">Resume</th>
//               <th className="p-3">Status</th>
//               <th className="p-3">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {applications.length > 0 ? (
//               applications.map((applicant, index) => (
//                 <tr
//                   key={applicant._id}
//                   className="border-t hover:bg-gray-50"
//                 >
//                   <td className="p-3">{index + 1}</td>

//                   <td className="p-3 flex items-center gap-3">
//                     <img
//                       className="w-10 h-10 rounded-full object-cover"
//                       src={
//                         applicant.user.image ||
//                         assets.profile_img
//                       }
//                       alt=""
//                     />

//                     <span className="font-medium">
//                       {applicant.user.name}
//                     </span>
//                   </td>

//                   <td className="p-3">
//                     {applicant.job.title}
//                   </td>

//                   <td className="p-3">
//                     {applicant.job.location}
//                   </td>

//                   <td className="p-3">
//                     {applicant.user.resume ? (
//                       <a
//                         href={applicant.user.resume}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="flex items-center gap-2 text-blue-600 hover:underline"
//                       >
//                         Resume

//                         <img
//                           className="w-4"
//                           src={assets.resume_download_icon}
//                           alt=""
//                         />
//                       </a>
//                     ) : (
//                       <span className="text-gray-400">
//                         No Resume
//                       </span>
//                     )}
//                   </td>

//                   <td className="p-3">
//                     <span
//                       className={`px-3 py-1 rounded-full text-sm ${
//                         applicant.status === "Accepted"
//                           ? "bg-green-100 text-green-700"
//                           : applicant.status === "Rejected"
//                           ? "bg-red-100 text-red-700"
//                           : "bg-yellow-100 text-yellow-700"
//                       }`}
//                     >
//                       {applicant.status}
//                     </span>
//                   </td>

//                   <td className="p-3">
//                     <div className="flex gap-2">

//                       <button
//                         onClick={() =>
//                           changeStatus(
//                             applicant._id,
//                             "Accepted"
//                           )
//                         }
//                         className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
//                       >
//                         Accept
//                       </button>

//                       <button
//                         onClick={() =>
//                           changeStatus(
//                             applicant._id,
//                             "Rejected"
//                           )
//                         }
//                         className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
//                       >
//                         Reject
//                       </button>

//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="7"
//                   className="text-center py-8 text-gray-500"
//                 >
//                   No Applications Found
//                 </td>
//               </tr>
//             )}
//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// };

// export default ViewApplications;

import React, { useContext, useEffect, useState, useCallback } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import Loading from "../components/Loading";

const ViewApplications = () => {
  const {
    getCompanyApplications,
    updateApplicationStatus,
  } = useContext(AppContext);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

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
      toast.error("Failed to fetch applications.");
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
        toast.success(res.message);

        // Optimistic Update
        setApplications((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  status,
                }
              : item
          )
        );
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Unable to update application.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-4 md:p-6">
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm text-gray-600">
          <thead className="bg-gray-100 text-gray-700">
            <tr className="border-b">
              <th className="p-3">#</th>
              <th className="p-3 text-left">Candidate</th>
              <th className="p-3 text-left max-sm:hidden">Job</th>
              <th className="p-3 text-left max-sm:hidden">Location</th>
              <th className="p-3">Resume</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="py-10 text-center text-gray-500"
                >
                  No applications found.
                </td>
              </tr>
            ) : (
              applications.map((applicant, index) => (
                <tr
                  key={applicant._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{index + 1}</td>

                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img
                        className="w-10 h-10 rounded-full object-cover"
                        src={
                          applicant.user?.image ||
                          assets.profile_img
                        }
                        alt={applicant.user?.name || "Candidate"}
                      />

                      <span className="font-medium">
                        {applicant.user?.name || "Unknown User"}
                      </span>
                    </div>
                  </td>

                  <td className="p-3 max-sm:hidden">
                    {applicant.job?.title || "-"}
                  </td>

                  <td className="p-3 max-sm:hidden">
                    {applicant.job?.location || "-"}
                  </td>

                  <td className="p-3">
                    {applicant.user?.resume ? (
                      <a
                        href={applicant.user.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:underline"
                      >
                        Resume

                        <img
                          src={assets.resume_download_icon}
                          className="w-4"
                          alt="Download Resume"
                        />
                      </a>
                    ) : (
                      <span className="text-gray-400">
                        No Resume
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        applicant.status === "Accepted"
                          ? "bg-green-100 text-green-700"
                          : applicant.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {applicant.status}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">

                      <button
                        disabled={
                          updatingId === applicant._id ||
                          applicant.status === "Accepted"
                        }
                        onClick={() =>
                          changeStatus(
                            applicant._id,
                            "Accepted"
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-3 py-1 rounded transition"
                      >
                        {updatingId === applicant._id
                          ? "Updating..."
                          : "Accept"}
                      </button>

                      <button
                        disabled={
                          updatingId === applicant._id ||
                          applicant.status === "Rejected"
                        }
                        onClick={() =>
                          changeStatus(
                            applicant._id,
                            "Rejected"
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-3 py-1 rounded transition"
                      >
                        {updatingId === applicant._id
                          ? "Updating..."
                          : "Reject"}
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

export default ViewApplications;