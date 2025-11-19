import { useSelector } from "react-redux";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

export default function JobList() {
  const {
    jobs,
    search,
    filterCompany,
    filterLocation,
    sortBy,
    currentPage,
    itemsPerPage,
    bookmarks
  } = useSelector((state) => state.jobs);

  // FILTERING
  let filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase()) ||
    j.description.toLowerCase().includes(search.toLowerCase())
  );

  if (filterCompany !== "All") {
    filtered = filtered.filter((j) => j.company === filterCompany);
  }

  if (filterLocation !== "All") {
    filtered = filtered.filter((j) => j.location === filterLocation);
  }

  // SORTING
  if (sortBy === "date") {
    filtered = filtered.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
  }
  if (sortBy === "salary") {
    filtered = filtered.sort((a, b) => b.salary - a.salary);
  }

  // PAGINATION
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 p-6">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Opportunities</h1>
              <p className="text-gray-600 text-lg">
                Discover your next career move from available positions
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{filtered.length}</div>
                <div className="text-sm text-gray-600">Jobs Found</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{bookmarks.length}</div>
                <div className="text-sm text-gray-600">Saved</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="max-w-7xl mx-auto mb-8">
        <SearchBar />
      </div>

      {/* Results Info */}
      {(search || filterCompany !== "All" || filterLocation !== "All") && (
        <div className="max-w-7xl mx-auto mb-6">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-blue-800">
                <i className="fas fa-filter"></i>
                <span className="font-medium">Active Filters:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {search && (
                  <span className="bg-white px-3 py-1 rounded-full text-sm border border-blue-200 text-blue-700">
                    Search: "{search}"
                  </span>
                )}
                {filterCompany !== "All" && (
                  <span className="bg-white px-3 py-1 rounded-full text-sm border border-green-200 text-green-700">
                    Company: {filterCompany}
                  </span>
                )}
                {filterLocation !== "All" && (
                  <span className="bg-white px-3 py-1 rounded-full text-sm border border-purple-200 text-purple-700">
                    Location: {filterLocation}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Job Grid */}
      {paginated.length === 0 ? (
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-search text-gray-400 text-3xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No jobs found</h2>
            <p className="text-gray-600 text-lg mb-6">
              Try adjusting your search criteria or browse all available positions
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              View All Jobs
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto">
          {/* Job Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginated.map((job) => (
              <div 
                key={job.id} 
                className="transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <JobCard job={job} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8">
            <Pagination />
          </div>

          {/* Results Summary */}
          <div className="mt-8 text-center text-gray-600">
            Showing {start + 1}-{Math.min(start + itemsPerPage, filtered.length)} of {filtered.length} jobs
            {filtered.length < jobs.length && (
              <span className="text-blue-600 ml-2">
                (filtered from {jobs.length} total)
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}