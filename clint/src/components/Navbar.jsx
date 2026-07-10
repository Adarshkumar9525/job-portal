

// import React, { useContext } from "react";
// import { assets } from "../assets/assets";
// import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
// import { Link, useNavigate } from "react-router-dom";
// import { AppContext } from "../context/AppContext";

// const Navbar = () => {
//   const { openSignIn } = useClerk();

//   const { user, isLoaded, isSignedIn } = useUser();

//   // Debug Logs
//   console.log("isLoaded:", isLoaded);
//   console.log("isSignedIn:", isSignedIn);
//   console.log("user:", user);

//   const navigate = useNavigate();

//   const { setShowRecruiterLogin } = useContext(AppContext);

//   return (
//     <div className="shadow-sm border-b bg-white">
//       <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center py-4">
//         <img
//           onClick={() => navigate("/")}
//           src={assets.logo}
//           className="cursor-pointer w-32"
//           alt="Logo"
//         />

//         {user ? (
//           <div className="flex items-center gap-6 text-gray-700 font-medium">
//             <Link
//               to="/applications"
//               className="hover:text-blue-600 transition"
//             >
//               Applied Jobs
//             </Link>

//             <p className="max-sm:hidden">
//               Hi, {user.firstName} {user.lastName}
//             </p>

//             <UserButton />
//           </div>
//         ) : (
//           <div className="flex items-center gap-4 max-sm:text-xs">
//             <button
//               onClick={() => setShowRecruiterLogin(true)}
//               className="text-gray-600 hover:text-blue-600 transition"
//             >
//               Recruiter Login
//             </button>

//             <button
//               onClick={() => openSignIn()}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-9 py-2 rounded-full transition"
//             >
//               Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user, isSignedIn } = useUser();

  const navigate = useNavigate();

  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <header className="shadow-sm border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 2xl:px-20 flex items-center justify-between py-4">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="cursor-pointer"
          aria-label="Go to Home"
        >
          <img
            src={assets.logo}
            className="w-32"
            alt="Job Portal Logo"
          />
        </button>

        {isSignedIn ? (
          <div className="flex items-center gap-6">
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600 transition"
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/applications"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-600 transition"
                }
              >
                Applied Jobs
              </NavLink>
            </nav>

            {/* Welcome */}
            <p className="hidden lg:block text-gray-700">
              Hi,{" "}
              <span className="font-semibold">
                {user?.firstName || "User"}
              </span>
            </p>

            {/* Clerk User Button */}
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowRecruiterLogin(true)}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Recruiter Login
            </button>

            <button
              onClick={() => openSignIn()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;