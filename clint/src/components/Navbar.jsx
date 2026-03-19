
import React from "react";
import { assets } from "../assets/assets";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {

  const { openSignIn } = useClerk();
  const { user } = useUser();

  const navigate = useNavigate();

  const {setShowRecruiterLogin} = useContext(AppContext);

  return (
    <div className="shadow-sm border-b bg-white">

      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center py-4">

        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          className="cursor-pointer w-32"
          alt="Logo"
        />

        {
          user
          ? <div className="flex items-center gap-6 text-gray-700 font-medium">

              <Link
                to="/applications"
                className="hover:text-blue-600 transition"
              >
                Applied Jobs
              </Link>

              <p className="max-sm:hidden">
                Hi, {user.firstName} {user.lastName}
              </p>

              <UserButton />

            </div>

          : <div className="flex items-center gap-4 max-sm:text-xs">

              <button
                onClick={() => setShowRecruiterLogin(true)}
                className="text-gray-600 hover:text-blue-600 transition"
              >
                Recruiter Login
              </button>

              <button
                onClick={() => openSignIn()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-9 py-2 rounded-full transition"
              >
                Login
              </button>

            </div>
        }

      </div>

    </div>
  );
};

export default Navbar;