import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user, isSignedIn } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-nav shadow-xs transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-8 2xl:px-20 flex items-center justify-between py-3.5">
        
        {/* Brand Logo */}
        <button
          onClick={() => navigate("/")}
          className="cursor-pointer flex items-center gap-2 group outline-none"
          aria-label="Go to Home"
        >
          <img
            src={assets.logo}
            className="w-32 sm:w-36 transition-transform duration-200 group-hover:scale-105"
            alt="Job Portal Logo"
          />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-slate-700 font-medium text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors duration-200 relative py-1 ${
                isActive
                  ? "text-blue-600 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600 after:rounded-full"
                  : "hover:text-blue-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/applications"
            className={({ isActive }) =>
              `transition-colors duration-200 relative py-1 ${
                isActive
                  ? "text-blue-600 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600 after:rounded-full"
                  : "hover:text-blue-600"
              }`
            }
          >
            Applied Jobs
          </NavLink>
        </nav>

        {/* Desktop Auth Actions / User Controls */}
        <div className="hidden md:flex items-center gap-5">
          {isSignedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-600">
                Hi, <strong className="text-slate-900">{user?.firstName || "Candidate"}</strong>
              </span>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9 ring-2 ring-blue-500/20 hover:ring-blue-500 transition-all",
                  },
                }}
              />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowRecruiterLogin(true)}
                className="text-slate-600 hover:text-blue-600 text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Recruiter Login
              </button>

              <button
                type="button"
                onClick={() => openSignIn()}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:shadow-md active:scale-95 transition-all duration-200"
              >
                Candidate Login
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Hamburger Button */}
        <div className="flex items-center gap-3 md:hidden">
          {isSignedIn && (
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8",
                },
              }}
            />
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-In Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-xl animate-fade-in">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <img src={assets.logo} className="w-32" alt="Job Portal Logo" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 px-6 py-8 flex flex-col justify-between">
            <nav className="flex flex-col gap-6 text-lg font-semibold text-slate-800">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-blue-600 font-bold" : "hover:text-blue-600"
                }
              >
                🏠 Home
              </NavLink>

              <NavLink
                to="/applications"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-blue-600 font-bold" : "hover:text-blue-600"
                }
              >
                📋 Applied Jobs
              </NavLink>
            </nav>

            {!isSignedIn && (
              <div className="flex flex-col gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowRecruiterLogin(true);
                  }}
                  className="w-full py-3 text-center border border-slate-300 rounded-xl font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Recruiter Login
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSignIn();
                  }}
                  className="w-full py-3 text-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-md"
                >
                  Candidate Login
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;