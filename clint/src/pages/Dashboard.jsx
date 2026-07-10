

import React from "react";
import { assets } from "../assets/assets";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("companyToken");
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="bg-white shadow px-5 py-3 flex justify-between items-center">
        <img
          onClick={() => navigate("/")}
          className="w-36 max-sm:w-32 cursor-pointer"
          src={assets.logo}
          alt="Job Portal Logo"
        />

        <div className="flex items-center gap-3 text-gray-700 font-medium">
          <p className="hidden sm:block">
            Recruiter Dashboard
          </p>

          <div className="relative group">
            <img
              className="w-10 h-10 rounded-full border p-1 cursor-pointer"
              src={assets.company_icon}
              alt="Company Profile"
            />

            <div className="absolute right-0 top-12 hidden group-hover:block bg-white shadow-lg rounded-md w-36 border z-20">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-68px)] bg-white border-r shadow-sm">
          <ul className="py-6">
            <NavLink
              to="/dashboard/add-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <img
                className="w-5"
                src={assets.add_icon}
                alt="Add Job"
              />
              <span>Add Job</span>
            </NavLink>

            <NavLink
              to="/dashboard/manage-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <img
                className="w-5"
                src={assets.home_icon}
                alt="Manage Jobs"
              />
              <span>Manage Jobs</span>
            </NavLink>

            <NavLink
              to="/dashboard/view-applications"
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <img
                className="w-5"
                src={assets.home_icon}
                alt="View Applications"
              />
              <span>View Applications</span>
            </NavLink>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;