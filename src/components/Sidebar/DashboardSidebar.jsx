'use client';
import { useState } from 'react';
import {
  FaHome,
  FaUser,
  FaCog,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
} from 'react-icons/fa';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex">
      <div
        className={`${
          isOpen ? 'w-64' : 'w-16'
        } bg-gray-900 text-white min-h-screen p-4 flex flex-col transition-all duration-300`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between">
          <h2 className={`${isOpen ? 'block' : 'hidden'} text-2xl font-bold`}>
            MyDashboard
          </h2>
          <FaBars
            className="cursor-pointer text-xl md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>

        {/* Menu */}
        <ul className="mt-8 space-y-6">
          {[
            { icon: <FaHome />, label: 'Home' },
            { icon: <FaUser />, label: 'Users' },
            { icon: <FaChartBar />, label: 'Analytics' },
            { icon: <FaCog />, label: 'Settings' },
          ].map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-4 cursor-pointer hover:bg-gray-700 px-3 py-3 rounded"
            >
              {/* Icon always fixed size */}
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              {/* Text hide/show */}
              <span className={`${isOpen ? 'block' : 'hidden'} text-lg`}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Logout */}
        <div className="mt-auto flex items-center gap-4 cursor-pointer hover:bg-red-600 px-3 py-3 rounded">
          <span className="text-xl flex-shrink-0">
            <FaSignOutAlt />
          </span>
          <span className={`${isOpen ? 'block' : 'hidden'} text-lg`}>
            Logout
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
