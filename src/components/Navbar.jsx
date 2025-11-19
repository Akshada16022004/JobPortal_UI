import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Navbar() {
  const { bookmarks } = useSelector((state) => state.jobs);
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 shadow-2xl sticky top-0 z-50 border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Professional Logo */}
 <Link to="/" className="flex items-center space-x-4 group">
  <div className="relative">
    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-all duration-300 group-hover:scale-105">
      <div className="relative w-6 h-6">
        <div className="absolute inset-0 border-2 border-white/90 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        {/* Small accent dots */}
        <div className="absolute -top-1 -right-1 w-1 h-1 bg-yellow-400 rounded-full"></div>
        <div className="absolute -bottom-1 -left-1 w-1 h-1 bg-green-400 rounded-full"></div>
      </div>
    </div>
  </div>
  <div>
    <span className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent block">
      CareerGate
    </span>
    <span className="text-xs text-purple-200/60 font-light tracking-wider block mt-[-2px]">
      Talent Platform
    </span>
  </div>
</Link>

          {/* Desktop Navigation - Professional */}
          <div className="hidden md:flex items-center space-x-1">
            <div className="flex space-x-1 bg-white/5 backdrop-blur-md rounded-xl p-1.5 border border-white/10">
              <Link 
                to="/" 
                className={`flex items-center gap-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium relative ${
                  location.pathname === "/" 
                    ? "bg-blue-600 text-white shadow-md" 
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <i className={`fas fa-briefcase text-sm ${location.pathname === "/" ? "text-white" : "text-blue-400"}`}></i>
                <span>Jobs</span>
                {location.pathname === "/" && (
                  <div className="absolute -bottom-1 left-1/2 w-3/4 h-0.5 bg-blue-400 rounded-full -translate-x-1/2"></div>
                )}
              </Link>
              
              <Link 
                to="/bookmarks" 
                className={`flex items-center gap-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium relative ${
                  location.pathname === "/bookmarks" 
                    ? "bg-purple-600 text-white shadow-md" 
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <i className={`fas fa-star text-sm ${location.pathname === "/bookmarks" ? "text-white" : "text-purple-400"}`}></i>
                <span>Bookmarks</span>
                
                {/* Fixed Bookmark Counter - Positioned properly */}
                {bookmarks.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 border border-white/80 shadow-sm">
                    {bookmarks.length}
                  </span>
                )}
                
                {location.pathname === "/bookmarks" && (
                  <div className="absolute -bottom-1 left-1/2 w-3/4 h-0.5 bg-purple-400 rounded-full -translate-x-1/2"></div>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors relative"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block w-4 h-0.5 bg-current transition-all duration-200 ${
                  isMenuOpen ? 'rotate-45 translate-y-1' : ''
                }`}></span>
                <span className={`block w-4 h-0.5 bg-current transition-all duration-200 mt-1 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`block w-4 h-0.5 bg-current transition-all duration-200 mt-1 ${
                  isMenuOpen ? '-rotate-45 -translate-y-1' : ''
                }`}></span>
              </div>
              
              {/* Mobile bookmark counter on hamburger */}
              {bookmarks.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium rounded-full min-w-[18px] h-4 flex items-center justify-center px-1 border border-white/80">
                  {bookmarks.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-200 overflow-hidden ${
          isMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-3 mt-2 border border-white/10">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-3 py-3 px-4 rounded-lg transition-all duration-200 ${
                  location.pathname === "/" 
                    ? "bg-blue-600 text-white" 
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <i className="fas fa-briefcase text-sm w-5"></i>
                <span className="font-medium">Jobs</span>
              </Link>
              
              <Link 
                to="/bookmarks" 
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-3 py-3 px-4 rounded-lg transition-all duration-200 relative ${
                  location.pathname === "/bookmarks" 
                    ? "bg-purple-600 text-white" 
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <i className="fas fa-star text-sm w-5"></i>
                <span className="font-medium">Bookmarks</span>
                {bookmarks.length > 0 && (
                  <span className="absolute right-4 bg-red-500 text-white text-xs font-medium rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 border border-white/80">
                    {bookmarks.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}