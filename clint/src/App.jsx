
import React, { useContext, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import EditJob from "./pages/EditJob";
import Home from "./pages/Home";
import ApplyJob from "./pages/ApplyJob";
import Application from "./pages/Applications";
import RecruiterLogin from "./components/RacruiterLogin";
import Dashboard from "./pages/Dashboard";
import ManageJob from "./pages/ManageJob";
import AddJob from "./pages/AddJob";
import ViewApplications from "./pages/ViewApplications";

import { AppContext } from "./context/AppContext";

import "quill/dist/quill.snow.css";

import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const {
    showRecruiterLogin,
    fetchAppliedJobs,
    syncUser,
  } = useContext(AppContext);

  const { user, isSignedIn } = useUser();

  useEffect(() => {
    const initializeUser = async () => {
      if (isSignedIn && user) {
        // User ko MongoDB me save/update karega
        await syncUser(user);

        // User save hone ke baad applications fetch karega
        await fetchAppliedJobs(user.id);
      }
    };

    initializeUser();
  }, [isSignedIn, user]);

  return (
    <div>
      {/* Toast Notification System */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3500,
          style: {
            background: "#1F2937",
            color: "#FFFFFF",
            borderRadius: "10px",
            padding: "12px 16px",
            fontSize: "14px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          },
          success: {
            duration: 3500,
            iconTheme: {
              primary: "#10B981",
              secondary: "#FFFFFF",
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: "#EF4444",
              secondary: "#FFFFFF",
            },
          },
        }}
      />
      <ToastContainer position="top-right" autoClose={3500} />

      {showRecruiterLogin && <RecruiterLogin />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/apply-job/:id" element={<ApplyJob />} />

        <Route
          path="/applications"
          element={<Application />}
        />

       <Route path="/dashboard" element={<Dashboard />}>
  <Route path="add-job" element={<AddJob />} />
  <Route path="manage-job" element={<ManageJob />} />

  <Route
    path="edit-job/:id"
    element={<EditJob />}
  />

  <Route
    path="view-applications"
    element={<ViewApplications />}
  />
</Route>
      </Routes>
    </div>
  );
};

export default App;