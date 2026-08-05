import React, { useContext, useState, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JOBS_PER_PAGE = 6;

const JobListing = () => {
  const {
    isSearched,
    searchFilter,
    setSearchFilter,
    jobs,
    loading = false,
  } = useContext(AppContext);

  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);

  // Category Filter Handler
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  // Location Filter Handler
  const handleLocationChange = (location) => {
    setSelectedLocation((prev) =>
      prev.includes(location)
        ? prev.filter((c) => c !== location)
        : [...prev, location]
    );
    setCurrentPage(1);
  };

  // Memoized Filtered Jobs
  const filteredJobs = useMemo(() => {
    return jobs
      .slice()
      .reverse()
      .filter((job) => {
        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.includes(job.category);

        const matchesLocation =
          selectedLocation.length === 0 ||
          selectedLocation.includes(job.location);

        const matchesTitle =
          searchFilter.title === "" ||
          job.title
            ?.toLowerCase()
            .includes(searchFilter.title.toLowerCase());

        const matchesSearchLocation =
          searchFilter.location === "" ||
          job.location
            ?.toLowerCase()
            .includes(searchFilter.location.toLowerCase());

        return (
          matchesCategory &&
          matchesLocation &&
          matchesTitle &&
          matchesSearchLocation
        );
      });
  }, [jobs, selectedCategories, selectedLocation, searchFilter]);

  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);

  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE
  );

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLocation([]);
    setSearchFilter({
      title: "",
      location: "",
    });
    setCurrentPage(1);
  };

  return (
    <section className="container mx-auto px-4 lg:px-8 2xl:px-20 my-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filter Sidebar */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs sticky top-24">
            
            {/* Active Search Badges */}
            {isSearched && (searchFilter.title || searchFilter.location) && (
              <div className="mb-5 pb-4 border-b border-slate-100">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Current Search Filters
                </h3>

                <div className="flex flex-wrap gap-2">
                  {searchFilter.title && (
                    <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3 py-1 rounded-lg">
                      Title: {searchFilter.title}
                      <button
                        onClick={() =>
                          setSearchFilter((prev) => ({ ...prev, title: "" }))
                        }
                        className="hover:bg-blue-200/60 p-0.5 rounded-full"
                      >
                        <img src={assets.cross_icon} alt="Remove" className="w-3 h-3" />
                      </button>
                    </span>
                  )}

                  {searchFilter.location && (
                    <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold px-3 py-1 rounded-lg">
                      Loc: {searchFilter.location}
                      <button
                        onClick={() =>
                          setSearchFilter((prev) => ({ ...prev, location: "" }))
                        }
                        className="hover:bg-indigo-200/60 p-0.5 rounded-full"
                      >
                        <img src={assets.cross_icon} alt="Remove" className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Mobile Filter Toggle Button */}
            <button
              className="w-full lg:hidden py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition flex items-center justify-between"
              onClick={() => setShowFilters((prev) => !prev)}
            >
              <span className="flex items-center gap-2">⚙️ Refine Search Filters</span>
              <span>{showFilters ? "▲ Hide" : "▼ Show"}</span>
            </button>

            {/* Filter Content */}
            <div className={`mt-4 lg:mt-0 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800 text-base">Filter Jobs</h3>
                
                {(selectedCategories.length > 0 ||
                  selectedLocation.length > 0 ||
                  searchFilter.title ||
                  searchFilter.location) && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Category Filter Group */}
              <div className="mb-6">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Job Category
                </h4>
                <div className="space-y-2.5">
                  {JobCategories.map((category) => {
                    const isChecked = selectedCategories.includes(category);
                    return (
                      <label
                        key={category}
                        htmlFor={`cat-${category}`}
                        className={`flex items-center gap-3 text-xs sm:text-sm font-medium p-2 rounded-xl cursor-pointer transition-colors ${
                          isChecked
                            ? "bg-blue-50/80 text-blue-700 font-semibold"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <input
                          id={`cat-${category}`}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleCategoryChange(category)}
                          className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 accent-blue-600"
                        />
                        <span>{category}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Location Filter Group */}
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Location
                </h4>
                <div className="space-y-2.5">
                  {JobLocations.map((location) => {
                    const isChecked = selectedLocation.includes(location);
                    return (
                      <label
                        key={location}
                        htmlFor={`loc-${location}`}
                        className={`flex items-center gap-3 text-xs sm:text-sm font-medium p-2 rounded-xl cursor-pointer transition-colors ${
                          isChecked
                            ? "bg-indigo-50/80 text-indigo-700 font-semibold"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <input
                          id={`loc-${location}`}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleLocationChange(location)}
                          className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 accent-blue-600"
                        />
                        <span>{location}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </aside>

        {/* Main Jobs Feed */}
        <main className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 id="job-list" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Latest Job Openings
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm font-medium mt-1">
                Showing <strong className="text-slate-800">{filteredJobs.length}</strong> available positions
              </p>
            </div>
          </div>

          {loading ? (
            /* Skeleton Loading State */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs animate-pulse">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="flex gap-2 mb-4">
                    <div className="h-6 w-16 bg-slate-200 rounded-lg"></div>
                    <div className="h-6 w-16 bg-slate-200 rounded-lg"></div>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                  </div>
                  <div className="h-10 bg-slate-200 rounded-xl w-full"></div>
                </div>
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            /* Empty State */
            <div className="bg-white border border-slate-200/90 rounded-2xl p-12 text-center shadow-xs">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🔍
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No Matching Jobs Found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                We couldn't find any positions matching your selected criteria. Try resetting your search filters.
              </p>
              <button
                onClick={clearFilters}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm transition"
              >
                Clear Search Filters
              </button>
            </div>
          ) : (
            <>
              {/* Jobs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paginatedJobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10 pt-6 border-t border-slate-200/60">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Previous Page"
                  >
                    <img src={assets.left_arrow_icon} alt="Prev" className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`w-10 h-10 rounded-xl text-xs font-bold transition ${
                        currentPage === index + 1
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Next Page"
                  >
                    <img src={assets.right_arrow_icon} alt="Next" className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>

      </div>
    </section>
  );
};

export default JobListing;