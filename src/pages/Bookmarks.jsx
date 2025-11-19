import React from "react";
import { useSelector } from "react-redux";
import JobCard from "../components/JobCard";

export default function Bookmarks() {
  const jobs = useSelector((state) => state.jobs.jobs);
  const bookmarks = useSelector((state) => state.jobs.bookmarks);

  const bookmarkedJobs = jobs.filter((job) => bookmarks.includes(job.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/50 to-indigo-50/30 p-6">

      {/* HEADER - Clean & Professional */}
      <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <i className="fas fa-bookmark text-white text-2xl"></i>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
              <p className="text-gray-600 mt-2 text-lg">
                Your curated collection of opportunities
              </p>
            </div>
          </div>
          <div className="text-center bg-blue-50 px-6 py-4 rounded-xl border border-blue-200">
            <div className="text-3xl font-bold text-blue-600">{bookmarkedJobs.length}</div>
            <div className="text-sm text-blue-800 font-medium mt-1">Jobs Saved</div>
          </div>
        </div>
      </div>

      {/* EMPTY STATE with Illustration */}
      {bookmarkedJobs.length === 0 ? (
        <div className="max-w-2xl mx-auto text-center py-20">
          {/* Illustration/Logo */}
           <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg border border-blue-200">
  <svg className="w-28 h-28 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
  </svg>
</div> 
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your collection is empty</h2>
          <p className="text-gray-600 text-xl mb-8 leading-relaxed">
            Start building your dream career by saving jobs that match your aspirations
          </p>
        </div>
      ) : (
        <>
          {/* JOBS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedJobs.map((job) => (
              <div 
                key={job.id} 
                className="transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <JobCard job={job} />
              </div>
            ))}
          </div>

          
          
        </>
      )}
    </div>
  );
}