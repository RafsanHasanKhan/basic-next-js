'use client';
import { FaBell, FaSearch } from 'react-icons/fa';

const DashboardNavbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between shadow-md">
      {/* Left side - Logo / Title */}
      <div className="text-xl font-bold"> Welcome, Rafsan!</div>

      {/* Center - Search Bar */}
      <div className="hidden md:flex items-center bg-gray-800 rounded-lg px-3 py-1 w-1/3">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* Right side - Icons */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <button className="relative">
          <FaBell className="text-xl hover:text-yellow-400" />
          <span className="absolute -top-1 -right-2 bg-red-600 text-xs px-1 rounded-full">
            3
          </span>
        </button>

        {/* Profile Avatar */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://i.pravatar.cc/40"
            alt="User Avatar"
            className="w-9 h-9 rounded-full border border-gray-600"
          />
          <span className="hidden md:inline text-sm">Rafsan</span>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
