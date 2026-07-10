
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