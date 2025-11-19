//  import { Link } from "react-router-dom";
//   export default function Navbar() {
//    return (
//      <nav className="bg-white shadow-md sticky top-0 z-50">
//        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
//          <h1 className="text-2xl font-bold text-blue-600">Job Board</h1>

//          <div className="flex space-x-6 text-gray-700 font-medium">
//            <Link to="/" className="hover:text-blue-600">Jobs</Link>
//            <Link to="/bookmarks" className="hover:text-blue-600">Bookmarks</Link>
//          </div>
//        </div>
//      </nav>
//   );
//  }
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const { bookmarks } = useSelector((state) => state.jobs);
  const location = useLocation();

  return (
    <nav className="bg-gray-900 border-b border-gray-700 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link 
          to="/" 
          className="text-2xl font-bold text-white hover:text-blue-400 transition-colors"
        >
          JobBoard
        </Link>

        <div className="flex space-x-1 bg-gray-800 rounded-lg p-1 border border-gray-700">
          <Link 
            to="/" 
            className={`flex items-center gap-2 py-2 px-6 rounded-md transition-all duration-300 font-medium ${
              location.pathname === "/" 
                ? "bg-blue-500 text-white shadow-lg" 
                : "text-gray-300 hover:text-white hover:bg-gray-700"
            }`}
          >
            <i className="fas fa-search text-sm"></i>
            Jobs
          </Link>
          <Link 
            to="/bookmarks" 
            className={`flex items-center gap-2 py-2 px-6 rounded-md transition-all duration-300 font-medium relative ${
              location.pathname === "/bookmarks" 
                ? "bg-blue-500 text-white shadow-lg" 
                : "text-gray-300 hover:text-white hover:bg-gray-700"
            }`}
          >
            <i className="fas fa-bookmark text-sm"></i>
            Bookmarks
            {bookmarks.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-gray-900">
                {bookmarks.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}