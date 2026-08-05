import React from "react";
import moment from "moment";

const STAGES = ["Applied", "Under Review", "Shortlisted", "Accepted"];

const TimelineTracker = ({ status, statusHistory = [], createdAt }) => {
  const isRejected = status === "Rejected";

  // Build a lookup map of stage -> date from statusHistory array
  const historyMap = (statusHistory || []).reduce((acc, curr) => {
    acc[curr.status] = curr.updatedAt;
    return acc;
  }, {});

  // Determine current active stage index
  let currentIndex = 0;
  if (status === "Under Review") currentIndex = 1;
  else if (status === "Shortlisted") currentIndex = 2;
  else if (status === "Accepted" || status === "Rejected") currentIndex = 3;

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 my-3 shadow-inner">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <span>⏱️</span> Application Progress Timeline
        </h4>
        <span
          className={`text-2xs font-extrabold px-3 py-1 rounded-full border ${
            isRejected
              ? "bg-rose-50 text-rose-700 border-rose-200"
              : status === "Accepted"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-blue-50 text-blue-700 border-blue-200"
          }`}
        >
          Status: {status}
        </span>
      </div>

      {/* Responsive Stepper Container (Horizontal on MD+, Vertical on SM) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
        {STAGES.map((stageName, index) => {
          const isDone = index < currentIndex || (index === 3 && status === "Accepted");
          const isCurrent = index === currentIndex && !isDone;
          const isStageRejected = index === 3 && isRejected;

          // Resolve timestamp for this step
          let stepDate = historyMap[stageName];
          if (!stepDate && index === 0) stepDate = createdAt;

          const stageLabel = isStageRejected ? "Rejected" : stageName;

          return (
            <div
              key={stageName}
              className="flex md:flex-col items-center gap-3.5 md:gap-2 flex-1 relative z-10"
            >
              {/* Step Circle Icon */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-2xs ${
                  isStageRejected
                    ? "bg-rose-600 text-white ring-4 ring-rose-100"
                    : isDone
                    ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                    : isCurrent
                    ? "bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse"
                    : "bg-slate-200 text-slate-500 border border-slate-300"
                }`}
              >
                {isStageRejected ? (
                  "✕"
                ) : isDone ? (
                  "✓"
                ) : (
                  index + 1
                )}
              </div>

              {/* Step Label & Date */}
              <div className="flex-1 md:text-center">
                <p
                  className={`text-xs font-bold ${
                    isStageRejected
                      ? "text-rose-600"
                      : isDone
                      ? "text-emerald-700"
                      : isCurrent
                      ? "text-blue-600"
                      : "text-slate-400"
                  }`}
                >
                  {stageLabel}
                </p>

                {stepDate ? (
                  <p className="text-2xs text-slate-400 font-medium mt-0.5">
                    {moment(stepDate).format("DD MMM, h:mm A")}
                  </p>
                ) : (
                  <p className="text-2xs text-slate-300 font-medium italic mt-0.5">
                    Pending
                  </p>
                )}
              </div>

              {/* Connecting Line (Horizontal on Desktop, Hidden on Mobile) */}
              {index < STAGES.length - 1 && (
                <div className="hidden md:block absolute top-4 left-[calc(50%+1.5rem)] right-[calc(-50%+1.5rem)] h-0.5 bg-slate-200 -z-10">
                  <div
                    className={`h-full transition-all duration-500 ${
                      index < currentIndex ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineTracker;
