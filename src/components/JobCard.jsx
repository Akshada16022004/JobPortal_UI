import { useDispatch, useSelector } from "react-redux";
import { toggleBookmark } from "../features/jobSlice";
import { Bookmark, BookmarkCheck } from "lucide-react";

export default function JobCard({ job }) {
  const dispatch = useDispatch();
  const bookmarked = useSelector((state) =>
    state.jobs.bookmarks.includes(job.id)
  );

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition-all duration-200 relative">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{job.title}</h2>
          <p className="text-gray-600 mt-1">{job.company} • {job.location}</p>
        </div>

        <button
          onClick={() => dispatch(toggleBookmark(job.id))}
          className="hover:scale-125 transition-transform"
        >
          {bookmarked ? (
            <BookmarkCheck size={24} className="text-blue-600" />
          ) : (
            <Bookmark size={24} className="text-gray-500 hover:text-blue-600" />
          )}
        </button>
      </div>

      <p className="mt-3 text-lg font-medium text-green-600">
        ₹ {job.salary.toLocaleString()}
      </p>

      <p className="mt-1 text-sm text-gray-500">
        Posted on {job.date}
      </p>
    </div>
  );
}
