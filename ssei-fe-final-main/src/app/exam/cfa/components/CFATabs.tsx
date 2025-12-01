"use client";

import React from "react";
interface IProps{
  tab:number
  setTab:(tab:number)=>void
  level?: string
}

const tabsByLevel = {
  foundation: ["Syllabus", "Exam Structure", "Eligibility"],
  intermediate: ["Syllabus", "Exam Pattern", "Eligibility", "Career Scope"],
  final: ["Syllabus", "Exam Pattern", "Eligibility", "Career Opportunities"],
  "frm-part-1": ["Syllabus", "Exam Structure", "Eligibility"],
  "frm-part-2": ["Syllabus", "Exam Structure", "Eligibility"],
  "level-1": ["Syllabus", "Exam Structure", "Eligibility"],
  "level-2": ["Syllabus", "Exam Structure", "Eligibility"],
  "level-3": ["Syllabus", "Exam Structure", "Eligibility"]
};

const CFATabs = ({tab:active, setTab, level = "level-1"}:IProps) => {
  const currentTabs = tabsByLevel[level as keyof typeof tabsByLevel] || tabsByLevel["level-1"];
  
  return (
    <div className="flex w-full justify-center bg-white rounded-lg border-1 border-gray-300 overflow-hidden mb-3 md:mb-4 mx-2 md:mx-0">
      {currentTabs.map((tab,i) => (
        <button
          key={tab}
          onClick={() => setTab(i)}
          className={`px-2 md:px-4 border-1 border-gray-300 bg-white py-2 md:py-4 flex-1 cursor-pointer text-xs md:text-base lg:text-lg font-bold transition-colors duration-200
            ${active === i ? "bg-primary text-white" : "bg-gray-200 text-color hover:bg-gray-300"}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default CFATabs;
