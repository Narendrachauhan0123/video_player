"use client";
import React, { useState } from "react";
import { CAData } from "interfaces/ca";
import CFATabs from "./CFATabs";
import CFASyllabusPapers from "./CFASyllabusPapers";

interface CFALevelPageProps {
  data: CAData;
}

export default function CFALevelPage({ data }: CFALevelPageProps) {
  const [tab, setTab] = useState(0);

  // Determine current level based on page data
  const getCurrentLevel = () => {
    // For CFA structure, use foundation field to determine level
    if (data.foundation === "level-1") return "level-1";
    if (data.foundation === "level-2") return "level-2";
    if (data.foundation === "level-3") return "level-3";

    // Fallback based on slug or other fields
    if (data.slug) {
      return data.slug;
    }

    return "level-1";
  };

  const currentLevel = getCurrentLevel();

  // Get syllabus papers
  const syllabusData = data.syllabus || data.ca_foundation_syllabus || [];
  const getTabContent = () => {
    switch (tab) {
      case 0:
        if (!syllabusData?.length) {
          return <div
            className='text-gray-700 text-md leading-relaxed'
            dangerouslySetInnerHTML={{
              __html: data.ca_foundation_syllabus_string || "<p>coming soon</p>"
            }}
          />
        }
        return <CFASyllabusPapers
          papers={syllabusData}
        />;
      case 1:
        return <div
          className='text-gray-700 text-md leading-relaxed'
          dangerouslySetInnerHTML={{
            __html: data.exam_structure || "<p>coming soon</p>"
          }}
        />
      case 2:
        return <div
          className='text-gray-700 text-md leading-relaxed'
          dangerouslySetInnerHTML={{
            __html: data.eligibility || "<p>coming soon</p>"

          }}
        />;

      default:
        return <></>
    }
  }
  return (
    <div className="bg-[#EEEEEE] flex justify-center items-center px-2 md:px-0 overflow-x-hidden">
      <div className="my-6 md:my-10 bg-white container max-w-6xl mx-auto  mx-auto flex flex-col justify-center items-center w-full rounded-lg md:rounded-none">
        <CFATabs tab={tab} setTab={setTab} level={currentLevel} />
        <div className="w-full flex justify-center items-center max-md:w-[90%]">
          {getTabContent()}
        </div>
      </div>
    </div>
  );
}