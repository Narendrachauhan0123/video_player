"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { FaChevronDown, FaPlayCircle, FaCheckCircle } from "react-icons/fa";
import { IModule } from "interfaces/course";

export interface Lecture {
  id: number;
  name: string;
}

export interface Section {
  name: string;
  id: string;
  modules: IModule[];
}

interface IProps {
  sections: any;
  setModule: (module: IModule, id: string) => void;
}

const CourseContentSidebar: React.FC<IProps> = ({ sections, setModule }) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);

  const searchParams = useSearchParams();
  const titleParam = searchParams.get("title");

  useEffect(() => {
    if (titleParam) {
      setOpenSections((prev) => ({
        ...prev,
        [titleParam]: true,
      }));
    }
  }, [titleParam]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const handleSetModule = (module: IModule, sectionName: string, sectionId: string) => {
    setActiveModuleId(module.id);
    setModule(module, sectionId);
    setOpenSections((prev) => ({
      ...prev,
      [sectionName]: true,
    }));
  };

  return (
    <aside className="flex flex-col w-full h-full bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] shadow-lg">
      {/* Header */}
      <div className="flex-shrink-0 p-5 bg-gradient-to-r from-[#09256B] to-[#0d3380]">
        <h2 className="font-bold text-white text-lg tracking-wide">Course Content</h2>
        <p className="text-xs text-blue-100 mt-1">{sections?.length || 0} Sections Available</p>
      </div>
      
      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {Array.isArray(sections) &&
          sections.length > 0 &&
          sections.map(({ name, modules, id }, index) => (
            <DropdownSection
              key={name}
              title={name}
              lectures={modules}
              isOpen={openSections[name]}
              toggle={() => toggleSection(name)}
              onLectureClick={(lecture) => handleSetModule(lecture, name, id)}
              activeModuleId={activeModuleId}
              sectionNumber={index + 1}
            />
          ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #09256B;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #0d3380;
        }
      `}</style>
    </aside>
  );
};

const DropdownSection: React.FC<{
  title: string;
  lectures: IModule[];
  isOpen: boolean;
  toggle: () => void;
  onLectureClick: (module: IModule) => void;
  activeModuleId: number | null;
  sectionNumber: number;
}> = ({ title, lectures, isOpen, toggle, onLectureClick, activeModuleId, sectionNumber }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="mb-3">
      <div
        onClick={toggle}
        className="flex justify-between items-center cursor-pointer bg-white rounded-lg px-4 py-3 hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-[#09256B] group"
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#09256B] to-[#0d3380] flex items-center justify-center text-white text-xs font-bold">
            {sectionNumber}
          </div>
          <div className="flex-1 min-w-0">
            <span className="font-semibold text-gray-800 text-sm block truncate group-hover:text-[#09256B] transition-colors whitespace-normal break-words">
              {title}
            </span>
            <span className="text-xs text-gray-500">{lectures?.length || 0} lessons</span>
          </div>
        </div>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <FaChevronDown className="text-[#09256B] text-sm" />
        </div>
      </div>

      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ height }}
      >
        <div className="pt-2 pb-1 pl-2">
          <ul className="space-y-2">
            {lectures?.map((e, index) => (
              <li
                key={e.id}
                onClick={() => onLectureClick(e)}
                className={`cursor-pointer px-3 py-3 rounded-lg transition-all text-sm flex items-center gap-3 group ${
                  activeModuleId === e.id
                    ? "bg-gradient-to-r from-[#09256B] to-[#0d3380] text-white shadow-md scale-[1.02]"
                    : "bg-white text-gray-700 hover:bg-blue-50 border border-gray-200 hover:border-[#09256B] hover:shadow-sm"
                }`}
              >
                <div className="flex-shrink-0">
                  {activeModuleId === e.id ? (
                    <FaCheckCircle className="text-white text-base" />
                  ) : (
                    <FaPlayCircle className="text-[#09256B] text-base group-hover:scale-110 transition-transform" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${
                      activeModuleId === e.id ? 'text-blue-200' : 'text-gray-500'
                    }`}>
                      {index + 1}.
                    </span>
                    <span className={`font-medium truncate ${
                      activeModuleId === e.id ? 'font-semibold' : ''
                    }`}>
                      {e.name}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseContentSidebar;