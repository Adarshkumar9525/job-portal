import React, { useState, useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import moment from "moment";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Application = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);
  const [applications, setApplications] = useState([]);

  const { user } = useUser();
  const { backendUrl } = useContext(AppContext);

  const fetchApplications = async () => {
    if (!user) return;

    try {
      const { data } = await axios.get(
        `${backendUrl}/api/application/user/${user.id}`
      );

      if (data.success) {
        setApplications(data.applications);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [user]);

  return (
    <>
      <Navbar />

      <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10">
        <h2 className="text-xl font-semibold text-gray-800">
          Your Resume
        </h2>

        <div className="flex items-center gap-4 mb-6 mt-3">
          {isEdit ? (
            <>
              <label
                className="flex items-center"
                htmlFor="resumeUpload"
              >
                <p className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2">
                  Select Resume
                </p>

                <input
                  id="resumeUpload"
                  onChange={(e) => setResume(e.target.files[0])}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                />

                <img
                  src={assets.profile_upload_icon}
                  alt=""
                />
              </label>

              <button
                onClick={() => setIsEdit(false)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Save
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <a
                className="text-blue-600 rounded-lg hover:text-blue-700 font-medium"
                href="#"
              >
                Resume
              </a>

              <button
                onClick={() => setIsEdit(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-1.5 rounded-md text-sm transition"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mt-10 mb-4">
          Jobs Applied
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700 text-left">
              <tr>
                <th className="px-4 py-3 border-b">Company</th>
                <th className="px-4 py-3 border-b">Job Title</th>
                <th className="px-4 py-3 border-b">Location</th>
                <th className="px-4 py-3 border-b">Applied</th>
                <th className="px-4 py-3 border-b">Status</th>
              </tr>
            </thead>

            <tbody className="text-gray-700">
              {applications.length > 0 ? (
                applications.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3 border-b flex items-center gap-2">
                      <img
                        src={
                          item.job.company.image ||
                          assets.company_icon
                        }
                        alt=""
                        className="w-6 h-6 rounded-full"
                      />
                      {item.job.company.name}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {item.job.title}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {item.job.location}
                    </td>

                    <td className="px-4 py-3 border-b">
                      {moment(item.createdAt).fromNow()}
                    </td>

                    <td className="px-4 py-3 border-b">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          item.status === "Accepted"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-8 text-gray-500"
                  >
                    No applications found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Application;