// React imports
// import React, { useContext, useState, useEffect } from "react";

// // Context import
// import { AppContext } from "../context/AppContext";

// // Assets and data import
// import { assets, JobCategories, JobLocations } from "../assets/assets";

// // JobCard component
// import JobCard from "./JobCard";

// const JobListing = () => {

//   // Context data
//   const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

//   // States
//   const [showFilters, setShowFilters] = useState(false);
//   const [currentPage, setcurrentPage] = useState(1);
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [selectedLocation, setSelectedLocation] = useState([]);
//   const [filteredJobs, setFilteredJobs] = useState([]);

//   // Category checkbox handler
//   const handleCategoryChange = (category) => {
//     setSelectedCategories(prev =>
//       prev.includes(category)
//         ? prev.filter(c => c !== category)
//         : [...prev, category]
//     );
//   };

//   // Location checkbox handler
//   const handleLocationChange = (location) => {
//     setSelectedLocation(prev =>
//       prev.includes(location)
//         ? prev.filter(c => c !== location)
//         : [...prev, location]
//     );
//   };

//   // Filtering jobs
//   useEffect(() => {

//     const matchesCategory = job =>
//       selectedCategories.length === 0 ||
//       selectedCategories.includes(job.category);

//     const matchesLocation = job =>
//       selectedLocation.length === 0 ||
//       selectedLocation.includes(job.location);

//     const matchesTitle = job =>
//       searchFilter.title === "" ||
//       job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

//     const matchesSearchLocation = job =>
//       searchFilter.location === "" ||
//       job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

//     const newFilteredJobs = jobs
//       .slice()
//       .reverse()
//       .filter(
//         job =>
//           matchesCategory(job) &&
//           matchesLocation(job) &&
//           matchesTitle(job) &&
//           matchesSearchLocation(job)
//       );

//     setFilteredJobs(newFilteredJobs);
//     setcurrentPage(1);

//   }, [jobs, selectedCategories, selectedLocation, searchFilter]);

//   return (

//     <div className="container 2xl:px-20 mx-auto my-10 flex flex-col lg:flex-row max-lg:space-y-8 py-8">

//       {/* Sidebar */}
//       <div className="w-full lg:w-1/4 bg-white p-4">

//         {/* Current Search */}
//         {isSearched &&
//           (searchFilter.title !== "" || searchFilter.location !== "") && (
//             <>
//               <h3 className="font-medium text-lg mb-4">Current Search</h3>

//               <div className="mb-4 text-gray-600">

//                 {searchFilter.title && (
//                   <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
//                     {searchFilter.title}
//                     <img
//                       onClick={() =>
//                         setSearchFilter(prev => ({ ...prev, title: "" }))
//                       }
//                       className="cursor-pointer"
//                       src={assets.cross_icon}
//                       alt=""
//                     />
//                   </span>
//                 )}

//                 {searchFilter.location && (
//                   <span className="ml-2 inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded">
//                     {searchFilter.location}
//                     <img
//                       onClick={() =>
//                         setSearchFilter(prev => ({ ...prev, location: "" }))
//                       }
//                       className="cursor-pointer"
//                       src={assets.cross_icon}
//                       alt=""
//                     />
//                   </span>
//                 )}

//               </div>
//             </>
//           )}

//         {/* Mobile Filter Button */}
//         <button
//           onClick={() => setShowFilters(prev => !prev)}
//           className="px-6 py-1.5 rounded border border-gray-400 lg:hidden"
//         >
//           {showFilters ? "Close" : "Filters"}
//         </button>

//         {/* Category Filter */}
//         <div className={showFilters ? "" : "max-lg:hidden"}>
//           <h4 className="font-medium text-lg py-4">Search by Category</h4>

//           <ul className="space-y-4 text-gray-600">
//             {JobCategories.map((category, index) => (
//               <li className="flex gap-3 items-center" key={index}>
//                 <input
//                   className="scale-125"
//                   type="checkbox"
//                   onChange={() => handleCategoryChange(category)}
//                   checked={selectedCategories.includes(category)}
//                 />
//                 {category}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Location Filter */}
//         <div className={showFilters ? "" : "max-lg:hidden"}>
//           <h4 className="font-medium text-lg py-4 pt-14">Search by Location</h4>

//           <ul className="space-y-4 text-gray-600">
//             {JobLocations.map((location, index) => (
//               <li className="flex gap-3 items-center" key={index}>
//                 <input
//                   className="scale-125"
//                   type="checkbox"
//                   onChange={() => handleLocationChange(location)}
//                   checked={selectedLocation.includes(location)}
//                 />
//                 {location}
//               </li>
//             ))}
//           </ul>
//         </div>

//       </div>

//       {/* Job Listing Section */}
//       <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">

//         <h3 className="font-medium text-3xl pt-2" id="job-list">
//           Latest Jobs
//         </h3>

//         <p className="mb-8">Get your desired job from top companies</p>

//         {/* Jobs Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

//           {filteredJobs
//             .slice((currentPage - 1) * 6, currentPage * 6)
//             .map((job, index) => (
//               <JobCard key={index} job={job} />
//             ))}

//         </div>

//         {/* Pagination */}
//         {filteredJobs.length > 0 && (
//           <div className="flex items-center justify-center space-x-2 mt-10">

//             <a href="#job-list">
//               <img
//                 onClick={() =>
//                   setcurrentPage(Math.max(1, currentPage - 1))
//                 }
//                 src={assets.left_arrow_icon}
//                 alt=""
//               />
//             </a>

//             {Array.from({
//               length: Math.ceil(filteredJobs.length / 6),
//             }).map((_, index) => (
//               <a key={index} href="#job-list">
//                 <button
//                   onClick={() => setcurrentPage(index + 1)}
//                   className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${
//                     currentPage === index + 1
//                       ? "bg-blue-100 text-blue-500"
//                       : "text-gray-500"
//                   }`}
//                 >
//                   {index + 1}
//                 </button>
//               </a>
//             ))}

//             <a href="#job-list">
//               <img
//                 onClick={() =>
//                   setcurrentPage(
//                     Math.min(
//                       currentPage + 1,
//                       Math.ceil(filteredJobs.length / 6)
//                     )
//                   )
//                 }
//                 src={assets.right_arrow_icon}
//                 alt=""
//               />
//             </a>

//           </div>
//         )}

//       </section>

//     </div>
//   );
// };

// export default JobListing;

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

  // Category Filter
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  // Location Filter
  const handleLocationChange = (location) => {
    setSelectedLocation((prev) =>
      prev.includes(location)
        ? prev.filter((c) => c !== location)
        : [...prev, location]
    );
    setCurrentPage(1);
  };

  // Filter Jobs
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
    <div className="container 2xl:px-20 mx-auto my-10 flex flex-col lg:flex-row max-lg:space-y-8 py-8">
      {/* Sidebar */}
      <div className="w-full lg:w-1/4 bg-white p-4">
        {isSearched &&
          (searchFilter.title || searchFilter.location) && (
            <>
              <h3 className="font-medium text-lg mb-4">Current Search</h3>

              <div className="flex flex-wrap gap-2 mb-4">
                {searchFilter.title && (
                  <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-1 rounded">
                    {searchFilter.title}
                    <img
                      src={assets.cross_icon}
                      alt="Remove title filter"
                      className="cursor-pointer"
                      onClick={() =>
                        setSearchFilter((prev) => ({
                          ...prev,
                          title: "",
                        }))
                      }
                    />
                  </span>
                )}

                {searchFilter.location && (
                  <span className="inline-flex items-center gap-2 bg-red-50 border border-red-200 px-4 py-1 rounded">
                    {searchFilter.location}
                    <img
                      src={assets.cross_icon}
                      alt="Remove location filter"
                      className="cursor-pointer"
                      onClick={() =>
                        setSearchFilter((prev) => ({
                          ...prev,
                          location: "",
                        }))
                      }
                    />
                  </span>
                )}
              </div>
            </>
          )}

        <button
          className="px-6 py-2 rounded border border-gray-300 lg:hidden"
          onClick={() => setShowFilters((prev) => !prev)}
        >
          {showFilters ? "Close Filters" : "Filters"}
        </button>

        <div className={showFilters ? "" : "max-lg:hidden"}>
          <div className="flex justify-between items-center mt-6">
            <h4 className="font-semibold text-lg">Category</h4>

            {(selectedCategories.length > 0 ||
              selectedLocation.length > 0 ||
              searchFilter.title ||
              searchFilter.location) && (
              <button
                onClick={clearFilters}
                className="text-blue-600 text-sm"
              >
                Clear
              </button>
            )}
          </div>

          <ul className="space-y-3 mt-4">
            {JobCategories.map((category) => (
              <li key={category} className="flex items-center gap-3">
                <input
                  id={category}
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <label htmlFor={category}>{category}</label>
              </li>
            ))}
          </ul>

          <h4 className="font-semibold text-lg mt-10 mb-4">Location</h4>

          <ul className="space-y-3">
            {JobLocations.map((location) => (
              <li key={location} className="flex items-center gap-3">
                <input
                  id={location}
                  type="checkbox"
                  checked={selectedLocation.includes(location)}
                  onChange={() => handleLocationChange(location)}
                />
                <label htmlFor={location}>{location}</label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Job Listing */}
      <section className="w-full lg:w-3/4 max-lg:px-4">
        <h2 id="job-list" className="text-3xl font-semibold">
          Latest Jobs
        </h2>

        <p className="text-gray-500 mt-2">
          {filteredJobs.length} Jobs Found
        </p>

        {loading ? (
          <div className="py-20 text-center">
            <p className="text-lg font-medium">Loading Jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-semibold">
              No Jobs Found
            </h3>
            <p className="text-gray-500 mt-2">
              Try changing your filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
              {paginatedJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  aria-label="Previous Page"
                >
                  <img
                    src={assets.left_arrow_icon}
                    alt="Previous Page"
                  />
                </button>

                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-10 h-10 rounded border ${
                      currentPage === index + 1
                        ? "bg-blue-600 text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                  aria-label="Next Page"
                >
                  <img
                    src={assets.right_arrow_icon}
                    alt="Next Page"
                  />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default JobListing;