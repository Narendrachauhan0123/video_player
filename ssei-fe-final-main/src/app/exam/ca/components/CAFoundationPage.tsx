"use client";
import React, { useState } from "react";
import Tabs from "./Tabs";
import { CAData } from "interfaces/ca";
import SyllabusPapers from "./SyllabusPapers";

const CALevelPage = ({ page }: { page: CAData }) => {
  const [tab, setTab] = useState(0);

  // Determine current level based on page data
  const getCurrentLevel = () => {
    // For new Strapi structure, use slug
    if (page.slug) {
      return page.slug;
    }

    // Fallback to old mock data structure
    if (page.final && page.final.trim() !== "") {
      // Check if it's CFA Level 3
      if (page.final === "level-3") return "level-3";
      return "final";
    }
    if (page.intermediate && page.intermediate.trim() !== "") {
      // Check if it's FRM Part 2 or CFA Level 2
      if (page.intermediate === "frm-part-2") return "frm-part-2";
      if (page.intermediate === "level-2") return "level-2";
      return "intermediate";
    }
    if (page.foundation && page.foundation.trim() !== "") {
      // Check if it's FRM Part 1 or CFA Level 1
      if (page.foundation === "frm-part-1") return "frm-part-1";
      if (page.foundation === "level-1") return "level-1";
    }
    return "foundation";
  };

  const currentLevel = getCurrentLevel();

  // Get syllabus papers - prioritize new Strapi structure
  const syllabusData = page.syllabus || page.ca_foundation_syllabus || [];
  const getTabContent = () => {
    switch (tab) {
      case 0:
        if (!syllabusData?.length) {
          return <div
            className='text-gray-700 text-md leading-relaxed w-[90%]'
            dangerouslySetInnerHTML={{
              __html: page.ca_foundation_syllabus_string || "<p>coming soon</p>"
            }}
          />
        }
        return <SyllabusPapers
          papers={syllabusData}
        />;
      case 1:
        return <div
          className='text-gray-700 text-md leading-relaxed'
          dangerouslySetInnerHTML={{
            __html: page.exam_structure || "<p>coming soon</p>"
          }}
        />
      case 2:
        return <div
          className='text-gray-700 text-md leading-relaxed'
          dangerouslySetInnerHTML={{
            __html: page.eligibility || "<p>coming soon</p>"

          }}
        />;
      case 3:
        // Exam Dates tab (only for FRM)
        return <div
          className='text-gray-700 text-md leading-relaxed'
          dangerouslySetInnerHTML={{
            __html: page.psm || "<p>coming soon</p>"
          }}
        />;

      default:
        return <></>
    }
  }

  return (
    <div className="bg-[#EEEEEE] flex justify-center items-center px-2 md:px-0 ">
      <div className="my-6 mx-auto max-w-6xl md:my-10 bg-white container mx-auto flex flex-col justify-center items-center w-full rounded-lg md:rounded-none">
        <Tabs tab={tab} setTab={setTab} level={currentLevel} />
        <div className="w-full flex justify-center items-center">
          {getTabContent()}
        </div>
      </div>
    </div>
  );
};

export default CALevelPage;