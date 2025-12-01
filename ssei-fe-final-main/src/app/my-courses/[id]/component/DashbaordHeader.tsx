'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import ProfileDropdown from './profileDropdown';

const DashboardHeader = () => {
 
  const pathname = usePathname();
  const router = useRouter();


  useEffect(()=>{
  //   const name = localStorage.getItem('fullname')
  //   if(!name) {
  //     rounter.push('/login')
  //   }else {
  // }},
},
  [])

  return (
    <>
      {/* Top Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-4 shadow-sm bg-white relative z-40">
        {/* Logo & Nav */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Mobile Back Button and Dashboard Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => router.back()}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Go back"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-800"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <Link
              href="/dashboard"
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Go to dashboard"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-800"
              >
                <path
                  d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 22V12H15V22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <Link href='/'>
          <Image
            height={90}
            width={90}
            src="/svg/logo.svg"
            alt="Sanjay Saraf"
            className="m-auto md:m-0"
          />
          </Link>
          {/* Primary Navigation */}
          <nav
            className="hidden md:flex gap-6 text-gray-800 font-medium"
          >
            {/* <Link href="/dashboard" className={`py-2 ${pathname === '/' ? 'font-bold primary' : ''}`}>
              Dashboard
            </Link> */}
            {/* <Link href="/dashboard" className={`py-2 ${pathname === '/dashboard' ? 'font-bold primary' : ''}`}>
              Dashboard
            </Link> */}
            <Link href="/dashboard" className={`py-2 ${pathname === '/dashboard' ? 'font-bold primary' : ''}`}>
              Dashboard
            </Link>

            <Link href="/my-doubts" className={`py-2 ${pathname === '/my-doubts' ? 'font-bold primary' : ''}`}>
              My Doubts
            </Link>
          </nav>
        </div>

        {/* Notification & Profile */}
        <div className="flex items-center gap-4 md:gap-6 relative">
          {/* <FaBell className="text-black text-lg cursor-pointer" /> */}
         <ProfileDropdown/>
        </div>
      </header>

      {/* Sub Navigation Tabs */}

      {/* {secondHeader &&   <header className="flex bg-primary items-center justify-between px-6 py-4 border-b border-gray-200">
        <nav className="flex gap-6 font-light">
          {navLinks.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className={`block text-white py-2 md:py-0 ${
                pathname === href ? 'font-semibold border-b-2 border-white' : ''
              }`}
            >
              {name}
            </Link>
          ))}
        </nav>
      </header>} */}
    
    </>
  );
};

export default DashboardHeader;
