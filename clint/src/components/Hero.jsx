import React, { useContext, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = (e) => {
    if (e) e.preventDefault();

    setSearchFilter({
      title: titleRef.current?.value || "",
      location: locationRef.current?.value || "",
    });

    setIsSearched(true);
  };

  return (
    <section className="container mx-auto px-4 lg:px-8 2xl:px-20 my-6 lg:my-10">
      {/* Hero Banner Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white py-14 sm:py-20 px-6 sm:px-12 text-center rounded-3xl shadow-2xl border border-indigo-900/40">
        
        {/* Background Decorative Blobs */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>

        {/* Floating Top Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-blue-200 mb-6 shadow-inner animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Over 10,000+ Verified Careers Available</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 max-w-4xl mx-auto leading-tight sm:leading-none">
          Your Next Big Career Move <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-300 via-indigo-200 to-sky-300 bg-clip-text text-transparent">
            Starts Right Here
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-300 text-sm sm:text-base lg:text-lg mb-10 max-w-2xl mx-auto font-normal leading-relaxed">
          Discover high-paying roles at top companies worldwide. Connect with hiring managers and kickstart your dream career.
        </p>

        {/* Glassmorphism Search Bar Form */}
        <form
          onSubmit={onSearch}
          className="bg-white/95 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl shadow-xl border border-white/20 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-3"
        >
          {/* Job Title Input */}
          <div className="flex items-center gap-3 px-4 py-2.5 w-full bg-slate-50 md:bg-transparent rounded-xl border border-slate-200 md:border-none focus-within:ring-2 focus-within:ring-blue-500/30">
            <img src={assets.search_icon} alt="Search Icon" className="w-5 h-5 opacity-60" />
            <input
              type="text"
              placeholder="Search by job title or keyword..."
              className="w-full text-slate-800 text-sm placeholder-slate-400 bg-transparent outline-none font-medium"
              ref={titleRef}
            />
          </div>

          <div className="hidden md:block w-px h-8 bg-slate-200"></div>

          {/* Location Input */}
          <div className="flex items-center gap-3 px-4 py-2.5 w-full bg-slate-50 md:bg-transparent rounded-xl border border-slate-200 md:border-none focus-within:ring-2 focus-within:ring-blue-500/30">
            <img src={assets.location_icon} alt="Location Icon" className="w-5 h-5 opacity-60" />
            <input
              type="text"
              placeholder="City, state, or remote"
              className="w-full text-slate-800 text-sm placeholder-slate-400 bg-transparent outline-none font-medium"
              ref={locationRef}
            />
          </div>

          {/* Submit Search Button */}
          <button
            type="submit"
            className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <img src={assets.search_icon} alt="" className="w-4 h-4 invert brightness-200" />
            <span>Search Jobs</span>
          </button>
        </form>
      </div>

      {/* Trusted By Top Companies Strip */}
      <div className="mt-8 bg-white border border-slate-200/80 shadow-xs rounded-2xl p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Trusted by Top Industry Leaders
        </p>

        <div className="flex items-center justify-center gap-8 sm:gap-12 lg:gap-16 flex-wrap opacity-75 hover:opacity-100 transition-opacity duration-300">
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.microsoft_logo} alt="Microsoft" />
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.walmart_logo} alt="Walmart" />
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.accenture_logo} alt="Accenture" />
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.amazon_logo} alt="Amazon" />
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.samsung_logo} alt="Samsung" />
          <img className="h-5 sm:h-6 object-contain grayscale hover:grayscale-0 transition" src={assets.adobe_logo} alt="Adobe" />
        </div>
      </div>
    </section>
  );
};

export default Hero;