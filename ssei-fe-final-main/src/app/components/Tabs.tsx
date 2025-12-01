"use client";

import { useState } from "react";

type TabItem = {
  label: string;
  content: React.ReactNode;
};

interface TabsProps {
  tabs: TabItem[];
  showtabs?:boolean;
  customClass?:string;
  isCourseSection?:boolean;
  useMobileTabs?:boolean; // New prop to control mobile display type
}

export default function Tabs({showtabs=true, tabs,customClass='bg-[#005FFF] border-[#005FFF]', isCourseSection=false, useMobileTabs=false }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="w-full mx-auto">
      {showtabs && (
        <>
          {/* Desktop Tab Headers */}
          <div className="hidden md:flex tab-container justify-center border-gray-300 flex-wrap gap-1">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 lg:px-14 py-2 mb-2.5 cursor-pointer font-bold text-sm transition-all whitespace-nowrap ${
                  activeTab === index
                    ? `border ${customClass} text-white`
                    : "bg-[#F8FAFC] text-color border border-[#CCCCCC]"
                }`}
              >
               <p className="text-xl"> {tab.label}</p>
              </button>
            ))}
          </div>

          {/* Mobile Tab Headers - Show tabs if useMobileTabs is true */}
          {useMobileTabs && (
            <div className="md:hidden flex tab-container justify-center border-gray-300 flex-wrap gap-1 px-2">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-4 sm:px-6 py-2 mb-2.5 cursor-pointer font-bold text-sm transition-all whitespace-nowrap ${
                    activeTab === index
                      ? `border ${customClass} text-white`
                      : "bg-[#F8FAFC] text-color border border-[#CCCCCC]"
                  }`}
                >
                 <p className="text-base sm:text-lg">{tab.label}</p>
                </button>
              ))}
            </div>
          )}

          {/* Mobile Dropdown - Show dropdown if useMobileTabs is false */}
          {!useMobileTabs && (
            <div className={`md:hidden ${isCourseSection ? 'flex justify-center' : 'relative'}`}>
              <div className={`relative ${isCourseSection ? 'w-1/2' : 'w-full'}`}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full px-4 py-3 font-bold text-sm transition-all flex justify-between items-center rounded-lg ${
                    isCourseSection 
                      ? 'text-center bg-[#005FFF] text-white border border-[#005FFF]' 
                      : `text-left border border-[#CCCCCC] bg-[#F8FAFC] text-color ${customClass}`
                  }`}
                >
                  <span className="text-xl">{tabs[activeTab]?.label}</span>
                  <svg
                    className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isDropdownOpen && (
                  <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg shadow-lg z-10 ${
                    isCourseSection 
                      ? 'bg-[#005FFF] border border-[#005FFF]' 
                      : 'bg-white border border-[#CCCCCC]'
                  }`}>
                    {tabs.map((tab, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setActiveTab(index);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-3 font-bold text-sm transition-all ${
                          isCourseSection 
                            ? `text-center text-white hover:bg-[#0047cc] ${
                                activeTab === index ? 'bg-[#0047cc]' : ''
                              } ${index !== tabs.length - 1 ? 'border-b border-[#0047cc]' : ''}`
                            : `text-left hover:bg-gray-50 ${
                                activeTab === index ? 'bg-blue-50 text-blue-600' : 'text-color'
                              } ${index !== tabs.length - 1 ? 'border-b border-gray-200' : ''}`
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Tab Content */}
      <div className="mt-2 md:mt-4 p-1 md:p-2">{tabs[activeTab]?.content}</div>
    </div>
  );
}