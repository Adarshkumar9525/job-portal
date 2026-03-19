import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { assets, jobsApplied } from '../assets/assets';
import moment from 'moment';   // ✅ THIS LINE ADD

const Application = () => {

  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null);

  return (
    <>
      <Navbar/>

      <div className='container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10'>

        <h2 className='text-xl font-semibold text-gray-800'>
          Your Resume
        </h2>

        <div className='flex items-center gap-4 mb-6 mt-3'>

          {
            isEdit
            ?
            <>
             <label className='flex items-center' htmlFor="resumeUpload">

  <p className='bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2'>
    Select Resume
  </p>

  <input
    id='resumeUpload'
    onChange={e => setResume(e.target.files[0])}
    type="file"
    accept='application/pdf'
    className='hidden'
  />

  <img src={assets.profile_upload_icon} alt="" />

</label>

<button onClick={()=>setIsEdit(false)} className='bg-green-600 text-white px-4 py-2 rounded-lg'>
  Save
</button>
            </>
            :
            <div className='flex items-center gap-4'>

              <a
                className='text-blue-600 rounded-lg hover:text-blue-700 font-medium'
                href="#"
              >
                 Resume
              </a>

              <button
                onClick={()=>setIsEdit(true)}
                className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-1.5 rounded-md text-sm transition'
              >
                Edit
              </button>

            </div>
          }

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
        <th className="px-4 py-3 border-b max-sm:hidden">Location</th>
        <th className="px-4 py-3 border-b max-sm:hidden">Date</th>
        <th className="px-4 py-3 border-b">Status</th>
      </tr>
    </thead>

    <tbody className="text-gray-700">
      {jobsApplied.map((job, index) => true ? (
        <tr key={index} className="hover:bg-gray-50 transition">
          
          <td className="px-4 py-3 flex items-center gap-2 border-b">
            <img src={job.logo} alt="" className="w-6 h-6" />
            {job.company}
          </td>

          <td className="px-4 py-3 border-b">{job.title}</td>

          <td className="px-4 py-3 border-b " >{job.location}</td>

          <td className="px-4 py-3 border-b">
            {moment(job.date).fromNow()}
          </td>

          <td className="px-4 py-3 border-b">
            <span className={`${job.status === 'Accepted' ? 'bg-green-100 text-green-600' : job.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-yellow-600'} px-3 py-1 rounded-full text-sm`}>
              {job.status}
            </span>
          </td>

        </tr>
      ) : null)}
    </tbody>

  </table>
</div>

      </div>
    </>
  )
}

export default Application