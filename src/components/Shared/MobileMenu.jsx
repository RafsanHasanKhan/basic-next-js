'use client';
import { useState } from 'react';
import Link from 'next/link';

const MobileMenu = ({ menuItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger button */}
      <button className="md:hidden text-3xl" onClick={() => setIsOpen(true)}>
        ☰
      </button>

      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="fixed top-0 left-0 h-full w-64 bg-gray-900 z-50 p-4 shadow-lg">
            {/* Close Button */}
            <button className="text-2xl mb-4" onClick={() => setIsOpen(false)}>
              ✕
            </button>

            {/* Menu Items */}
            <ul className="flex flex-col gap-2">
              {menuItems.map((item, index) =>
                !item.subMenu ? (
                  <li key={index}>
                    <Link
                      href={item.path}
                      className="block px-4 py-2 hover:bg-gray-700 rounded"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ) : (
                  <li key={index}>
                    <details>
                      <summary className="px-4 py-2 cursor-pointer hover:bg-gray-700 rounded">
                        {item.name}
                      </summary>
                      <ul className="bg-gray-800">
                        {item.subMenu.map((sub, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={sub.path}
                              className="block px-4 py-2 hover:bg-gray-600"
                              onClick={() => setIsOpen(false)}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                )
              )}
            </ul>
          </div>
        </>
      )}
    </>
  );
};

export default MobileMenu;
