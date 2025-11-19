import React from "react";
import { useSelector } from "react-redux";
import JobCard from "../components/JobCard";

export default function Bookmarks() {
  const jobs = useSelector((state) => state.jobs.jobs);
  const bookmarks = useSelector((state) => state.jobs.bookmarks);

  const bookmarkedJobs = jobs.filter((job) => bookmarks.includes(job.id));

  return (
    <div className="p-6 min-h-screen">

      {/* HEADER */}
      <div className="backdrop-blur-xl bg-white/50 p-5 rounded-2xl shadow-lg
                      border border-gray-200 flex items-center justify-between
                      mb-6 animate-fade-in">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Bookmarked Jobs
        </h1>
        <span className="text-gray-600 font-medium">
          {bookmarkedJobs.length} saved
        </span>
      </div>

      {/* EMPTY STATE */}
      {bookmarkedJobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076500.png"
            alt="Empty"
            className="w-32 opacity-70 mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700">
            No bookmarked jobs yet
          </h2>
          <p className="text-gray-500 mt-1">
            Save jobs to view them here later.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-slow">
          {bookmarkedJobs.map((job) => (
            <div key={job.id} className="animate-card">
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
