import React, { useState, useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const RacruiterLogin = () => {
  const navigate = useNavigate();

  const { backendUrl, setShowRecruiterLogin } = useContext(AppContext);

  const [state, setState] = useState("Login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [image, setImage] = useState(false);
  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !email ||
      !password ||
      (state === "Sign Up" && !isTextDataSubmitted && !name)
    ) {
      return toast.error("Please fill in all required fields.");
    }

    try {
      // ---------------- SIGN UP STEP 1 ----------------
      if (state === "Sign Up" && !isTextDataSubmitted) {
        setIsTextDataSubmitted(true);
        return;
      }

      setSubmitting(true);

      // ---------------- SIGN UP FINAL (with FormData for Image Upload) ----------------
      if (state === "Sign Up") {
        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("email", email.trim());
        formData.append("password", password);
        
        if (image) {
          formData.append("image", image);
        }

        const { data } = await axios.post(
          `${backendUrl}/api/company/register`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (data.success) {
          localStorage.setItem("companyToken", data.token);
          localStorage.setItem(
            "companyData",
            JSON.stringify(data.company)
          );

          toast.success("Company Registered Successfully! 🎉");
          setShowRecruiterLogin(false);
          navigate("/dashboard");
        } else {
          toast.error(data.message);
        }

        return;
      }

      // ---------------- LOGIN ----------------
      const { data } = await axios.post(
        `${backendUrl}/api/company/login`,
        {
          email: email.trim(),
          password,
        }
      );

      if (data.success) {
        localStorage.setItem("companyToken", data.token);
        localStorage.setItem(
          "companyData",
          JSON.stringify(data.company)
        );

        toast.success("Welcome back! Login Successful.");
        setShowRecruiterLogin(false);
        navigate("/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Recruiter Auth Error:", error);
      toast.error(
        error.response?.data?.message || "Authentication failed. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-md bg-slate-900/50 flex justify-center items-center p-4 animate-fade-in">
      <form
        onSubmit={onsubmitHandler}
        className="relative bg-white w-full max-w-md p-8 sm:p-10 rounded-3xl shadow-2xl text-slate-700 space-y-5 border border-slate-100 animate-slide-down"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close modal"
        >
          <img src={assets.cross_icon} className="w-4 h-4" alt="Close" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold text-xl">
            🏢
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Recruiter {state}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {state === "Login"
              ? "Welcome back! Sign in to manage your job listings."
              : "Create a company recruiter account to post jobs."}
          </p>
        </div>

        {state === "Sign Up" && isTextDataSubmitted ? (
          <div className="flex flex-col items-center justify-center gap-3 py-4">
            <label htmlFor="imageUpload" className="cursor-pointer group text-center">
              <img
                className="w-24 h-24 rounded-2xl object-cover border-2 border-dashed border-slate-300 group-hover:border-blue-500 p-1 transition shadow-xs mx-auto"
                src={
                  image ? URL.createObjectURL(image) : assets.upload_area
                }
                alt="Upload Company Logo"
              />
              <input
                hidden
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </label>

            <p className="text-center text-xs text-slate-600 font-semibold">
              Click to Upload Company Logo
              <br />
              <span className="text-2xs text-slate-400 font-normal">
                (JPEG, PNG, or WEBP up to 2MB)
              </span>
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {state !== "Login" && (
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1.5 block">
                  Company Name
                </label>
                <div className="flex items-center border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 rounded-xl px-3.5 py-2.5 gap-2.5 transition">
                  <img className="w-4 opacity-60" src={assets.person_icon} alt="" />
                  <input
                    className="outline-none w-full text-sm text-slate-800 placeholder-slate-400 bg-transparent font-medium"
                    type="text"
                    placeholder="e.g. Acme Tech Corp"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1.5 block">
                Work Email Address
              </label>
              <div className="flex items-center border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 rounded-xl px-3.5 py-2.5 gap-2.5 transition">
                <img className="w-4 opacity-60" src={assets.email_icon} alt="" />
                <input
                  className="outline-none w-full text-sm text-slate-800 placeholder-slate-400 bg-transparent font-medium"
                  type="email"
                  placeholder="recruiter@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1.5 block">
                Password
              </label>
              <div className="flex items-center border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 rounded-xl px-3.5 py-2.5 gap-2.5 transition">
                <img className="w-4 opacity-60" src={assets.lock_icon} alt="" />
                <input
                  className="outline-none w-full text-sm text-slate-800 placeholder-slate-400 bg-transparent font-medium"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {state === "Login" && (
          <div className="text-right">
            <button
              type="button"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 flex items-center justify-center gap-2 text-sm"
        >
          {submitting ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Uploading & Registering...</span>
            </>
          ) : (
            <span>
              {state === "Login"
                ? "Sign In to Dashboard"
                : isTextDataSubmitted
                ? "Complete Registration"
                : "Continue Registration"}
            </span>
          )}
        </button>

        {/* Toggle Login/Sign Up */}
        <p className="text-xs text-center text-slate-500 pt-2 font-medium">
          {state === "Login" ? "New recruiter?" : "Already registered?"}
          <button
            type="button"
            className="text-blue-600 font-bold hover:underline ml-1"
            onClick={() => {
              setState(state === "Login" ? "Sign Up" : "Login");
              setIsTextDataSubmitted(false);
              setImage(false);
              setName("");
              setEmail("");
              setPassword("");
            }}
          >
            {state === "Login" ? "Create Account" : "Sign In"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default RacruiterLogin;