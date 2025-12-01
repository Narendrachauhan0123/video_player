"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";

interface DropdownItem {
  label: string;
  href?: string;
  subItems?: DropdownItem[];
}

interface ExamDropdownProps {
  label?: string;
  items?: DropdownItem[];
}

const defaultItems: DropdownItem[] = [
  { label: "CA", href: "/exam/ca" },
  { label: "CFA", href: "/exam/cfa" },
  { label: "FRM", href: "/exam/frm" },
];

const ExamDropdown: React.FC<ExamDropdownProps> = ({
  label = "Know The Exams",
  items = defaultItems,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState<Record<number, boolean>>({});
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const toggleSubMenu = (index: number) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div
      className="relative group md:py-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={toggleDropdown}
    >
      <button className="flex items-center gap-1 w-full py-2 md:py-0 md:w-auto focus:outline-none">
        <p className="text-base md:text-lg font-semibold">{label}</p>
        <svg
          className={`w-4 h-4 transition-transform duration-300 ease-in-out ${
            dropdownOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={`absolute left-0 mt-2 w-48 md:w-56 bg-white shadow-lg rounded-lg z-50 py-2 transform transition-all duration-300 ease-in-out origin-top ${
          dropdownOpen
            ? "opacity-100 scale-100 visible"
            : "opacity-0 scale-95 invisible"
        }`}
      >
        {items.map((item, index) =>
          item.href ? (
            <Link
              key={index}
              href={item.href}
              className="block px-4 py-2 text-sm md:text-base transition-colors duration-200 hover:bg-gray-100"
            >
              {item.label}
            </Link>
          ) : (
            <div key={index} className="relative group/sub">
              <button 
                className="w-full text-left px-4 py-2 text-sm md:text-base transition-colors duration-200 hover:bg-gray-100 flex justify-between items-center"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSubMenu(index);
                }}
              >
                <span>{item.label}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ease-in-out ${
                    openSubMenus[index] ? "rotate-90" : ""
                  } md:group-hover/sub:rotate-90`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </button>
              {item.subItems && (
                <>
                  {/* Desktop: Side submenu */}
                  <div className="hidden md:block absolute left-full top-0 mt-0 w-48 bg-white shadow-lg rounded-lg z-50 py-2 transform transition-all duration-300 ease-in-out origin-left opacity-0 scale-95 invisible group-hover/sub:opacity-100 group-hover/sub:scale-100 group-hover/sub:visible">
                    {item.subItems.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subItem.href || "#"}
                        className="block px-4 py-2 text-sm transition-colors duration-200 hover:bg-gray-100"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                  
                  {/* Mobile: Expandable submenu */}
                  <div className={`md:hidden bg-gray-50 transition-all duration-300 ease-in-out overflow-hidden ${
                    openSubMenus[index] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}>
                    {item.subItems.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subItem.href || "#"}
                        className="block px-8 py-2 text-sm transition-colors duration-200 hover:bg-gray-100"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ExamDropdown;
