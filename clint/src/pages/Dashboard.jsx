
// import React from 'react'
// import { assets } from "../assets/assets";
// import { NavLink, Outlet, useNavigate } from 'react-router-dom'




// const Dashboard = () => {

//     const navigate = useNavigate();
//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* Navbar */}
//       <div className='bg-white shadow px-5 py-3 flex justify-between items-center'>

//         <img
//           onClick={() => navigate("/")}
//           className="max-sm:w-32 cursor-pointer w-36"
//           src={assets.logo}
//           alt=""
//         />

//         <div className='flex items-center gap-3 text-gray-700 font-medium'>

//           <p className="max-sm:hidden">
//             Welcome, greatStack
//           </p>

//           <div className='relative group cursor-pointer'>

//             <img
//               className="w-10 h-10 rounded-full border p-1"
//               src={assets.company_icon}
//               alt=""
//             />

//             {/* Dropdown */}
//             <div className='absolute right-0 top-12 hidden group-hover:block bg-white shadow-md rounded-md w-32 text-sm border'>

//               <ul className='py-2'>

//                 <li className='px-4 py-2 hover:bg-gray-100 cursor-pointer'>
//                   Logout
//                 </li>

//               </ul>

//             </div>

//           </div>

//         </div>

//       </div>
//      <div className='flex items-start'>

//   {/* Left Sidebar */}
//   <div className='w-64 min-h-screen bg-white border-r shadow-sm'>

//     <ul className='flex flex-col py-6'>

//       <NavLink
//         to={"/dashboard/add-job"}
//         className={({isActive}) =>
//           `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition 
//         ${
//             isActive && "bg-blue-100 text-blue-600 border-r-4 border-blue-600" : ""
//           }`
//         }
//       >
//         <img className="w-5" src={assets.add_icon} alt="" />
//         <p className="max-sm:hidden">Add Job</p>
//       </NavLink>

//       <NavLink
//         to={"/dashboard/manage-job"}
//         className={({isActive}) =>
//           `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
//             isActive && "bg-blue-100 text-blue-600 border-r-4 border-blue-600" : ""
//           }`
//         }
//       >
//         <img className="w-5" src={assets.home_icon} alt="" />
//         <p className="max-sm:hidden">Manage Jobs</p>
//       </NavLink>

//       <NavLink
//         to={"/dashboard/view-applications"}
//         className={({isActive}) =>
//           `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
//             isActive && "bg-blue-100 text-blue-600 border-r-4 border-blue-600" : ""
//           }`
//         }
//       >
//         <img className="w-5" src={assets.home_icon} alt="" />
//         <p className="max-sm:hidden">View Applications</p>
//       </NavLink>

//     </ul>

//   </div>

//   {/* Right Content */}
//   <div className='flex-1 p-6'>
//     <Outlet />
//   </div>

// </div>

//     </div>
//   )
// }

// export default Dashboard

import React from "react";
import { assets } from "../assets/assets";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-white shadow px-5 py-3 flex justify-between items-center">

        <img
          onClick={() => navigate("/")}
          className="max-sm:w-32 cursor-pointer w-36"
          src={assets.logo}
          alt="logo"
        />

        <div className="flex items-center gap-3 text-gray-700 font-medium">

          <p className="max-sm:hidden">
            Welcome, greatStack
          </p>

          <div className="relative group cursor-pointer">

            <img
              className="w-10 h-10 rounded-full border p-1"
              src={assets.company_icon}
              alt="company"
            />

            {/* Dropdown */}
            <div className="absolute right-0 top-12 hidden group-hover:block bg-white shadow-md rounded-md w-32 text-sm border">

              <ul className="py-2">

                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Logout
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

      <div className="flex items-start">

        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-white border-r shadow-sm">

          <ul className="flex flex-col py-6">

            {/* Add Job */}
            <NavLink
              to="/dashboard/add-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : ""
                }`
              }
            >
              <img className="w-5" src={assets.add_icon} alt="" />
              <p className="max-sm:hidden">Add Job</p>
            </NavLink>

            {/* Manage Jobs */}
            <NavLink
              to="/dashboard/manage-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : ""
                }`
              }
            >
              <img className="w-5" src={assets.home_icon} alt="" />
              <p className="max-sm:hidden">Manage Jobs</p>
            </NavLink>

            {/* View Applications */}
            <NavLink
              to="/dashboard/view-applications"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : ""
                }`
              }
            >
              <img className="w-5" src={assets.home_icon} alt="" />
              <p className="max-sm:hidden">View Applications</p>
            </NavLink>

          </ul>

        </div>

        {/* Right Content */}
        <div className="flex-1 p-6">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;