


import React from 'react'
import { assets, viewApplicationsPageData } from '../assets/assets'

const ViewAppplication = () => {
  return (
    <div className="p-4 md:p-6">

      <div className="bg-white rounded-lg shadow overflow-x-auto">

        <table className="w-full text-sm text-gray-600">

          <thead className="bg-gray-100 text-gray-700 text-left">
            <tr className='border-b'>
              <th className="p-3">#</th>
              <th className="p-3">User Name</th>
              <th className="p-3 max-sm:hidden">Job Title</th>
              <th className="p-3 max-sm:hidden">Location</th>
              <th className="p-3">Resume</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>

            {viewApplicationsPageData.map((applicant, index)=>(
              <tr key={index} className="border-t hover:bg-gray-50">

                <td className="p-3">{index+1}</td>

                <td className="p-3 flex items-center gap-3">
                  <img
                    className="w-10 h-10 rounded-full object-cover"
                    src={applicant.imgSrc}
                    alt=""
                  />
                  <span className="font-medium">{applicant.name}</span>
                </td>

                <td className="p-3">{applicant.jobTitle}</td>

                <td className="p-3">{applicant.location}</td>

                <td className="p-3">
                  <a
                    href={applicant.resume}
                    target="_blank"
                    className="flex items-center gap-2 text-blue-600 hover:underline"
                  >
                    Resume
                    <img
                      className="w-4"
                      src={assets.resume_download_icon}
                      alt=""
                    />
                  </a>
                </td>

                <td className="p-3">
                  <div className="relative group">

                    <button className="text-gray-500 action-button">
                      ...
                    </button>

                    <div className="z-10 hidden absolute right-0 md:left-0 top-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow group-hover:block">

                      <button className="block w-full text-left px-3 py-2 text-blue-500 hover:bg-gray-100">
                        Accept
                      </button>

                      <button className="block w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100">
                        Reject
                      </button>

                    </div>

                  </div>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ViewAppplication