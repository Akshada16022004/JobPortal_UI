import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearch,
  setFilterCompany,
  setFilterLocation,
  setSortBy,
} from "../features/jobSlice";

export default function Filters({ companies, locations }) {
  const dispatch = useDispatch();

  const { search, filterCompany, filterLocation, sortBy } = useSelector(
    (state) => state.jobs
  );

  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-200 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Filters</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search jobs..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        {/* Company Filter */}
        <select
          value={filterCompany}
          onChange={(e) => dispatch(setFilterCompany(e.target.value))}
          className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="All">🏢 All Companies</option>
          {companies.map((company, idx) => (
            <option key={idx} value={company}>{company}</option>
          ))}
        </select>

        {/* Location Filter */}
        <select
          value={filterLocation}
          onChange={(e) => dispatch(setFilterLocation(e.target.value))}
          className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="All">📍 All Locations</option>
          {locations.map((loc, idx) => (
            <option key={idx} value={loc}>{loc}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">⬇ Sort By</option>
          <option value="salary-high">💰 Salary: High → Low</option>
          <option value="salary-low">💰 Salary: Low → High</option>
          <option value="newest">🕒 Newest</option>
          <option value="oldest">🕒 Oldest</option>
        </select>
      </div>
    </div>
  );
}
