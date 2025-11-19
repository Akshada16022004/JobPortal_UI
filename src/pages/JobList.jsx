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
  } = useSelector((state) => state.jobs);

  // FILTERING
  let filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filterCompany !== "All") {
    filtered = filtered.filter((j) => j.company === filterCompany);
  }

  if (filterLocation !== "All") {
    filtered = filtered.filter((j) => j.location === filterLocation);
  }

  // SORTING
  if (sortBy === "date") {
    filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  if (sortBy === "salary") {
    filtered = filtered.sort((a, b) => b.salary - a.salary);
  }

  // PAGINATION
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      {/* Search + Filters */}
      <div className="mb-8">
        <SearchBar />
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center">
        <Pagination />
      </div>
      
    </div>
  );
}
