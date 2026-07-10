

import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export const AppContextProvider = (props) => {
  const [searchFilter, setSearchFilter] = useState({
    title: "",
    location: "",
  });

  const [isSearched, setIsSearched] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]); // ⭐ NEW
  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  // ===========================
  // Fetch All Jobs
  // ===========================
  const fetchJobs = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/jobs`);

      if (data.success) {
        setJobs(data.jobs);
      }
    } catch (error) {
      console.log("Fetch Jobs Error:", error);
    }
  };
  // ===========================
// Sync User
// ===========================
const syncUser = async (user) => {
  try {
    const { data } = await axios.post(
      `${backendUrl}/api/user/sync`,
      {
        clerkId: user.id,
        name: user.fullName,
        email: user.primaryEmailAddress?.emailAddress,
        image: user.imageUrl,
      }
    );

    return data;
  } catch (error) {
    console.log("Sync User Error:", error);

    return (
      error.response?.data || {
        success: false,
        message: "Something went wrong",
      }
    );
  }
};

  // ===========================
  // Apply Job
  // ===========================
  const applyJob = async (jobId, clerkId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/application/apply`,
        { jobId, clerkId }
      );

      return data;
    } catch (error) {
      return (
        error.response?.data || {
          success: false,
          message: "Something went wrong",
        }
      );
    }
  };

  // ===========================
  // Fetch Applied Jobs ⭐ NEW
  // ===========================
  const fetchAppliedJobs = async (clerkId) => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/application/user/${clerkId}`
      );

      if (data.success) {
        setAppliedJobs(
          data.applications.map((item) => item.job._id)
        );
      }
    } catch (error) {
      console.log("Fetch Applied Jobs Error:", error);
    }
  };

  // ===========================
  // Company Applications
  // ===========================
  const getCompanyApplications = async () => {
    try {
      const token = localStorage.getItem("companyToken");

      const { data } = await axios.get(
        `${backendUrl}/api/application/company`,
        {
          headers: { token },
        }
      );

      return data;
    } catch (error) {
      return (
        error.response?.data || {
          success: false,
          message: "Something went wrong",
        }
      );
    }
  };

  // ===========================
  // Update Application Status
  // ===========================
  const updateApplicationStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("companyToken");

      const { data } = await axios.put(
        `${backendUrl}/api/application/status/${id}`,
        { status },
        {
          headers: { token },
        }
      );

      return data;
    } catch (error) {
      return (
        error.response?.data || {
          success: false,
          message: "Something went wrong",
        }
      );
    }
  };

  // ===========================
// Company Dashboard
// ===========================
const getCompanyDashboard = async () => {
  try {
    const token = localStorage.getItem("companyToken");

    if (!token) {
      return {
        success: false,
        message: "Please login again.",
      };
    }

    const { data } = await axios.get(
      `${backendUrl}/api/company/dashboard`,
      {
        headers: {
          token,
        },
      }
    );

    return data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: "Something went wrong",
      }
    );
  }
};

  useEffect(() => {
    fetchJobs();
  }, []);

  const value = {
    backendUrl,
    searchFilter,
    setSearchFilter,
    isSearched,
    setIsSearched,
    jobs,
    setJobs,

    // existing
    fetchJobs,
    applyJob,

    getCompanyDashboard,
     
    syncUser,
    // ⭐ NEW FEATURE
    appliedJobs,
    fetchAppliedJobs,

    getCompanyApplications,
    updateApplicationStatus,
    showRecruiterLogin,
    setShowRecruiterLogin,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};