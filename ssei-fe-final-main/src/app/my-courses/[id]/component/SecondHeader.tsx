import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { FaBell, FaChevronDown } from 'react-icons/fa';
import { IoMdLogOut } from 'react-icons/io';
import { useAuthStore } from 'utils/auth';

const SecondHeader = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter()
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-4 shadow-sm bg-white relative">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-6">
        {/* Logo */}

        {/* Navigation */}

        <nav
          className={`flex-col md:flex md:flex-row md:items-center md:gap-6 text-gray-800 font-medium absolute md:static
                     top-full left-0 w-full md:w-auto bg-white md:bg-transparent px-4 md:px-0 transition-all duration-300 z-50 `}
        >
          <Link href="/" className="block py-2 md:py-0">
            Home
          </Link>
          <Link href="#" className="block py-2 md:py-0">
            Dashboard
          </Link>
          <Link href="/students-dashboard" className="block py-2 md:py-0">
            My courses
          </Link>

          {/* Dropdown Menu */}




        </nav>
      </div>

      {/* Right: Notification + Profile */}
      <div className="flex items-center gap-4 md:gap-6 relative">
        <FaBell className="text-black text-lg cursor-pointer" />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <div className="bg-blue-900 text-white text-sm w-10 h-10 flex items-center justify-center rounded-full font-bold">
              S1
            </div>
            <FaChevronDown className="text-black text-sm" />
          </button>

          {/* Dropdown */}
          {isDropdownOpen && (
            <div style={{ zIndex: '1000' }} className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg ">
              <ul className="text-sm text-gray-700">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">My Profile</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                <li onClick={
                  () => {
                    if ((window as any).ReactNativeWebView) {
                      (window as any).ReactNativeWebView.postMessage("LOGOUT");
                    }
                    useAuthStore.getState().logout()
                    router.replace('/login')
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-red-600">
                  <IoMdLogOut /> Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default SecondHeader;
