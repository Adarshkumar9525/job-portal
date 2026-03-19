// React imports
import React, { useContext, useState, useEffect } from "react";

// Context import
import { AppContext } from "../context/AppContext";

// Assets and data import
import { assets, JobCategories, JobLocations } from "../assets/assets";

// JobCard component
import JobCard from "./JobCard";

const JobListing = () => {

  // Context data
  const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

  // States
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setcurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  // Category checkbox handler
  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Location checkbox handler
  const handleLocationChange = (location) => {
    setSelectedLocation(prev =>
      prev.includes(location)
        ? prev.filter(c => c !== location)
        : [...prev, location]
    );
  };

  // Filtering jobs
  useEffect(() => {

    const matchesCategory = job =>
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);

    const matchesLocation = job =>
      selectedLocation.length === 0 ||
      selectedLocation.includes(job.location);

    const matchesTitle = job =>
      searchFilter.title === "" ||
      job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

    const matchesSearchLocation = job =>
      searchFilter.location === "" ||
      job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

    const newFilteredJobs = jobs
      .slice()
      .reverse()
      .filter(
        job =>
          matchesCategory(job) &&
          matchesLocation(job) &&
          matchesTitle(job) &&
          matchesSearchLocation(job)
      );

    setFilteredJobs(newFilteredJobs);
    setcurrentPage(1);

  }, [jobs, selectedCategories, selectedLocation, searchFilter]);

  return (

    <div className="container 2xl:px-20 mx-auto my-10 flex flex-col lg:flex-row max-lg:space-y-8 py-8">

      {/* Sidebar */}
      <div className="w-full lg:w-1/4 bg-white p-4">

        {/* Current Search */}
        {isSearched &&
          (searchFilter.title !== "" || searchFilter.location !== "") && (
            <>
              <h3 className="font-medium text-lg mb-4">Current Search</h3>

              <div className="mb-4 text-gray-600">

                {searchFilter.title && (
                  <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
                    {searchFilter.title}
                    <img
                      onClick={() =>
                        setSearchFilter(prev => ({ ...prev, title: "" }))
                      }
                      className="cursor-pointer"
                      src={assets.cross_icon}
                      alt=""
                    />
                  </span>
                )}

                {searchFilter.location && (
                  <span className="ml-2 inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded">
                    {searchFilter.location}
                    <img
                      onClick={() =>
                        setSearchFilter(prev => ({ ...prev, location: "" }))
                      }
                      className="cursor-pointer"
                      src={assets.cross_icon}
                      alt=""
                    />
                  </span>
                )}

              </div>
            </>
          )}

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(prev => !prev)}
          className="px-6 py-1.5 rounded border border-gray-400 lg:hidden"
        >
          {showFilters ? "Close" : "Filters"}
        </button>

        {/* Category Filter */}
        <div className={showFilters ? "" : "max-lg:hidden"}>
          <h4 className="font-medium text-lg py-4">Search by Category</h4>

          <ul className="space-y-4 text-gray-600">
            {JobCategories.map((category, index) => (
              <li className="flex gap-3 items-center" key={index}>
                <input
                  className="scale-125"
                  type="checkbox"
                  onChange={() => handleCategoryChange(category)}
                  checked={selectedCategories.includes(category)}
                />
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* Location Filter */}
        <div className={showFilters ? "" : "max-lg:hidden"}>
          <h4 className="font-medium text-lg py-4 pt-14">Search by Location</h4>

          <ul className="space-y-4 text-gray-600">
            {JobLocations.map((location, index) => (
              <li className="flex gap-3 items-center" key={index}>
                <input
                  className="scale-125"
                  type="checkbox"
                  onChange={() => handleLocationChange(location)}
                  checked={selectedLocation.includes(location)}
                />
                {location}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Job Listing Section */}
      <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">

        <h3 className="font-medium text-3xl pt-2" id="job-list">
          Latest Jobs
        </h3>

        <p className="mb-8">Get your desired job from top companies</p>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {filteredJobs
            .slice((currentPage - 1) * 6, currentPage * 6)
            .map((job, index) => (
              <JobCard key={index} job={job} />
            ))}

        </div>

        {/* Pagination */}
        {filteredJobs.length > 0 && (
          <div className="flex items-center justify-center space-x-2 mt-10">

            <a href="#job-list">
              <img
                onClick={() =>
                  setcurrentPage(Math.max(1, currentPage - 1))
                }
                src={assets.left_arrow_icon}
                alt=""
              />
            </a>

            {Array.from({
              length: Math.ceil(filteredJobs.length / 6),
            }).map((_, index) => (
              <a key={index} href="#job-list">
                <button
                  onClick={() => setcurrentPage(index + 1)}
                  className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${
                    currentPage === index + 1
                      ? "bg-blue-100 text-blue-500"
                      : "text-gray-500"
                  }`}
                >
                  {index + 1}
                </button>
              </a>
            ))}

            <a href="#job-list">
              <img
                onClick={() =>
                  setcurrentPage(
                    Math.min(
                      currentPage + 1,
                      Math.ceil(filteredJobs.length / 6)
                    )
                  )
                }
                src={assets.right_arrow_icon}
                alt=""
              />
            </a>

          </div>
        )}

      </section>

    </div>
  );
};

export default JobListing;