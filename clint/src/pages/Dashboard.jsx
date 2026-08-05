import React, { useState, useRef, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [company, setCompany] = useState(() => {
    const saved = localStorage.getItem("companyData");
    return saved ? JSON.parse(saved) : null;
  });

  const dropdownRef = useRef(null);

  // Fetch fresh company profile data from /api/company/data on mount
  useEffect(() => {
    const fetchCompanyData = async () => {
      const token = localStorage.getItem("companyToken");
      if (!token) return;

      try {
        const { data } = await axios.get(`${backendUrl}/api/company/data`, {
          headers: { token },
        });

        if (data.success && data.company) {
          setCompany(data.company);
          localStorage.setItem("companyData", JSON.stringify(data.company));
        }
      } catch (error) {
        console.error("Fetch Company Profile Error:", error);
      }
    };

    fetchCompanyData();
  }, [backendUrl]);

  const handleLogout = () => {
    localStorage.removeItem("companyToken");
    localStorage.removeItem("companyData");
    toast.success("Logged out successfully");
    navigate("/");
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header Bar */}
      <header className="bg-white/95 backdrop-blur-md shadow-2xs border-b border-slate-200 px-4 sm:px-6 py-3 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition focus:outline-none"
            aria-label="Toggle Dashboard Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <img
            onClick={() => navigate("/")}
            className="w-32 sm:w-36 cursor-pointer hover:opacity-90 transition"
            src={assets.logo}
            alt="Job Portal Logo"
          />
        </div>

        <div className="flex items-center gap-4 text-slate-700 font-medium">
          <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200/60">
            {company?.name || "Recruiter Portal"}
          </span>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="hidden sm:flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs sm:text-sm px-3.5 py-1.5 rounded-xl border border-red-200/80 transition font-semibold active:scale-95 shadow-2xs"
            title="Logout"
          >
            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </button>

          {/* Profile Avatar Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setShowDropdown((prev) => !prev)}
              className="flex items-center gap-2 cursor-pointer p-0.5 rounded-full hover:ring-2 hover:ring-blue-400 focus:outline-none transition"
              aria-label="Recruiter Profile Menu"
              aria-expanded={showDropdown}
            >
              <img
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 p-0.5 object-cover bg-slate-50 shadow-2xs"
                src={company?.image || assets.company_icon}
                alt={company?.name || "Company Logo"}
              />
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-12 bg-white shadow-xl rounded-2xl w-52 border border-slate-100 py-2 z-50 animate-fade-in">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-800 line-clamp-1">{company?.name || "Recruiter"}</p>
                  <p className="text-2xs text-slate-400 font-medium line-clamp-1">{company?.email || ""}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowDropdown(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-4 py-2.5 text-xs sm:text-sm text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition font-semibold mt-1"
                >
                  <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout Account</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Body with Responsive Sidebar Drawer */}
      <div className="flex flex-1 relative">
        
        {/* Mobile Sidebar Overlay Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 animate-fade-in"
          ></div>
        )}

        {/* Sidebar Container */}
        <aside
          className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/90 shadow-2xs transform transition-transform duration-300 ease-in-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-4 border-b border-slate-100 flex items-center justify-between md:hidden">
            <span className="font-bold text-slate-800 text-sm">Dashboard Navigation</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <ul className="py-6 space-y-1.5 px-3">
            <li>
              <NavLink
                to="/dashboard/add-job"
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 border border-blue-100 shadow-2xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <img className="w-5 h-5 opacity-80" src={assets.add_icon} alt="Add Job" />
                <span>Add New Job</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/manage-job"
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 border border-blue-100 shadow-2xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <img className="w-5 h-5 opacity-80" src={assets.home_icon} alt="Manage Jobs" />
                <span>Manage Jobs</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/view-applications"
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 border border-blue-100 shadow-2xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <img className="w-5 h-5 opacity-80" src={assets.person_icon} alt="View Applications" />
                <span>View Applications</span>
              </NavLink>
            </li>
          </ul>
        </aside>

        {/* Dynamic Outlet Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto bg-slate-50 min-h-[calc(100vh-65px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;