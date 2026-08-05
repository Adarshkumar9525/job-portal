import React from "react";

const Loading = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="relative flex items-center justify-center mb-6">
        {/* Outer Ring */}
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        {/* Inner Ring */}
        <div className="absolute w-10 h-10 border-4 border-indigo-100 border-b-indigo-500 rounded-full animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }}></div>
      </div>
      
      <h3 className="font-bold text-slate-800 text-lg tracking-tight mb-1">
        Loading Job Portal...
      </h3>
      <p className="text-slate-400 text-xs font-medium">
        Fetching the latest job opportunities for you.
      </p>
    </div>
  );
};

export default Loading;