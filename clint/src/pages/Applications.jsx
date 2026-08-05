import React, { useState, useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import moment from "moment";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import TimelineTracker from "../components/TimelineTracker";
import Loading from "../components/Loading";

const Application = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [isSkillEdit, setIsSkillEdit] = useState(false);
  const [resume, setResume] = useState(null);
  const [skillsInput, setSkillsInput] = useState("");
  const [skillsList, setSkillsList] = useState([]);
  const [userData, setUserData] = useState(null);
  const [applications, setApplications] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [savingSkills, setSavingSkills] = useState(false);
  const [expandedAppId, setExpandedAppId] = useState(null);

  const { user, isLoaded, isSignedIn } = useUser();
  const { backendUrl } = useContext(AppContext);

  // Fetch candidate profile data (including resume URL & skills) from MongoDB
  const fetchUserData = async () => {
    if (!user || !user.id) return;
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/${user.id}`);
      if (data.success && data.user) {
        setUserData(data.user);
        setSkillsList(data.user.skills || []);
      }
    } catch (error) {
      console.error("Fetch User Profile Error:", error);
    }
  };

  // Fetch applied jobs list
  const fetchApplications = async () => {
    if (!user || !user.id) return;

    try {
      const { data } = await axios.get(
        `${backendUrl}/api/application/user/${user.id}`
      );

      if (data.success) {
        setApplications(data.applications || []);
      }
    } catch (error) {
      console.error("Fetch Applications Error:", error);
      toast.error("Failed to fetch applied jobs.");
    }
  };

  useEffect(() => {
    if (isLoaded && isSignedIn && user?.id) {
      fetchUserData();
      fetchApplications();
    }
  }, [user, isLoaded, isSignedIn]);

  // Handle Resume Upload to Cloudinary
  const updateResume = async () => {
    if (!user || !user.id) {
      return toast.error("Please login to upload your resume.");
    }

    if (!resume) {
      return toast.error("Please select a PDF resume file first.");
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("clerkId", user.id);

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-resume`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.success) {
        toast.success(data.message || "Resume uploaded successfully! 🎉");
        setUserData(data.user);
        setIsEdit(false);
        setResume(null);
      } else {
        toast.error(data.message || "Failed to upload resume.");
        setIsEdit(true);
      }
    } catch (error) {
      console.error("Upload Resume Error:", error);
      toast.error(
        error.response?.data?.message || "Failed to upload resume. Try again."
      );
      setIsEdit(true);
    } finally {
      setUploading(false);
    }
  };

  // Handle Skills Tag Add / Save
  const handleAddSkill = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const trimmed = skillsInput.trim().replace(/,/g, "");
      if (trimmed && !skillsList.includes(trimmed)) {
        setSkillsList((prev) => [...prev, trimmed]);
        setSkillsInput("");
      }
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkillsList((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const saveSkills = async () => {
    if (!user || !user.id) {
      return toast.error("Please login to save skills.");
    }

    try {
      setSavingSkills(true);
      const { data } = await axios.post(`${backendUrl}/api/user/skills`, {
        clerkId: user.id,
        skills: skillsList,
      });

      if (data.success) {
        toast.success("Skills saved successfully! Match Score updated. 🎯");
        setIsSkillEdit(false);
        if (data.user) setUserData(data.user);
      } else {
        toast.error(data.message || "Failed to save skills.");
      }
    } catch (error) {
      console.error("Save Skills Error:", error);
      toast.error("Failed to save skills. Try again.");
    } finally {
      setSavingSkills(false);
    }
  };

  if (!isLoaded) {
    return <Loading />;
  }

  return (
    <>
      <Navbar />

      <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-8">
        
        {/* Top Profile Summary Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Resume Section */}
          <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/90 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                📄 Your Candidate Resume
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Upload your PDF resume to easily apply for top job openings.
              </p>
            </div>

            <div className="mt-5">
              {isEdit ? (
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="resumeUpload"
                    className="flex items-center gap-2 border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2.5 rounded-xl cursor-pointer transition font-semibold text-xs"
                  >
                    <img src={assets.profile_upload_icon} alt="Upload" className="w-4 h-4" />
                    <span>{resume ? resume.name : "Select PDF File"}</span>
                    <input
                      id="resumeUpload"
                      onChange={(e) => setResume(e.target.files[0])}
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={updateResume}
                    disabled={uploading}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl transition font-semibold text-xs shadow-xs flex items-center gap-1.5"
                  >
                    {uploading ? "Uploading..." : "Save Resume"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsEdit(false);
                      setResume(null);
                    }}
                    disabled={uploading}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2.5 rounded-xl transition text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  {userData?.resume ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          if (!userData?.resume) return toast.error("No resume PDF found.");
                          window.open(userData.resume, "_blank", "noopener,noreferrer");
                        }}
                        className="bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 cursor-pointer"
                      >
                        <span>View Resume PDF</span>
                        <img src={assets.resume_download_icon} alt="Download" className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsEdit(true)}
                        className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition"
                      >
                        Change Resume
                      </button>
                    </>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400 text-xs italic">No resume uploaded yet.</span>
                      <button
                        type="button"
                        onClick={() => setIsEdit(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition shadow-xs"
                      >
                        Upload Resume
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* AI Skills Profile Section (Feature 1) */}
          <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/90 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <span>🎯</span> Your Professional Skills
                </h2>
                {!isSkillEdit && (
                  <button
                    onClick={() => setIsSkillEdit(true)}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    Edit Skills
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Used to calculate AI Resume Match Score for job recommendations.
              </p>
            </div>

            <div className="mt-4">
              {isSkillEdit ? (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a skill & press Enter (e.g. React, Node.js)"
                      value={skillsInput}
                      onChange={(e) => setSkillsInput(e.target.value)}
                      onKeyDown={handleAddSkill}
                      className="flex-1 border border-slate-300 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (skillsInput.trim()) {
                          setSkillsList((prev) => [...prev, skillsInput.trim()]);
                          setSkillsInput("");
                        }
                      }}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-xl text-xs font-semibold"
                    >
                      Add
                    </button>
                  </div>

                  {/* Skills Chips */}
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    {skillsList.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-2xs font-bold px-2.5 py-1 rounded-full"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="hover:text-blue-900 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={saveSkills}
                      disabled={savingSkills}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition"
                    >
                      {savingSkills ? "Saving..." : "Save Skills"}
                    </button>
                    <button
                      onClick={() => setIsSkillEdit(false)}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-xl text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {skillsList.length > 0 ? (
                    skillsList.map((skill) => (
                      <span
                        key={skill}
                        className="bg-slate-100 text-slate-700 border border-slate-200/80 text-2xs font-semibold px-3 py-1 rounded-full"
                      >
                        ⚡ {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-xs italic">
                      No skills added yet. Click "Edit Skills" to add your expertise!
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Jobs Applied Header */}
        <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
          <span>💼</span> Applied Positions ({applications.length})
        </h2>

        {/* Applications List Table */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden">
          {applications.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <div className="text-3xl mb-2">📥</div>
              <p className="text-base font-bold text-slate-700">No applications found</p>
              <p className="text-xs text-slate-500 mt-1">You haven't applied for any jobs yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {applications.map((item) => {
                const isExpanded = expandedAppId === item._id;

                return (
                  <div key={item._id} className="p-4 sm:p-5 hover:bg-slate-50/60 transition">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Company & Job */}
                      <div className="flex items-center gap-3.5">
                        <img
                          src={item?.job?.company?.image || assets.company_icon}
                          alt="Company Logo"
                          className="w-10 h-10 rounded-xl object-contain border p-1 bg-slate-50 shadow-2xs"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                              {item?.job?.title || "Job Unavailable"}
                            </h3>
                            {item?.job?.company?.isVerified && (
                              <span className="bg-blue-100 text-blue-700 text-2xs font-extrabold px-1.5 py-0.5 rounded-full" title="Verified Company">
                                ✓ Verified
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-500 font-medium">
                            {item?.job?.company?.name || "Company"} • {item?.job?.location || "Remote"}
                          </p>
                        </div>
                      </div>

                      {/* Application Info & Status */}
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="text-2xs text-slate-400 font-medium hidden md:inline">
                          Applied {moment(item.createdAt).fromNow()}
                        </span>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            item.status === "Accepted"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : item.status === "Rejected"
                              ? "bg-rose-50 text-rose-700 border border-rose-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {item.status}
                        </span>

                        {/* Expand Timeline Button */}
                        <button
                          onClick={() => setExpandedAppId(isExpanded ? null : item._id)}
                          className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl border border-blue-200 transition"
                        >
                          {isExpanded ? "Hide Timeline ▲" : "Track Progress ▼"}
                        </button>
                      </div>
                    </div>

                    {/* Timeline Tracker Expandable View */}
                    {isExpanded && (
                      <div className="mt-4 pt-3 border-t border-slate-100 animate-fade-in">
                        <TimelineTracker
                          status={item.status}
                          statusHistory={item.statusHistory || []}
                          createdAt={item.createdAt}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Application;