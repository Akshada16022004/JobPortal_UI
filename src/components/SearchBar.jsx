import { useDispatch, useSelector } from "react-redux";
import {
  setSearch,
  setFilterCompany,
  setFilterLocation,
  setSortBy,
} from "../features/jobSlice";
import { Search } from "lucide-react";

export default function SearchBar() {
  const dispatch = useDispatch();
  const { search, filterCompany, filterLocation, sortBy, jobs } = useSelector(
    (state) => state.jobs
  );

  const companies = ["All", ...new Set(jobs.map((j) => j.company))];
  const locations = ["All", ...new Set(jobs.map((j) => j.location))];

  return (
    <div className="w-full sticky top-16 z-40">
      <div className="backdrop-blur-xl bg-white/60 border border-gray-200/50 shadow-xl
                      rounded-2xl p-5 flex flex-col md:flex-row items-center gap-4
                      transition-all duration-300 hover:shadow-2xl hover:bg-white/70">

        {/* Search Input */}
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 
                       focus:ring-2 focus:ring-blue-400 focus:border-blue-400 
                       transition-all bg-white/80"
            placeholder="Search job title..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </div>

        {/* Company Filter */}
        <select
          value={filterCompany}
          onChange={(e) => dispatch(setFilterCompany(e.target.value))}
          className="w-full md:w-1/5 px-4 py-3 rounded-xl bg-white/80 border border-gray-300
                     focus:ring-2 focus:ring-blue-400 transition-all cursor-pointer"
        >
          {companies.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        {/* Location Filter */}
        <select
          value={filterLocation}
          onChange={(e) => dispatch(setFilterLocation(e.target.value))}
          className="w-full md:w-1/5 px-4 py-3 rounded-xl bg-white/80 border border-gray-300
                     focus:ring-2 focus:ring-blue-400 transition-all cursor-pointer"
        >
          {locations.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="w-full md:w-1/5 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500
                     text-white font-medium shadow-md transition-all hover:shadow-lg cursor-pointer
                     focus:ring-2 focus:ring-blue-300"
        >
          <option value="none" className="text-black">Sort</option>
          <option value="date" className="text-black">Newest</option>
          <option value="salary" className="text-black">Highest Salary</option>
        </select>
      </div>
    </div>
  );
}
