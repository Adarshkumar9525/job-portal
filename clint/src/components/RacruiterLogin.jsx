
// import React, { useEffect } from 'react'
// import { useState } from 'react'
// import { assets } from '../assets/assets';
// import { AppContext } from '../context/AppContext';
// import { useContext } from 'react';
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const RacruiterLogin = () => {
//     const navigate = useNavigate();
//      const { backendUrl, setShowRecruiterLogin } = useContext(AppContext);
//   const [state, setState] = useState('Login');
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [image,setImage] = useState(false);

//   const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);

//   //  const onsubmitHandler = (e) => {
//   //   e.preventDefault();
//   //   if(state === "Sign Up" && !isTextDataSubmitted){
//   //     setIsTextDataSubmitted(true);
//   //   }
//   //  }

//   //  useEffect(()=>{
//   //   document.body.style.overflow = "hidden";
//   //   return () => {
//   //     document.body.style.overflow = "unset";
//   //   }
//   //  },[])
//   const onsubmitHandler = async (e) => {
//   e.preventDefault();

//   try {

//     // Sign Up - First Step
//     if (state === "Sign Up" && !isTextDataSubmitted) {
//       setIsTextDataSubmitted(true);
//       return;
//     }

//     // Sign Up - Final Step
//     if (state === "Sign Up") {

//       const { data } = await axios.post(
//         `${backendUrl}/api/company/register`,
//         {
//           name,
//           email,
//           password,
//         }
//       );

//       if (data.success) {
//         localStorage.setItem("companyToken", data.token);

//         toast.success("Company Registered Successfully");

//         setShowRecruiterLogin(false);

//         navigate("/dashboard");
//       } else {
//         toast.error(data.message);
//       }

//       return;
//     }

//     // Login
//     const { data } = await axios.post(
//       `${backendUrl}/api/company/login`,
//       {
//         email,
//         password,
//       }
//     );

//     if (data.success) {
//       localStorage.setItem("companyToken", data.token);

//       toast.success("Login Successful");

//       setShowRecruiterLogin(false);

//       navigate("/dashboard");
//     } else {
//       toast.error(data.message);
//     }

//   } catch (error) {
//     console.log(error);

//     toast.error(
//       error.response?.data?.message || "Something went wrong"
//     );
//   }
// };
//   return (
//     <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>

//       <form  onSubmit={onsubmitHandler} className='relative bg-white w-[400px] p-10 rounded-xl shadow-lg text-slate-600 space-y-5'>

//         <h1 className='text-2xl font-semibold text-gray-800 text-center'>
//           Recruiter {state}
//         </h1>

//         <p className='text-sm text-gray-500 text-center'>
//           Welcome back! please sign in to continue
//         </p>
//         { state === "Sign Up" &&  isTextDataSubmitted
//         ? <>
//           <div className='flex flex-col items-center justify-center gap-2'>
//             <label htmlFor="image">
//                 <img className='w-16 rounded-full' src={ image ? URL.createObjectURL(image) : assets.upload_area } alt="" />
//                 <input  onChange={e=>setImage(e.target.files[0])} type="file" id='image' hidden />
//             </label>
//             <p>Upload Company <br />logo</p>
//           </div>
//         </>
//      :     <>
//           {state !== "Login" && (
//             <div className='flex items-center border rounded-lg px-3 py-2 gap-2'>
//               <img className='w-5 opacity-70' src={assets.person_icon} alt="" />
//               <input
//                 className='outline-none w-full text-sm'
//                 type="text"
//                 placeholder='Company Name'
//                 value={name}
//                 onChange={e=>setName(e.target.value)}
//               />
//             </div>
//           )}

//           <div className='flex items-center border rounded-lg px-3 py-2 gap-2'>
//             <img className='w-5 opacity-70' src={assets.email_icon} alt="" />
//             <input
//               className='outline-none w-full text-sm'
//               type="email"
//               placeholder='Email Id'
//               value={email}
//               onChange={e=>setEmail(e.target.value)}
//             />
//           </div>

//           <div className='flex items-center border rounded-lg px-3 py-2 gap-2'>
//             <img className='w-5 opacity-70' src={assets.lock_icon} alt="" />
//             <input
//               className='outline-none w-full text-sm'
//               type="password"
//               placeholder='Password'
//               value={password}
//               onChange={e=>setPassword(e.target.value)}
//             />
//           </div>

         
//         </>
//     }

//     {state === "Login" && <p className='text-sm text-blue-600 cursor-pointer'>
//             Forgot password?
//           </p>
//           }
     
        
        

//         <button
          
//           type="submit"
//           className='w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition'
//         >
//           {state === "Login" ? "Login" : isTextDataSubmitted ? "Create Account" : "Sign Up"}
//         </button>

//         <p className='text-sm text-center'>
//           {state === "Login" ? "Don't have an account?" : "Already have an account?"}
//           <span
//             onClick={()=>setState(state === "Login" ? "Sign Up" : "Login")}
//             className='text-blue-600 cursor-pointer ml-1'
//           >
//             {state === "Login" ? "Sign Up" : "Login"}
//           </span>
//         </p>

//         <img onClick={e=>setShowRecruiterLogin(false)} src={assets.cross_icon} className='absolute top-4 right-4 w-6 cursor-pointer' alt="" />

//       </form>
//     </div>
//   )
// }

// export default RacruiterLogin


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
      return toast.error("Please fill all fields");
    }

    try {
      // ---------------- SIGN UP STEP 1 ----------------

      if (state === "Sign Up" && !isTextDataSubmitted) {
        setIsTextDataSubmitted(true);
        return;
      }

      // ---------------- SIGN UP FINAL ----------------

      if (state === "Sign Up") {
        const { data } = await axios.post(
          `${backendUrl}/api/company/register`,
          {
            name,
            email,
            password,
          }
        );

        if (data.success) {
          localStorage.setItem("companyToken", data.token);
          localStorage.setItem(
            "companyData",
            JSON.stringify(data.company)
          );

          toast.success("Company Registered Successfully");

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
          email,
          password,
        }
      );

      if (data.success) {
        localStorage.setItem("companyToken", data.token);
        localStorage.setItem(
          "companyData",
          JSON.stringify(data.company)
        );

        toast.success("Login Successful");

        setShowRecruiterLogin(false);

        navigate("/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <form
        onSubmit={onsubmitHandler}
        className="relative bg-white w-[400px] p-10 rounded-xl shadow-lg text-slate-600 space-y-5"
      >
        <h1 className="text-2xl font-semibold text-gray-800 text-center">
          Recruiter {state}
        </h1>

        <p className="text-sm text-gray-500 text-center">
          Welcome back! Please sign in to continue.
        </p>

        {state === "Sign Up" && isTextDataSubmitted ? (
          <>
            <div className="flex flex-col items-center justify-center gap-3">
              <label htmlFor="image">
                <img
                  className="w-20 h-20 rounded-full object-cover cursor-pointer border"
                  src={
                    image
                      ? URL.createObjectURL(image)
                      : assets.upload_area
                  }
                  alt=""
                />

                <input
                  hidden
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </label>

              <p className="text-center text-sm">
                Upload Company Logo
                <br />
                <span className="text-gray-400">
                  (Backend image upload not added yet)
                </span>
              </p>
            </div>
          </>
        ) : (
          <>
            {state !== "Login" && (
              <div className="flex items-center border rounded-lg px-3 py-2 gap-2">
                <img
                  className="w-5 opacity-70"
                  src={assets.person_icon}
                  alt=""
                />

                <input
                  className="outline-none w-full text-sm"
                  type="text"
                  placeholder="Company Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="flex items-center border rounded-lg px-3 py-2 gap-2">
              <img
                className="w-5 opacity-70"
                src={assets.email_icon}
                alt=""
              />

              <input
                className="outline-none w-full text-sm"
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex items-center border rounded-lg px-3 py-2 gap-2">
              <img
                className="w-5 opacity-70"
                src={assets.lock_icon}
                alt=""
              />

              <input
                className="outline-none w-full text-sm"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </>
        )}

        {state === "Login" && (
          <p className="text-sm text-blue-600 cursor-pointer hover:underline">
            Forgot Password?
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all"
        >
          {state === "Login"
            ? "Login"
            : isTextDataSubmitted
            ? "Create Account"
            : "Continue"}
        </button>

        <p className="text-sm text-center">
          {state === "Login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            className="text-blue-600 cursor-pointer ml-1"
            onClick={() => {
              setState(state === "Login" ? "Sign Up" : "Login");
              setIsTextDataSubmitted(false);
              setImage(false);
              setName("");
              setEmail("");
              setPassword("");
            }}
          >
            {state === "Login" ? "Sign Up" : "Login"}
          </span>
        </p>

        <img
          onClick={() => setShowRecruiterLogin(false)}
          src={assets.cross_icon}
          className="absolute top-4 right-4 w-6 cursor-pointer"
          alt=""
        />
      </form>
    </div>
  );
};

export default RacruiterLogin;