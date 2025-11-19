import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "../features/jobSlice";

export default function Pagination() {
  const dispatch = useDispatch();
  const { currentPage, itemsPerPage, jobs } = useSelector((s) => s.jobs);

  const totalPages = Math.ceil(jobs.length / itemsPerPage);

  return (
    <div className="flex gap-3 justify-center my-6">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => dispatch(setCurrentPage(i + 1))}
          className={`px-4 py-2 border rounded-lg shadow-sm transition
            ${currentPage === i + 1
              ? "bg-blue-600 text-white"
              : "bg-white hover:bg-gray-100"
            }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
