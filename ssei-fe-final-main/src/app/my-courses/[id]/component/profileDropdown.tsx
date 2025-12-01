"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { useAuthStore } from "utils/auth";

export default function ProfileDropdown({ dashboard = true }: { dashboard?: boolean }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => setIsDropdownOpen((s) => !s);
  const { siteInfo } = useAuthStore();
  const router = useRouter();

  const name = (siteInfo?.fullname ?? "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 cursor-pointer focus:outline-none mr-10"
        type="button"
      >
        <div
          onClick={() => router.push("/profile")}
          className="bg-blue-900 text-white text-sm w-10 h-10 flex items-center justify-center rounded-full font-bold"
        >
          {name}
        </div>
        <FaChevronDown className="text-black text-sm" />
      </button>

      {isDropdownOpen && (
        <div
          style={{ zIndex: "1000" }}
          className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg"
        >
          <ul className="text-sm text-gray-700">
            {!dashboard && (
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <Link href="/dashboard">My Courses</Link>
              </li>
            )}

            {dashboard && (
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <Link href="/profile">My Profile</Link>
              </li>
            )}

            {dashboard && (
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <Link href="/dashboard">My Courses</Link>
              </li>
            )}

            <li
              onClick={() => {
                if ((window as any).ReactNativeWebView) {
                  (window as any).ReactNativeWebView.postMessage("LOGOUT");
                }

                useAuthStore.getState().logout();
                router.replace("/login");
              }}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-red-600"
            >
              <IoMdLogOut /> Logout
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
