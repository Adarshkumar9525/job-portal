import React from 'react'
import { manageJobsData } from '../assets/assets'
import moment from "moment";
import { useNavigate } from "react-router-dom";

const ManageJob = () => {

  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-6">

      <div className="bg-white rounded-lg shadow overflow-x-auto">

        <table className="w-full text-sm text-gray-600">

          <thead className="bg-gray-100 text-gray-700 text-left">
            <tr className="border-b">
              <th className="p-3 max-sm:hidden">#</th>
              <th className="p-3">Job Title</th>
              <th className="p-3 max-sm:hidden">Date</th>
              <th className="p-3 max-sm:hidden">Location</th>
              <th className="p-3">Applicants</th>
              <th className="p-3">Visible</th>
            </tr>
          </thead>

          <tbody>
            {manageJobsData.map((job, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">

                <td className="p-3 max-sm:hidden">{index + 1}</td>

                <td className="p-3 font-medium">{job.title}</td>

                <td className="p-3 max-sm:hidden">
                  {moment(job.date).format("DD-MM-YYYY")}
                </td>

                <td className="p-3 max-sm:hidden">{job.location}</td>

                <td className="p-3 text-center">{job.applicants}</td>

                <td className="p-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                  />
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* Button Right Side */}
      <div className="flex justify-end mt-4">
        <button
          onClick={() => navigate('/dashboard/add-job')}
          className="bg-black text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add New Job
        </button>
      </div>

    </div>
  )
}

export default ManageJob