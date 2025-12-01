"use client";
import React, { useState } from "react";
import { SyllabusPaper } from "interfaces/ca";

interface CFASyllabusPapersProps {
  papers: SyllabusPaper[];
}

const CFASyllabusPapers: React.FC<CFASyllabusPapersProps> = ({ papers }) => {
  const [expandedPaper, setExpandedPaper] = useState<number | null>(null);

  const togglePaper = (index: number) => {
    setExpandedPaper(expandedPaper === index ? null : index);
  };

  if (!papers || papers.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <p className="text-gray-500 text-center">No syllabus papers available</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 md:p-6 w-full md:w-[90%] lg:w-[80%] rounded-lg mx-2 md:mx-0">
      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 mb-4 md:mb-6 text-center md:text-left">
        CFA Course Syllabus
      </h2>

      <div className="space-y-3 md:space-y-4 w-full">
        {papers.map((paper, index) => (
          <div key={paper.id} className="bg-[#EEEEEE] border border-gray-200 w-full rounded-lg overflow-hidden">
            <button
              onClick={() => togglePaper(index)}
              className="w-full px-4 md:px-6 py-3 md:py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
            >
              <span className="font-medium text-gray-800 text-sm md:text-base pr-2">{paper.title}</span>
              <svg
                className={`w-4 h-4 md:w-5 md:h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${expandedPaper === index ? 'rotate-90' : ''
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {expandedPaper === index && (
              <div className="px-4 md:px-6 py-3 md:py-4 bg-[#EEEEEE] border-t w-full border-gray-200">
                <div
                  className="prose prose-sm max-w-none text-gray-700 text-sm md:text-base"
                  dangerouslySetInnerHTML={{ __html: paper.content }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CFASyllabusPapers;
